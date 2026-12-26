from pathlib import Path
import json
from fastapi import FastAPI

app = FastAPI()

DATA_PATH = Path(__file__).resolve().parent / "data" / "coe_timetable.json"
TIMETABLE_DATA: dict[str, list[dict]] = json.loads(
    DATA_PATH.read_text(encoding="utf-8"))


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/subgroups")
def list_subgroups():
    return {"subgroups": sorted(TIMETABLE_DATA.keys())}


@app.get("/timetable")
def get_timetable(subgroup: str, day: str | None = None):
    key = subgroup.strip().upper()
    slots = TIMETABLE_DATA.get(key, [])
    if day is not None:
        target = day.strip().lower()
        slots = [s for s in slots if s["day"].lower() == target]
    return {"subgroup": key, "day": day.strip().lower() if day else None, "slots": slots}
