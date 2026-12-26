from datetime import datetime, time, timedelta
from pathlib import Path
import re
import openpyxl

from models import ClassSlot, Timetable

EXCEL_PATH = Path(__file__).resolve().parent / "data" / "UG-IIb.xlsx"
OUTPUT_JSON = Path(__file__).resolve().parent / "data" / "coe_timetable.json"

DAY_BLOCKS = [
    ("Monday", 8),
    ("Tuesday", 36),
    ("Wednesday", 64),
    ("Thursday", 92),
    ("Friday", 120),
    ("Saturday", 148),
]

COE_COL_START = 5   # 2C1 / 2C11
COE_COL_END = 84    # 2C8 / 2C82 (COE LEET)


def build_merged_lookup(ws) -> dict[tuple[int, int], tuple[int, int, int, int]]:
    """Map every (row, col) inside a merged cell to its (min_row, min_col, max_row, max_col)."""
    lookup: dict[tuple[int, int], tuple[int, int, int, int]] = {}
    for rng in ws.merged_cells.ranges:
        bounds = (rng.min_row, rng.min_col, rng.max_row, rng.max_col)
        for r in range(rng.min_row, rng.max_row + 1):
            for c in range(rng.min_col, rng.max_col + 1):
                lookup[(r, c)] = bounds
    return lookup


def cell_val(ws, merged_lookup, r: int, c: int):
    if (r, c) in merged_lookup:
        mr, mc, _, _ = merged_lookup[(r, c)]
        return ws.cell(mr, mc).value
    return ws.cell(r, c).value


def parse_start_time(raw) -> str | None:
    if raw is None:
        return None
    if isinstance(raw, time):
        return raw.strftime("%H:%M")
    if isinstance(raw, datetime):
        return raw.strftime("%H:%M")
    s = str(raw).strip().upper().replace(" ", "")
    m = re.match(r"^(\d{1,2}):(\d{2})(?::?(AM|PM))?", s)
    if not m:
        return None
    hour, minute, ampm = int(m.group(1)), int(m.group(2)), m.group(3)
    if ampm == "PM" and hour != 12:
        hour += 12
    elif ampm == "AM" and hour == 12:
        hour = 0
    return f"{hour:02d}:{minute:02d}"


def add_minutes(hhmm: str, minutes: int) -> str:
    dt = datetime.strptime(hhmm, "%H:%M") + timedelta(minutes=minutes)
    return dt.strftime("%H:%M")


def parse_entry_text(text: str) -> tuple[str, str]:
    """Extract (course_code, class_type) from strings like 'UCS303L', 'UTA016 P', 'UMA021T'."""
    cleaned = re.sub(r"\s+", "", text.strip().upper())
    m = re.match(r"^([A-Z]{2,4}\d{3})([LTP])$", cleaned)
    if m:
        code = m.group(1)
        kind = {"L": "LECTURE", "T": "TUTORIAL", "P": "PRACTICAL"}[m.group(2)]
        return code, kind
    return cleaned, "OTHER"


COURSE_NAMES = {
    "UCS303": "Operating System",
    "UTA018": "Object Oriented Programming",
    "UCS301": "Data Structures",
    "UCS405": "Discrete Mathematical Structures",
    "UTA016": "Engineering Design Project I",
    "UMA021": "Numerical Linear Algebra",
    "UHU050": "The Evolutionary Basis of Human Behaviour for Engineers",
    "UCS320": "Introduction to Sustainable Green Computing",
}


def parse_coe_timetable() -> Timetable:
    wb = openpyxl.load_workbook(EXCEL_PATH, data_only=True)
    ws = wb["Sheet1"]
    merged = build_merged_lookup(ws)

    # Collect each COE tutorial/subgroup column (row 5 holds 2C11, 2C12, ..., 2C82)
    subgroup_cols: list[tuple[str, int]] = []
    seen: set[str] = set()
    for c in range(COE_COL_START, COE_COL_END + 1):
        sub = cell_val(ws, merged, 5, c)
        if sub is None:
            continue
        sub_key = str(sub).strip().upper()
        if sub_key and sub_key not in seen:
            seen.add(sub_key)
            subgroup_cols.append((sub_key, c))

    tt = Timetable(COURSE_NAMES)

    for day_name, start_row in DAY_BLOCKS:
        for subgroup, col in subgroup_cols:
            r = start_row
            end_row = start_row + 28  # 14 periods * 2 rows each
            while r < end_row:
                raw_entry = cell_val(ws, merged, r, col)
                if raw_entry is None or str(raw_entry).strip() == "":
                    r += 2
                    continue

                entry_str = str(raw_entry).strip()
                if entry_str.upper() == "LAB":
                    r += 2
                    continue

                start_time = parse_start_time(cell_val(ws, merged, r, 4))
                if not start_time:
                    r += 2
                    continue

                # Determine how many rows this slot spans (2 rows = 50 min, 4 rows = 100 min practical)
                span_rows = 2
                if (r, col) in merged:
                    mr, _, xr, _ = merged[(r, col)]
                    span_rows = max(2, xr - mr + 1)

                # Peek one row below entry for room/location
                room_col = merged[(r, col)][1] if (r, col) in merged else col
                room_raw = cell_val(ws, merged, r + 1, room_col)
                room = str(room_raw).strip() if room_raw is not None else ""
                # If next period row says "LAB", treat this as a 2-period (100 min) practical
                next_entry = cell_val(
                    ws, merged, r + 2, col) if (r + 2) < end_row else None
                is_two_period_lab = (
                    next_entry is not None and str(
                        next_entry).strip().upper() == "LAB"
                )
                duration = 100 if (is_two_period_lab or span_rows >= 4) else 50
                end_time = add_minutes(start_time, duration)

                code, class_type = parse_entry_text(entry_str)
                alt_week = "*" in entry_str

                tt.add_slot(
                    subgroup,
                    ClassSlot(
                        day=day_name,
                        start_time=start_time,
                        end_time=end_time,
                        course_code=code,
                        course_name="",
                        class_type=class_type,
                        room=room,
                        alternate_week=alt_week,
                    ),
                )

                r += 4 if is_two_period_lab else max(2, span_rows)

    return tt


if __name__ == "__main__":
    tt = parse_coe_timetable()
    tt.save_to_json(str(OUTPUT_JSON))
    print(f"Saved {len(tt.slots_by_subgroup)} COE subgroups to {OUTPUT_JSON}")
