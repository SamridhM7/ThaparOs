from dataclasses import asdict, dataclass
import json

DAY_ORDER = {
    "monday": 0,
    "tuesday": 1,
    "wednesday": 2,
    "thursday": 3,
    "friday": 4,
    "saturday": 5,
    "sunday": 6,
}


@dataclass
class ClassSlot:
    day: str
    start_time: str
    end_time: str
    course_code: str
    course_name: str
    class_type: str  # LECTURE, TUTORIAL, PRACTICAL
    room: str  # location
    alternate_week: bool = False


class Timetable:
    def __init__(self, course_names: dict[str, str] | None = None) -> None:
        self.course_names = {
            k.strip().upper(): v.strip()
            for k, v in (course_names or {}).items()
        }
        self.slots_by_subgroup: dict[str, list[ClassSlot]] = {}

    def resolve_course_name(self, course_code: str) -> str:
        code = course_code.strip().upper()
        return self.course_names.get(code, code)

    def add_slot(self, subgroup: str, slot: ClassSlot) -> None:
        key = subgroup.strip().upper()
        if not slot.course_name:
            slot.course_name = self.resolve_course_name(slot.course_code)
        self.slots_by_subgroup.setdefault(key, []).append(slot)

    def get_schedule(self, subgroup: str, day: str | None = None) -> list[ClassSlot]:
        key = subgroup.strip().upper()
        slots = list(self.slots_by_subgroup.get(key, []))
        if day is not None:
            target_day = day.strip().lower()
            slots = [s for s in slots if s.day.strip().lower() == target_day]
        return sorted(
            slots,
            key=lambda s: (DAY_ORDER.get(
                s.day.strip().lower(), 99), s.start_time),
        )

    def save_to_json(self, filename: str) -> None:
        payload = {
            subgroup: [asdict(slot) for slot in slots]
            for subgroup, slots in self.slots_by_subgroup.items()
        }
        with open(filename, "w", encoding="utf-8") as f:
            json.dump(payload, f, indent=2)


if __name__ == "__main__":
    tt = Timetable({"UCS303": "Operating System",
                   "UMA021": "Numerical Linear Algebra"})
    tt.add_slot(
        " 2c42 ",
        ClassSlot("Monday", "09:00", "09:50", "UCS303",
                  "", "LECTURE", "LT302"),
    )
    tt.add_slot(
        "2C42",
        ClassSlot("Monday", "08:00", "08:50", "UMA021",
                  "", "LECTURE", "LT301"),
    )
    print(tt.get_schedule("2C42", "monday"))
    print("Missing batch:", tt.get_schedule("9X99"))
