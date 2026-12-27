import json
import re
import sys
from pathlib import Path
import openpyxl

COURSE_NAMES = {
    "UCB009": "Chemistry",
    "UES103": "Programming for Problem Solving",
    "UES013": "Electrical & Electronics Engineering",
    "UEN008": "Energy and Environment",
    "UMA022": "Calculus for Engineers",
    "UPH013": "Physics",
    "UES101": "Engineering Drawing",
    "UHU003": "Professional Communication",
    "UES102": "Manufacturing Processes",
    "UMA023": "Differential Equations and Linear Algebra",
    "UCS303": "Operating Systems",
    "UTA018": "Object Oriented Programming",
    "UCS301": "Data Structures",
    "UCS405": "Discrete Mathematical Structures",
    "UTA016": "Engineering Design Project",
    "UMA021": "Numerical Linear Algebra",
    "UHU052": "The Evolutionary Basis of Human Behaviour for Engineers",
    "UCS320": "Introduction to Sustainable Green Computing",
    "UCS415": "Design and Analysis of Algorithms",
    "UCS310": "Database Management Systems",
    "UCS414": "Computer Networks",
    "UCS321": "AI for Engineers",
    "UMA401": "Probability and Statistics",
    "UTA024": "Engineering Design Project II",
    "UTD003": "Aptitude Skills Building",
}

DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"]
SLOT_TIMES = {
    1: ("08:00", "08:50"),
    2: ("08:50", "09:40"),
    3: ("09:40", "10:30"),
    4: ("10:30", "11:20"),
    5: ("11:20", "12:10"),
    6: ("12:10", "13:00"),
    7: ("13:00", "13:50"),
    8: ("13:50", "14:40"),
    9: ("14:40", "15:30"),
    10: ("15:30", "16:20"),
    11: ("16:20", "17:10"),
    12: ("17:10", "18:00"),
}

COURSE_RE = re.compile(r"\b([A-Z]{2,4}\d{3})\s*([LTP])\b")


def build_merge_map(ws):
    m = {}
    for rng in ws.merged_cells.ranges:
        val = ws.cell(rng.min_row, rng.min_col).value
        if val is None:
            continue
        for r in range(rng.min_row, rng.max_row + 1):
            for c in range(rng.min_col, rng.max_col + 1):
                m[(r, c)] = val
    return m


def get_val(ws, merge_map, r, c):
    v = ws.cell(r, c).value
    return v if v is not None else merge_map.get((r, c))


def parse_slot(vals):
    cleaned = [str(v).strip()
               for v in vals if v is not None and str(v).strip()]
    if not cleaned:
        return None
    joined = " | ".join(cleaned)
    m = COURSE_RE.search(joined)
    if not m:
        return None

    base_code, suffix = m.group(1), m.group(2)
    code = f"{base_code}{suffix}"
    class_type = {"P": "PRACTICAL", "T": "TUTORIAL", "L": "LECTURE"}[suffix]
    name = COURSE_NAMES.get(base_code, base_code)

    room_part = COURSE_RE.sub("", joined, count=1).strip(" |")
    parts = [
        p.strip()
        for p in room_part.split("|")
        if p.strip()
        and p.strip().upper() not in {"LAB", "LAV", "OTHER"}
        and not p.strip().upper().startswith(("LAB ", "LAB|", "LAV ", "LAV|"))
    ]
    room = parts[0] if parts else "-"

    return {
        "course_code": code,
        "course_name": name,
        "class_type": class_type,
        "room": room,
        "alternate_week": "ALTERNATE" in joined.upper(),
    }


def main():
    xlsx_path = Path(sys.argv[1] if len(sys.argv) >
                     1 else "backend/data/UG-IIb.xlsx")
    out_path = Path(sys.argv[2] if len(sys.argv) >
                    2 else "frontend/data/timetable-coe-3.json")
    out_path.parent.mkdir(parents=True, exist_ok=True)

    wb = openpyxl.load_workbook(xlsx_path, data_only=True)
    ws = wb["Sheet1"]
    merge_map = build_merge_map(ws)

    subgroups = set()
    for c in range(5, ws.max_column + 1):
        for r in (4, 5, 6):
            v = get_val(ws, merge_map, r, c)
            if isinstance(v, str) and re.fullmatch(r"2C\d{2,}", v.strip()):
                subgroups.add(v.strip())
    batches = sorted(subgroups)

    col_meta = {}
    for c in range(5, ws.max_column + 1):
        lec = get_val(ws, merge_map, 4, c)
        tut = get_val(ws, merge_map, 5, c)
        prac = get_val(ws, merge_map, 6, c)
        col_meta[c] = {
            "lec": str(lec).strip() if lec else None,
            "tut": str(tut).strip() if tut else None,
            "prac": str(prac).strip() if prac else None,
        }

    blocks = []
    cur_sr, cur_rows = None, []
    for r in range(8, ws.max_row + 1):
        sr = ws.cell(r, 2).value
        hr = ws.cell(r, 4).value
        if sr is not None and hr is not None:
            if cur_rows:
                blocks.append((cur_sr, cur_rows))
            cur_sr = int(sr)
            cur_rows = [r]
        elif cur_rows:
            cur_rows.append(r)
    if cur_rows:
        blocks.append((cur_sr, cur_rows))

    out = {g: [] for g in batches}
    seen = {g: set() for g in batches}

    for b_idx, (sr, rows) in enumerate(blocks):
        day_idx = b_idx // 14
        if day_idx >= 5 or sr not in SLOT_TIMES:
            continue
        day_upper = DAYS[day_idx]
        day_title = day_upper.title()
        start_time, end_time = SLOT_TIMES[sr]

        for c, meta in col_meta.items():
            vals = [get_val(ws, merge_map, r, c) for r in rows]
            slot = parse_slot(vals)
            if not slot:
                continue

            targets = []
            if meta["tut"] and meta["tut"] in out:
                targets = [meta["tut"]]
            elif meta["prac"] and re.fullmatch(r"2C\d+[A-Z]", meta["prac"]):
                prefix = re.match(r"(2C\d+)", meta["prac"]).group(1)
                targets = [g for g in batches if g.startswith(prefix)]

            if slot["class_type"] == "LECTURE" and meta["lec"]:
                lec_m = re.search(r"(2C\d+)", meta["lec"].upper())
                if lec_m:
                    prefix = lec_m.group(1)
                    targets = list(dict.fromkeys(
                        targets + [g for g in batches if g.startswith(prefix)]))

            duration = 2 if slot["class_type"] == "PRACTICAL" and (
                sr + 1) in SLOT_TIMES else 1
            final_end = SLOT_TIMES[sr + 1][1] if duration == 2 else end_time

            for g in targets:
                key = (day_upper, sr, slot["course_code"])
                if key in seen[g]:
                    continue
                seen[g].add(key)

                out[g].append({
                    "day": day_title,
                    "start_time": start_time,
                    "end_time": final_end,
                    "duration": duration,
                    "course_code": slot["course_code"],
                    "course_name": slot["course_name"],
                    "class_type": slot["class_type"],
                    "room": slot["room"],
                    "alternate_week": slot["alternate_week"],
                })

    out_path.write_text(json.dumps(out, indent=2))
    print(f"Wrote {len(batches)} batches to {out_path}")


if __name__ == "__main__":
    main()
