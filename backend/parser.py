import datetime
import json
import os
import re
from collections import defaultdict

import openpyxl
import pypdf

COURSE_TOKEN_RE = re.compile(r"\b([UOGP][A-Z]{2,3}\d{3}[A-Z]?)\b")
BASE_CODE_RE = re.compile(r"^(.*?)(?<=\d)[LTPS]$")
DAY_LETTERS = {"M": "Monday", "T": "Tuesday", "W": "Wednesday",
               "H": "Thursday", "F": "Friday", "S": "Saturday"}


def normalize_base_code(code: str) -> str:
    code = code.strip().upper()
    m = BASE_CODE_RE.match(code)
    return m.group(1) if m else code


def infer_class_type(code: str, row_hint: str = "") -> str:
    hint = row_hint.upper()
    if "PRAC" in hint or "LAB" in hint:
        return "PRACTICAL"
    if "TUT" in hint:
        return "TUTORIAL"
    if code.endswith("P"):
        return "PRACTICAL"
    if code.endswith("T"):
        return "TUTORIAL"
    return "LECTURE"


def format_time(val) -> str | None:
    if isinstance(val, datetime.time):
        return val.strftime("%H:%M")
    if isinstance(val, datetime.datetime):
        return val.strftime("%H:%M")
    if isinstance(val, str):
        s = re.sub(r"\s+", "", val.upper())
        m = re.match(r"^(\d{1,2}):(\d{2})(?::\d{2})?(AM|PM)?$", s)
        if not m:
            return None
        hh, mm, ap = int(m.group(1)), int(m.group(2)), m.group(3)
        if ap == "PM" and hh < 12:
            hh += 12
        elif ap == "AM" and hh == 12:
            hh = 0
        return f"{hh:02d}:{mm:02d}"
    return None


def unmerge_sheet(ws) -> dict[tuple[int, int], object]:
    """Build a (row, col) -> value map with merged ranges expanded."""
    grid = {}
    for r in range(1, ws.max_row + 1):
        for c in range(1, ws.max_column + 1):
            v = ws.cell(r, c).value
            if v is not None:
                grid[(r, c)] = v

    for rng in ws.merged_cells.ranges:
        top_val = ws.cell(rng.min_row, rng.min_col).value
        for r in range(rng.min_row, rng.max_row + 1):
            for c in range(rng.min_col, rng.max_column + 1):
                grid[(r, c)] = top_val
    return grid


def extract_pdf_course_names(pdf_dir: str = ".") -> dict[str, str]:
    """Best-effort course catalog from syllabus PDFs in pdf_dir."""
    catalog = {}
    line_re = re.compile(
        r"\b([UOGP][A-Z]{2,3}\d{3}[A-Z]?)\s*[:\-–—]?\s+([A-Za-z][A-Za-z0-9\s,&\-\(\)\/\.:]{3,75})")
    for fname in sorted(os.listdir(pdf_dir)):
        if not fname.lower().endswith(".pdf"):
            continue
        try:
            reader = pypdf.PdfReader(os.path.join(pdf_dir, fname))
            for page in reader.pages[:30]:
                text = page.extract_text() or ""
                for raw_line in text.splitlines():
                    line = " ".join(raw_line.split())
                    m = line_re.search(line)
                    if not m:
                        continue
                    base = normalize_base_code(m.group(1))
                    name = re.sub(
                        r"\s+\d+(?:\.\d+)?(?:\s+\d+(?:\.\d+)?)*\s*$", "", m.group(2)).strip(" -–—:,")
                    if len(name) >= 4 and base not in catalog:
                        catalog[base] = name
        except Exception:
            continue
    return catalog


def split_slash_aligned(course_cell: str, room_cell: str) -> list[tuple[str, str]]:
    """Pair slash-separated elective codes with their corresponding rooms."""
    codes = [p.strip().upper() for p in course_cell.split("/") if p.strip()]
    rooms = [p.strip() for p in (room_cell or "").split("/") if p.strip()]
    pairs = []
    for i, code in enumerate(codes):
        if not COURSE_TOKEN_RE.search(code):
            continue
        room = rooms[i] if i < len(rooms) else (rooms[0] if rooms else "-")
        pairs.append((code, room))
    return pairs


def parse_excel_timetable(xlsx_path: str, pdf_dir: str = ".") -> dict:
    wb = openpyxl.load_workbook(xlsx_path, data_only=True)
    pdf_names = extract_pdf_course_names(pdf_dir)

    batches = set()
    raw_schedules = defaultdict(list)
    courses_catalog = {}

    for sheet_name in wb.sheetnames:
        ws = wb[sheet_name]
        grid = unmerge_sheet(ws)

        # Locate batch header columns (LECTURE / TUTORIAL / PRACTICAL rows)
        col_batches: dict[int, list[tuple[str, str]]] = defaultdict(list)
        for r in range(1, min(ws.max_row + 1, 25)):
            row_type = str(grid.get((r, 3), "")
                           or grid.get((r, 4), "")).upper()
            for c in range(5, ws.max_column + 1):
                val = grid.get((r, c))
                if isinstance(val, str):
                    token = val.strip().upper()
                    if re.match(r"^[1-4][A-Z0-9]{1,4}$", token):
                        ctype = "PRACTICAL" if "PRAC" in row_type else (
                            "TUTORIAL" if "TUT" in row_type else "LECTURE")
                        col_batches[c].append((token, ctype))
                        batches.add(token)

        # Detect day blocks using vertical M-O-N / T-U-E markers in col 1 or 2
        current_day = "Monday"
        day_rows: dict[int, str] = {}
        day_buf = []
        for r in range(8, ws.max_row + 1):
            marker = str(grid.get((r, 1), "") or grid.get(
                (r, 2), "") or "").strip().upper()
            if len(marker) == 1 and marker.isalpha():
                day_buf.append((r, marker))
                joined = "".join(x[1] for x in day_buf[-3:])
                for k, v in DAY_LETTERS.items():
                    if joined.startswith(k):
                        current_day = v
            for rr, _ in day_buf:
                day_rows[rr] = current_day

        # Scan time rows and read course + room pairs below them
        for r in range(8, ws.max_row + 1):
            start_t = format_time(grid.get((r, 4)) or grid.get((r, 5)))
            if not start_t:
                continue
            day = day_rows.get(r, "Monday")
            next_t = format_time(grid.get((r + 2, 4)) or grid.get((r + 2, 5)))
            end_t = next_t or start_t

            for c, batch_list in col_batches.items():
                course_val = grid.get((r, c))
                if not isinstance(course_val, str) or not COURSE_TOKEN_RE.search(course_val):
                    continue
                room_val = str(grid.get((r + 1, c), "-") or "-").strip()
                pairs = split_slash_aligned(course_val, room_val)
                if not pairs:
                    continue

                for batch, default_ctype in batch_list:
                    for code, room in pairs:
                        base = normalize_base_code(code)
                        ctype = infer_class_type(code, default_ctype)
                        name = pdf_names.get(base, base)
                        courses_catalog.setdefault(
                            base, {"course_code": base, "course_name": name})
                        raw_schedules[batch].append({
                            "day": day,
                            "start_time": start_t,
                            "end_time": end_t,
                            "course_code": code,
                            "base_course_code": base,
                            "course_name": name,
                            "class_type": ctype,
                            "room": room,
                            "alternate_week": False,
                            "sheet": sheet_name,
                        })

    # Deduplicate + collapse elective slots into selectable options
    final_schedules = {}
    unmapped = set()

    for batch in sorted(batches):
        entries = raw_schedules.get(batch, [])
        dedup = {}
        for e in entries:
            key = (e["day"], e["start_time"], e["end_time"],
                   e["class_type"], e["course_code"], e["room"])
            dedup[key] = e

        slot_groups = defaultdict(list)
        for e in dedup.values():
            slot_groups[(e["day"], e["start_time"], e["end_time"],
                         e["class_type"], e["alternate_week"])].append(e)

        cleaned = []
        for (day, st, et, ctype, alt), grp in slot_groups.items():
            distinct_bases = list(dict.fromkeys(
                g["base_course_code"] for g in grp))
            for b in distinct_bases:
                if courses_catalog.get(b, {}).get("course_name") == b:
                    unmapped.add(b)

            if len(distinct_bases) > 1:
                options = [
                    {
                        "course_code": g["course_code"],
                        "base_course_code": g["base_course_code"],
                        "course_name": g["course_name"],
                        "room": g["room"],
                    }
                    for g in grp
                ]
                cleaned.append({
                    "day": day,
                    "start_time": st,
                    "end_time": et,
                    "course_code": "/".join(distinct_bases),
                    "course_name": f"Elective ({', '.join(distinct_bases)})",
                    "class_type": ctype,
                    "room": options[0]["room"],
                    "alternate_week": alt,
                    "sheet": grp[0]["sheet"],
                    "is_elective": True,
                    "elective_options": options,
                })
            else:
                item = dict(grp[0])
                item["is_elective"] = False
                item["elective_options"] = []
                cleaned.append(item)

        cleaned.sort(key=lambda x: (
            x["day"], x["start_time"], x["class_type"], x["course_code"]))
        final_schedules[batch] = cleaned

    return {
        "meta": {
            "source_xlsx": os.path.basename(xlsx_path),
            "total_batches": len(batches),
            "unmapped_codes": sorted(unmapped),
        },
        "batches": sorted(batches),
        "courses": courses_catalog,
        "schedules": final_schedules,
    }


if __name__ == "__main__":
    result = parse_excel_timetable(
        "TIME TABLE JAN_TO_MAY_2027 (1).xlsx", pdf_dir=".")
    with open("timetable_parsed.json", "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2)
    print("Done. Batches:", len(result["batches"]), "Unmapped:", len(
        result["meta"]["unmapped_codes"]))
