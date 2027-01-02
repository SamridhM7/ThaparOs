const TT_BATCH_KEY = "thaparos-tt-batch-v1";
const TT_OVERRIDES_KEY = "thaparos-tt-overrides-v1";
const TT_ELECTIVES_KEY = "thaparos-tt-electives-v1";
const TT_BATCH_ELECTIVES_KEY = "thaparos-tt-batch-electives-v1";
const TT_VIEW_KEY = "thaparos-tt-view-v1";
const TT_DAY_KEY = "thaparos-tt-day-v1";

const DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];

// 50-minute slots from 08:00 AM up to 07:40 PM (14 slots + end boundary)
const SLOTS = [
  [1, "08:00 AM", "08:00"],
  [2, "08:50 AM", "08:50"],
  [3, "09:40 AM", "09:40"],
  [4, "10:30 AM", "10:30"],
  [5, "11:20 AM", "11:20"],
  [6, "12:10 PM", "12:10"],
  [7, "01:00 PM", "13:00"],
  [8, "01:50 PM", "13:50"],
  [9, "02:40 PM", "14:40"],
  [10, "03:30 PM", "15:30"],
  [11, "04:20 PM", "16:20"],
  [12, "05:10 PM", "17:10"],
  [13, "06:00 PM", "18:00"],
  [14, "06:50 PM", "18:50"]
];
const DAY_END_LABEL = "07:40 PM";

let batches = [];
let courseCatalog = {};
let scheduleMap = {};
let overrides = loadJsonStorage(TT_OVERRIDES_KEY, {});
let electiveChoices = loadJsonStorage(TT_ELECTIVES_KEY, {});
let batchElectiveSelection = loadJsonStorage(TT_BATCH_ELECTIVES_KEY, {});
let selectedBatch = "";
let selectedView = localStorage.getItem(TT_VIEW_KEY) === "daily" ? "daily" : "weekly";
let selectedDay = DAYS.includes(localStorage.getItem(TT_DAY_KEY) || "")
  ? localStorage.getItem(TT_DAY_KEY)
  : "ALL";
let activeCell = null;
let activeElectiveContext = null;
let pendingElectiveCodes = new Set();
let loadError = false;
let touchMoved = false;
let menuJustOpenedAt = 0;
let resetGuardUntil = 0;

const searchInput = document.getElementById("batchSearchInput");
const dropdownBtn = document.getElementById("batchDropdownBtn");
const batchMenu = document.getElementById("batchMenu");
const ttBatchLabel = document.getElementById("ttBatchLabel");
const ttBody = document.getElementById("ttBody");
const ttChooseElectivesBtn = document.getElementById("ttChooseElectivesBtn");
const ttResetEditsBtn = document.getElementById("ttResetEditsBtn");
const ttDownloadBtn = document.getElementById("ttDownloadBtn");

const ttViewWeeklyBtn = document.getElementById("ttViewWeeklyBtn");
const ttViewDailyBtn = document.getElementById("ttViewDailyBtn");
const ttDayPills = document.getElementById("ttDayPills");
const ttWeeklyWrap = document.getElementById("ttWeeklyWrap");
const ttDailyWrap = document.getElementById("ttDailyWrap");

const ttEditModal = document.getElementById("ttEditModal");
const ttEditTitle = document.getElementById("ttEditTitle");
const ttEditMeta = document.getElementById("ttEditMeta");
const ttSlotField = document.getElementById("ttSlotField");
const ttStartSlotSelect = document.getElementById("ttStartSlotSelect");
const ttEndSlotSelect = document.getElementById("ttEndSlotSelect");
const ttTypeSelect = document.getElementById("ttTypeSelect");
const ttCodeInput = document.getElementById("ttCodeInput");
const ttNameInput = document.getElementById("ttNameInput");
const ttRoomInput = document.getElementById("ttRoomInput");
const ttCloseModalBtn = document.getElementById("ttCloseModalBtn");
const ttClearSlotBtn = document.getElementById("ttClearSlotBtn");
const ttSaveSlotBtn = document.getElementById("ttSaveSlotBtn");

const ttElectivePickerModal = document.getElementById("ttElectivePickerModal");
const ttElectivePickerMeta = document.getElementById("ttElectivePickerMeta");
const ttElectivePickerList = document.getElementById("ttElectivePickerList");
const ttCloseElectivePickerBtn = document.getElementById("ttCloseElectivePickerBtn");
const ttClearElectivesBtn = document.getElementById("ttClearElectivesBtn");
const ttSaveElectivesBtn = document.getElementById("ttSaveElectivesBtn");

function loadJsonStorage(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveOverrides() {
  localStorage.setItem(TT_OVERRIDES_KEY, JSON.stringify(overrides));
}

function saveElectiveChoices() {
  localStorage.setItem(TT_ELECTIVES_KEY, JSON.stringify(electiveChoices));
}

function saveBatchElectiveSelection() {
  localStorage.setItem(TT_BATCH_ELECTIVES_KEY, JSON.stringify(batchElectiveSelection));
}

function escapeTtHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function timeToMinutes(t) {
  const s = String(t ?? "").trim();
  const m = s.match(/^(\d{1,2}):(\d{2})/);
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}

function normalizeTime(t) {
  const s = String(t ?? "").trim();
  const m = s.match(/^(\d{1,2}):(\d{2})/);
  if (!m) return s;
  return `${String(Number(m[1])).padStart(2, "0")}:${m[2]}`;
}

function baseCodeFrom(code) {
  return String(code || "").trim().toUpperCase().replace(/(?<=\d)[LTPS]$/i, "");
}

function resolveCourseName(code, fallbackName) {
  const clean = String(fallbackName || "").trim();
  const base = baseCodeFrom(code);
  const catalogEntry = courseCatalog?.[base] || courseCatalog?.[code];
  const catalogName = typeof catalogEntry === "string"
    ? catalogEntry
    : catalogEntry?.course_name;

  if (catalogName && catalogName.toUpperCase() !== base) return catalogName;
  if (clean && clean.toUpperCase() !== base) return clean;
  return clean || base || "Class";
}

function inferDuration(item, startNorm) {
  const explicit = Number(item?.duration);
  if (Number.isFinite(explicit) && explicit >= 2) return Math.min(Math.round(explicit), SLOTS.length);

  const startMin = timeToMinutes(startNorm);
  const endMin = timeToMinutes(item?.end_time);
  if (startMin !== null && endMin !== null && endMin > startMin) {
    const slotsCount = Math.round((endMin - startMin) / 50);
    if (slotsCount >= 2) return Math.min(slotsCount, SLOTS.length);
  }
  return String(item?.class_type || "").toUpperCase() === "PRACTICAL" ? 2 : 1;
}

function isJunkSlot(item) {
  const code = String(item?.course_code ?? "").trim().toUpperCase();
  const type = String(item?.class_type ?? "").trim().toUpperCase();
  const name = String(item?.course_name ?? "").trim().toUpperCase();
  if (type === "OTHER") return true;
  if (code === "LAV" || code === "LAB" || code.startsWith("LAB ")) return true;
  if (name === "LAV" || name === "LAB") return true;
  return false;
}

function populateSlotSelects() {
  if (!ttStartSlotSelect || !ttEndSlotSelect) return;
  const optionsHtml = SLOTS.map(
    ([num, label]) => `<option value="${num}">${escapeTtHtml(label)}</option>`
  ).join("");
  ttStartSlotSelect.innerHTML = optionsHtml;
  ttEndSlotSelect.innerHTML = optionsHtml;
}

function splitElectiveField(value) {
  return String(value ?? "")
    .split(/\s*\/\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function normalizeElectiveOptions(item) {
  const explicit = Array.isArray(item?.elective_options) ? item.elective_options : [];
  if (explicit.length) {
    return explicit.map((opt) => ({
      course_code: String(opt?.course_code || "").trim(),
      base_course_code: baseCodeFrom(opt?.base_course_code || opt?.course_code || ""),
      course_name: resolveCourseName(opt?.course_code, opt?.course_name),
      room: String(opt?.room || "-").trim() || "-"
    })).filter((opt) => opt.base_course_code);
  }

  // Older timetable exports sometimes store parallel elective choices as
  // slash-separated course codes, names and rooms in one timetable row.
  const codes = splitElectiveField(item?.course_code);
  if (codes.length < 2) return [];
  const names = splitElectiveField(item?.course_name);
  const rooms = splitElectiveField(item?.room);

  return codes.map((code, index) => ({
    course_code: code,
    base_course_code: baseCodeFrom(code),
    course_name: resolveCourseName(code, names[index] || names[0] || code),
    room: rooms[index] || rooms[0] || "-"
  })).filter((opt) => opt.base_course_code);
}

function normalizeDataset(raw) {
  if (!raw || typeof raw !== "object") return { list: [], map: {}, catalog: {} };
  courseCatalog = raw.courses && typeof raw.courses === "object" ? raw.courses : {};
  const source = raw.schedules && typeof raw.schedules === "object" ? raw.schedules : raw;
  const list = Array.isArray(raw.batches) && raw.batches.length
    ? [...raw.batches]
    : Object.keys(source).filter((k) => Array.isArray(source[k]) || (source[k] && typeof source[k] === "object"));

  list.sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));

  const map = {};
  for (const batch of list) {
    const entry = source[batch];
    if (Array.isArray(entry)) {
      const grid = {};
      for (const d of DAYS) grid[d] = {};

      for (const item of entry) {
        if (isJunkSlot(item)) continue;
        const day = String(item?.day ?? "").trim().toUpperCase();
        if (!grid[day]) continue;
        const startNorm = normalizeTime(item?.start_time);
        const slotIdx = SLOTS.findIndex(([, , hhmm]) => hhmm === startNorm);
        if (slotIdx === -1) continue;

        const classType = String(item?.class_type || "LECTURE").toUpperCase();
        const duration = classType === "PRACTICAL" ? Math.max(2, inferDuration(item, startNorm)) : 1;
        const rawCode = String(item?.course_code || "").trim();
        const options = normalizeElectiveOptions(item);
        const isElective = Boolean(item?.is_elective) || options.length > 1;

        const slotObj = {
          type: classType,
          code: rawCode,
          name: isElective
            ? (item?.course_name || `Elective (${options.length})`)
            : resolveCourseName(rawCode, item?.course_name),
          room: String(item?.room || "-").trim() || "-",
          alternateWeek: Boolean(item?.alternate_week),
          isElective,
          electiveOptions: options
        };

        for (let k = 0; k < duration && slotIdx + k < SLOTS.length; k += 1) {
          const targetSlotNum = SLOTS[slotIdx + k][0];
          if (!grid[day][targetSlotNum]) {
            grid[day][targetSlotNum] = { ...slotObj };
          }
        }
      }
      map[batch] = grid;
    } else if (entry && typeof entry === "object") {
      map[batch] = entry;
    }
  }
  return { list, map, catalog: courseCatalog };
}

function resolveBatchKey(batchName) {
  const target = String(batchName || "").trim();
  if (!target) return "";
  if (scheduleMap[target]) return target;
  const lower = target.toLowerCase();
  const match = batches.find((b) => String(b).toLowerCase() === lower);
  return match || target;
}

function getElectiveKey(batch, day, slotNum) {
  return `${batch}|${day}|${slotNum}`;
}

function getBatchSelectedElectives(batch) {
  const arr = batchElectiveSelection?.[batch];
  return Array.isArray(arr) ? arr.map(baseCodeFrom).filter(Boolean) : [];
}

function collectBatchElectiveOptions(batch) {
  const grid = scheduleMap?.[batch];
  if (!grid) return [];
  const byBase = new Map();

  for (const day of DAYS) {
    const dayGrid = grid[day] || {};
    for (const [slotNum, timeLabel] of SLOTS) {
      const slot = dayGrid[String(slotNum)] ?? dayGrid[slotNum];
      if (!slot?.isElective || !Array.isArray(slot.electiveOptions)) continue;

      for (const opt of slot.electiveOptions) {
        const base = baseCodeFrom(opt.base_course_code || opt.course_code);
        if (!base) continue;
        const entry = byBase.get(base) || {
          baseCode: base,
          courseCode: opt.course_code || base,
          courseName: resolveCourseName(opt.course_code || base, opt.course_name),
          rooms: new Set(),
          slots: [],
          slotKeys: []
        };
        if (opt.room && opt.room !== "-") entry.rooms.add(opt.room);
        const slotDesc = `${day.slice(0, 3)} ${timeLabel.replace(/\s+(AM|PM)$/i, "")}`;
        const slotKey = `${day}|${slotNum}`;
        if (!entry.slots.includes(slotDesc)) entry.slots.push(slotDesc);
        if (!entry.slotKeys.includes(slotKey)) entry.slotKeys.push(slotKey);
        byBase.set(base, entry);
      }
    }
  }

  return Array.from(byBase.values()).sort((a, b) => a.baseCode.localeCompare(b.baseCode));
}

function electiveSelectionConflicts(batch, candidateCode, selectedCodes) {
  const options = collectBatchElectiveOptions(batch);
  const candidate = options.find((item) => item.baseCode === baseCodeFrom(candidateCode));
  if (!candidate) return false;
  const candidateSlots = new Set(candidate.slotKeys);

  return options.some((other) => {
    if (other.baseCode === candidate.baseCode || !selectedCodes.includes(other.baseCode)) return false;
    return other.slotKeys.some((key) => candidateSlots.has(key));
  });
}

function getEffectiveSlot(batch, day, slotNum) {
  const batchOv = overrides?.[batch]?.[day];
  if (batchOv && Object.prototype.hasOwnProperty.call(batchOv, String(slotNum))) {
    const ov = batchOv[String(slotNum)];
    return ov ? { slot: ov, edited: true, isElective: false } : { slot: null, edited: true, isElective: false };
  }

  const base = scheduleMap[batch]?.[day]?.[String(slotNum)] ?? scheduleMap[batch]?.[day]?.[slotNum] ?? null;
  if (!base || isJunkSlot(base)) return { slot: null, edited: false, isElective: false };

  const options = Array.isArray(base.electiveOptions) ? base.electiveOptions : [];
  if (base.isElective && options.length) {
    const slotPickedCode = electiveChoices[getElectiveKey(batch, day, slotNum)];
    const batchPickedBases = getBatchSelectedElectives(batch);
    const chosenCode = slotPickedCode
      ? baseCodeFrom(slotPickedCode)
      : batchPickedBases.find((code) => options.some((opt) =>
        baseCodeFrom(opt.base_course_code || opt.course_code) === code
      ));
    const picked = options.find((opt) =>
      baseCodeFrom(opt.base_course_code || opt.course_code) === chosenCode
    );

    // Elective slots are intentionally empty until the student picks one.
    if (!picked) return { slot: null, edited: false, isElective: true };

    return {
      slot: {
        type: base.type,
        code: picked.course_code || picked.base_course_code,
        name: resolveCourseName(picked.course_code, picked.course_name),
        room: picked.room || "-",
        alternateWeek: base.alternateWeek,
        isElective: true,
        electiveOptions: options
      },
      edited: false,
      isElective: true
    };
  }

  return {
    slot: { ...base, name: resolveCourseName(base.code, base.name) },
    edited: false,
    isElective: false
  };
}

function getVisibleWeeklySlots(batch) {
  let lastIdx = 5;
  for (let i = 0; i < SLOTS.length; i += 1) {
    const slotNum = SLOTS[i][0];
    const hasClass = DAYS.some((day) => Boolean(getEffectiveSlot(batch, day, slotNum).slot));
    if (hasClass) lastIdx = Math.max(lastIdx, i);
  }
  return SLOTS.slice(0, lastIdx + 1);
}

function getSlotSpanEnd(batch, day, startSlotNum) {
  const startIdx = SLOTS.findIndex(([n]) => String(n) === String(startSlotNum));
  if (startIdx === -1) return String(startSlotNum);
  const { slot } = getEffectiveSlot(batch, day, startSlotNum);
  if (!slot) return String(startSlotNum);

  const key = `${slot.type}|${slot.code}|${slot.name}|${slot.room}`;
  let endIdx = startIdx;
  while (endIdx + 1 < SLOTS.length) {
    const nextNum = SLOTS[endIdx + 1][0];
    const next = getEffectiveSlot(batch, day, nextNum).slot;
    if (!next) break;
    const nextKey = `${next.type}|${next.code}|${next.name}|${next.room}`;
    if (nextKey !== key) break;
    endIdx += 1;
  }
  return String(SLOTS[endIdx][0]);
}

function renderBatchMenu(filter = "") {
  if (!batchMenu) return;
  if (!batches.length) {
    batchMenu.innerHTML = `
      <div class="muted" style="padding:0.65rem 0.75rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
        <span>${loadError ? "Could not load subgroups." : "No subgroups found."}</span>
        <button id="ttRetryLoadBtn" class="btn btn-ghost btn-sm" type="button">Retry</button>
      </div>
    `;
    return;
  }

  const q = filter.trim().toLowerCase();
  const matches = q
    ? batches.filter((b) => String(b).toLowerCase().includes(q))
    : batches;

  batchMenu.innerHTML = matches.length
    ? matches.map((b) => `
        <button class="tt-option mono ${b === selectedBatch ? "active" : ""}" type="button" data-batch="${escapeTtHtml(b)}">
          ${escapeTtHtml(b)}
        </button>
      `).join("")
    : `<div class="muted" style="padding:0.55rem 0.7rem">No matching batch</div>`;
}

function openMenu(filter = "") {
  if (!batchMenu) return;
  renderBatchMenu(filter);
  batchMenu.classList.remove("hidden");
  batchMenu.style.display = "block";
  menuJustOpenedAt = Date.now();
  searchInput?.closest(".tt-picker")?.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  if (!batchMenu) return;
  batchMenu.classList.add("hidden");
  batchMenu.style.display = "none";
  searchInput?.closest(".tt-picker")?.setAttribute("aria-expanded", "false");
}

function syncViewUi() {
  const isDaily = selectedView === "daily";
  ttViewWeeklyBtn?.classList.toggle("active", !isDaily);
  ttViewDailyBtn?.classList.toggle("active", isDaily);
  ttViewWeeklyBtn?.setAttribute("aria-selected", String(!isDaily));
  ttViewDailyBtn?.setAttribute("aria-selected", String(isDaily));

  ttWeeklyWrap?.classList.toggle("hidden", isDaily);
  ttDailyWrap?.classList.toggle("hidden", !isDaily);
  ttDayPills?.classList.toggle("hidden", !isDaily);

  ttDayPills?.querySelectorAll("[data-tt-day]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.ttDay === selectedDay);
  });

  if (ttChooseElectivesBtn) {
    const hasElectives = collectBatchElectiveOptions(selectedBatch).length > 0;
    ttChooseElectivesBtn.classList.toggle("hidden", !hasElectives);
    const count = getBatchSelectedElectives(selectedBatch).length;
    ttChooseElectivesBtn.textContent = count
      ? `Choose electives (${count})`
      : "Choose electives";
  }
}

function renderElectivePickerList() {
  if (!ttElectivePickerList) return;
  const opts = collectBatchElectiveOptions(selectedBatch);
  if (!opts.length) {
    ttElectivePickerList.innerHTML = `
      <div class="muted" style="padding:0.9rem">
        No elective choices are available for ${escapeTtHtml(selectedBatch || "this batch")}.
      </div>
    `;
    if (ttSaveElectivesBtn) ttSaveElectivesBtn.textContent = "Show my week";
    return;
  }

  ttElectivePickerList.innerHTML = opts.map((opt) => {
    const checked = pendingElectiveCodes.has(opt.baseCode);
    const conflicts = !checked && electiveSelectionConflicts(
      selectedBatch,
      opt.baseCode,
      Array.from(pendingElectiveCodes)
    );
    const rooms = Array.from(opt.rooms).join(", ");
    const metaParts = [opt.courseCode];
    if (rooms) metaParts.push(rooms);
    if (opt.slots.length) metaParts.push(opt.slots.join(", "));
    return `
      <button
        type="button"
        class="tt-elective-row ${checked ? "is-checked" : ""} ${conflicts ? "is-disabled" : ""}"
        data-elective-toggle="${escapeTtHtml(opt.baseCode)}"
        aria-pressed="${String(checked)}"
        ${conflicts ? "disabled" : ""}
      >
        <div class="tt-elective-row-main">
          <div class="tt-elective-row-title">${escapeTtHtml(opt.courseName)}</div>
          <div class="tt-elective-row-sub mono">${escapeTtHtml(metaParts.join(" • "))}</div>
          ${conflicts ? '<div class="tt-elective-conflict">Clashes with an already selected elective</div>' : ""}
        </div>
        <span class="tt-elective-check" aria-hidden="true">${checked ? "✓" : ""}</span>
      </button>
    `;
  }).join("");

  if (ttSaveElectivesBtn) {
    ttSaveElectivesBtn.textContent = `Show my week (${pendingElectiveCodes.size} selected)`;
  }
}

function openElectivePickerModal() {
  if (!selectedBatch || !ttElectivePickerModal) return;
  pendingElectiveCodes = new Set(getBatchSelectedElectives(selectedBatch));
  if (ttElectivePickerMeta) {
    ttElectivePickerMeta.textContent = `Batch ${selectedBatch}`;
  }
  renderElectivePickerList();
  ttElectivePickerModal.classList.remove("hidden");
}

function closeElectivePickerModal() {
  ttElectivePickerModal?.classList.add("hidden");
}

function getDayClasses(batch, day) {
  const items = [];
  for (let i = 0; i < SLOTS.length; i += 1) {
    const [slotNum, timeLabel] = SLOTS[i];
    const { slot, edited, isElective } = getEffectiveSlot(batch, day, slotNum);
    if (!slot) continue;

    const rawType = String(slot.type || "LECTURE").toUpperCase();
    const code = String(slot.code || "").trim();
    const name = String(slot.name || slot.code || "Class").trim();
    const room = String(slot.room || "").trim();
    const prev = items[items.length - 1];

    if (
      prev &&
      prev.code === code &&
      prev.name === name &&
      prev.type === rawType &&
      prev.room === room &&
      prev.endIdx === i - 1
    ) {
      prev.endIdx = i;
      prev.endLabel = SLOTS[i + 1]?.[1] || DAY_END_LABEL;
      prev.edited = prev.edited || edited;
    } else {
      items.push({
        slotNum,
        startIdx: i,
        endIdx: i,
        startLabel: timeLabel,
        endLabel: SLOTS[i + 1]?.[1] || DAY_END_LABEL,
        type: rawType,
        code,
        name,
        room,
        edited,
        isElective,
        electiveOptions: slot.electiveOptions || []
      });
    }
  }
  return items.sort((a, b) => a.startIdx - b.startIdx);
}

function getFirstFreeSlot(batch, day) {
  const used = new Set(
    SLOTS
      .map(([num]) => num)
      .filter((num) => Boolean(getEffectiveSlot(batch, day, num).slot))
  );
  return SLOTS.find(([num]) => !used.has(num))?.[0] ?? 1;
}

function renderDaily() {
  if (!ttDailyWrap) return;
  if (!selectedBatch || (!scheduleMap[selectedBatch] && !overrides[selectedBatch])) {
    ttDailyWrap.innerHTML = `<div class="muted tt-daily-empty">Pick a subgroup above to view daily classes.</div>`;
    return;
  }

  const daysToRender = selectedDay === "ALL" ? DAYS : [selectedDay];
  const sections = daysToRender.map((day) => {
    const items = getDayClasses(selectedBatch, day);
    const countLabel = `${items.length} ${items.length === 1 ? "block" : "blocks"}`;

    const cardsHtml = items
      .map((item) => {
        const type = ["LECTURE", "TUTORIAL", "PRACTICAL"].includes(item.type) ? item.type : "LECTURE";
        const showRoom = item.room && item.room !== "-";
        const timeRange = `${item.startLabel} – ${item.endLabel}`;
        return `
          <div
            class="tt-day-card tt-type-${escapeTtHtml(type)}${item.edited ? " is-edited" : ""}"
            data-tt-day="${escapeTtHtml(day)}"
            data-tt-slot="${escapeTtHtml(item.slotNum)}"
          >
            <button
              type="button"
              class="tt-slot-del"
              data-tt-del-day="${escapeTtHtml(day)}"
              data-tt-del-slot="${escapeTtHtml(item.slotNum)}"
              title="Remove slot"
              aria-label="Remove slot"
            >&times;</button>
            <div class="tt-day-card-top">
              <span class="tt-day-time mono">${escapeTtHtml(timeRange)}</span>
            </div>
            <div class="tt-day-title">${escapeTtHtml(item.name || item.code || "Class")}</div>
            <div class="tt-day-meta mono">
              ${showRoom ? `<span class="tt-room tt-room-pill">${escapeTtHtml(item.room)}</span>` : ""}
              ${item.code ? `<span class="tt-code">${escapeTtHtml(item.code)}</span>` : ""}
            </div>
            <div class="tt-day-footer">
              <span class="tt-badge ${escapeTtHtml(type)}">${escapeTtHtml(type)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    const addTileHtml = `
      <button type="button" class="tt-day-add-card" data-add-day="${escapeTtHtml(day)}">
        <span class="tt-day-add-plus">+</span>
        <span>Add class</span>
      </button>
    `;

    const emptyHtml = items.length
      ? ""
      : `<div class="muted tt-day-free">No classes scheduled.</div>`;

    return `
      <details class="tt-day-group" open data-day="${escapeTtHtml(day)}">
        <summary class="tt-day-head">
          <span class="tt-day-heading mono">${escapeTtHtml(day)}</span>
          <span class="tt-day-meta-right">
            <span class="tt-day-count mono muted">${countLabel}</span>
            <span class="tt-day-chevron" aria-hidden="true">&#9662;</span>
          </span>
        </summary>
        <div class="tt-day-body">
          ${emptyHtml}
          <div class="tt-day-grid">
            ${cardsHtml}
            ${addTileHtml}
          </div>
        </div>
      </details>
    `;
  });

  ttDailyWrap.innerHTML = sections.join("");
}

function selectBatch(chosen) {
  const resolved = resolveBatchKey(chosen);
  selectedBatch = resolved;
  if (resolved) localStorage.setItem(TT_BATCH_KEY, resolved);
  if (searchInput) searchInput.value = resolved;
  renderGrid(resolved, true);
  closeMenu();
  searchInput?.blur();
}

function renderGrid(batch, syncInput = false) {
  const resolved = resolveBatchKey(batch || "");
  if (!resolved && selectedBatch && Date.now() < resetGuardUntil) {
    return;
  }

  selectedBatch = resolved;
  if (searchInput && (syncInput || document.activeElement !== searchInput)) {
    searchInput.value = selectedBatch;
  }
  if (selectedBatch) {
    localStorage.setItem(TT_BATCH_KEY, selectedBatch);
  }
  if (ttBatchLabel) {
    if (selectedBatch) {
      const viewLabel = selectedView === "daily" ? "Daily" : "Weekly";
      ttBatchLabel.innerHTML = `${viewLabel} timetable for <strong>${escapeTtHtml(selectedBatch.toUpperCase())}</strong>`;
      ttBatchLabel.classList.remove("hidden");
    } else {
      ttBatchLabel.textContent = "";
      ttBatchLabel.classList.add("hidden");
    }
  }

  syncViewUi();

  if (!selectedBatch || (!scheduleMap[selectedBatch] && !overrides[selectedBatch])) {
    if (ttBody) ttBody.innerHTML = "";
    renderDaily();
    return;
  }
  if (!ttBody) return;

  const visibleSlots = getVisibleWeeklySlots(selectedBatch);

  ttBody.innerHTML = visibleSlots.map(([slotNum, timeLabel]) => {
    const cells = DAYS.map((day) => {
      const { slot, edited } = getEffectiveSlot(selectedBatch, day, slotNum);
      if (!slot) {
        return `
          <td class="tt-empty">
            <button class="tt-slot-add mono" type="button" data-tt-day="${day}" data-tt-slot="${slotNum}" title="Add class">+</button>
          </td>
        `;
      }
      const rawType = String(slot.type || "LECTURE").toUpperCase();
      const badgeClass = ["LECTURE", "TUTORIAL", "PRACTICAL"].includes(rawType) ? rawType : "LECTURE";
      const fullName = String(slot.name || slot.code || "Class").trim();
      const roomText = String(slot.room || "").trim();
      const showRoom = roomText && roomText !== "-";
      const codeText = String(slot.code || "").trim();
      return `
        <td>
          <div class="tt-slot ${edited ? "is-edited" : ""}" data-tt-day="${day}" data-tt-slot="${slotNum}">
            <button class="tt-slot-del" type="button" data-tt-del-day="${day}" data-tt-del-slot="${slotNum}" aria-label="Remove slot">&times;</button>
            <div class="tt-name">${escapeTtHtml(fullName)}</div>
            <div class="tt-meta-row tt-meta-room-code">
              ${showRoom ? `<span class="tt-room tt-room-pill mono">${escapeTtHtml(roomText)}</span>` : ""}
              ${codeText ? `<span class="tt-code mono">${escapeTtHtml(codeText)}</span>` : ""}
            </div>
            <div class="tt-meta-row tt-meta-type">
              <span class="tt-badge ${badgeClass}">${escapeTtHtml(rawType)}</span>
            </div>
          </div>
        </td>
      `;
    }).join("");

    const timeHtml = timeLabel.replace(/\s+(AM|PM)$/i, "<br><span>$1</span>");
    return `<tr><td class="tt-time-col mono">${timeHtml}</td>${cells}</tr>`;
  }).join("");

  renderDaily();
}

function setSlotOverride(batch, day, slotNum, value) {
  const key = resolveBatchKey(batch);
  if (!key) return;
  overrides[key] = overrides[key] || {};
  overrides[key][day] = overrides[key][day] || {};
  overrides[key][day][String(slotNum)] = value;
  saveOverrides();
  renderGrid(key);
}

function setSlotRangeOverride(batch, day, startSlotNum, endSlotNum, value) {
  const key = resolveBatchKey(batch);
  if (!key) return;
  const startIdx = SLOTS.findIndex(([n]) => String(n) === String(startSlotNum));
  const endIdx = SLOTS.findIndex(([n]) => String(n) === String(endSlotNum));
  if (startIdx === -1) return;

  const lo = startIdx;
  const hi = endIdx >= startIdx ? endIdx : startIdx;

  overrides[key] = overrides[key] || {};
  overrides[key][day] = overrides[key][day] || {};
  for (let i = lo; i <= hi; i += 1) {
    const targetNum = String(SLOTS[i][0]);
    overrides[key][day][targetNum] = value ? { ...value } : null;
  }
  saveOverrides();
  renderGrid(key);
}

function syncModalSlotMeta(day, startSlotNum) {
  const startStr = String(startSlotNum || "1");
  const { slot } = getEffectiveSlot(selectedBatch, day, startStr);
  const startLabel = SLOTS.find(([n]) => String(n) === startStr)?.[1] || "";
  const endNum = Number(ttEndSlotSelect?.value || startStr);
  const endLabel = SLOTS[endNum]?.[1] || DAY_END_LABEL;

  if (ttEditTitle) ttEditTitle.textContent = slot ? "Edit Slot" : "Add Slot";
  if (ttEditMeta) {
    ttEditMeta.textContent = selectedView === "daily" && endNum > Number(startStr)
      ? `${selectedBatch} • ${day} • ${startLabel} – ${endLabel}`
      : `${selectedBatch} • ${day} • ${startLabel}`;
  }

  if (ttTypeSelect) {
    ttTypeSelect.value = ["LECTURE", "TUTORIAL", "PRACTICAL"].includes(String(slot?.type || "").toUpperCase())
      ? String(slot.type).toUpperCase()
      : "LECTURE";
  }
  if (ttCodeInput) ttCodeInput.value = slot?.code || "";
  if (ttNameInput) ttNameInput.value = slot?.name || "";
  if (ttRoomInput) ttRoomInput.value = slot?.room || "";
}

function openEditModal(day, slotNum) {
  if (!selectedBatch) return;
  const startStr = String(slotNum || "1");
  if (!ttEditModal) {
    const code = prompt("Course code (e.g. UCS303):", "") ?? "";
    if (!code.trim()) return;
    const name = prompt("Course name:", code.trim()) ?? code.trim();
    const room = prompt("Room:", "-") ?? "-";
    setSlotOverride(selectedBatch, day, startStr, {
      type: "LECTURE",
      code: code.trim(),
      name: name.trim(),
      room: room.trim() || "-"
    });
    return;
  }

  const endStr = selectedView === "daily" ? getSlotSpanEnd(selectedBatch, day, startStr) : startStr;
  activeCell = { day, slotNum: startStr, endSlotNum: endStr };

  ttSlotField?.classList.toggle("hidden", selectedView !== "daily");

  if (ttStartSlotSelect) ttStartSlotSelect.value = startStr;
  if (ttEndSlotSelect) ttEndSlotSelect.value = endStr;
  syncModalSlotMeta(day, startStr);
  ttEditModal.classList.remove("hidden");
}

function closeEditModal() {
  activeCell = null;
  ttEditModal?.classList.add("hidden");
}

function getCanvasColors(theme) {
  if (theme === "beige") {
    return {
      bg: "#f6f1ea", surface: "#fcf9f4", surface2: "#ede4d8", border: "#d8cbb8",
      text: "#2a211b", muted: "#6f5e52", accent: "#6b4226",
      codeBg: "rgba(185, 28, 28, 0.14)", codeBorder: "rgba(220, 38, 38, 0.36)", codeText: "#991b1b",
      lectureBg: "rgba(107, 66, 38, 0.15)", lectureBorder: "rgba(107, 66, 38, 0.34)", lectureText: "#5c371e",
      tutBg: "rgba(146, 92, 56, 0.16)", tutBorder: "rgba(146, 92, 56, 0.34)", tutText: "#7c4928",
      pracBg: "rgba(180, 122, 74, 0.18)", pracBorder: "rgba(180, 122, 74, 0.38)", pracText: "#8c5425"
    };
  }
  if (theme === "light") {
    return {
      bg: "#f5f6fa", surface: "#ffffff", surface2: "#f1f3f7", border: "#dde2eb",
      text: "#172033", muted: "#667085", accent: "#315fea",
      codeBg: "rgba(225, 29, 72, 0.12)", codeBorder: "rgba(225, 29, 72, 0.34)", codeText: "#be123c",
      lectureBg: "rgba(49, 95, 234, 0.12)", lectureBorder: "rgba(49, 95, 234, 0.34)", lectureText: "#315fea",
      tutBg: "rgba(147, 51, 234, 0.12)", tutBorder: "rgba(147, 51, 234, 0.34)", tutText: "#7e22ce",
      pracBg: "rgba(217, 119, 6, 0.14)", pracBorder: "rgba(217, 119, 6, 0.36)", pracText: "#b45309"
    };
  }
  return {
    bg: "#050609", surface: "#0d1117", surface2: "#131923", border: "#202733",
    text: "#e8edf5", muted: "#8993a2", accent: "#16cbe3",
    codeBg: "rgba(244, 63, 94, 0.18)", codeBorder: "rgba(251, 113, 133, 0.45)", codeText: "#fda4af",
    lectureBg: "rgba(22, 203, 227, 0.16)", lectureBorder: "rgba(22, 203, 227, 0.34)", lectureText: "#16cbe3",
    tutBg: "rgba(168, 85, 247, 0.18)", tutBorder: "rgba(192, 132, 252, 0.36)", tutText: "#c084fc",
    pracBg: "rgba(245, 158, 11, 0.18)", pracBorder: "rgba(251, 191, 36, 0.38)", pracText: "#fbbf24"
  };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawSlotCardRows(ctx, pal, slot, cardX, cardY, cardW, cardH, rightMetaText = "") {
  ctx.fillStyle = pal.surface;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 10);
  ctx.fill();
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  const padX = 12;
  const row1Y = cardY + 22;
  let rightReserve = 0;

  if (rightMetaText) {
    ctx.font = "600 10px 'JetBrains Mono', monospace";
    const pillW = ctx.measureText(rightMetaText).width + 14;
    const pillH = 20;
    const pillX = cardX + cardW - padX - pillW;
    const pillY = row1Y - pillH / 2;

    ctx.fillStyle = pal.surface2;
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 10);
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.stroke();

    ctx.fillStyle = pal.text;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(rightMetaText, pillX + pillW / 2, row1Y);
    rightReserve = pillW + 10;
  }

  const name = String(slot.name || slot.code || "Class").trim();
  const maxNameW = Math.max(40, cardW - padX * 2 - rightReserve);
  ctx.fillStyle = pal.text;
  ctx.font = "600 13px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  let displayName = name;
  if (ctx.measureText(displayName).width > maxNameW) {
    while (displayName.length > 1 && ctx.measureText(`${displayName}…`).width > maxNameW) {
      displayName = displayName.slice(0, -1);
    }
    displayName = `${displayName}…`;
  }
  ctx.fillText(displayName, cardX + padX, row1Y);

  let cursorX = cardX + padX;
  const row2Y = cardY + 51;
  const room = String(slot.room || "").trim();
  const showRoom = room && room !== "-";
  const code = String(slot.code || "").trim();

  if (showRoom) {
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    const roomW = ctx.measureText(room).width + 14;
    ctx.fillStyle = pal.codeBg;
    drawRoundedRect(ctx, cursorX, row2Y - 9, roomW, 18, 9);
    ctx.fill();
    ctx.strokeStyle = pal.codeBorder;
    ctx.stroke();
    ctx.fillStyle = pal.codeText;
    ctx.textAlign = "left";
    ctx.fillText(room, cursorX + 7, row2Y);
    cursorX += roomW + 8;
  }

  if (code) {
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    const codeW = ctx.measureText(code).width + 14;
    if (cursorX + codeW <= cardX + cardW - padX) {
      ctx.fillStyle = "rgba(148, 163, 184, 0.12)";
      drawRoundedRect(ctx, cursorX, row2Y - 9, codeW, 18, 9);
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
      ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.textAlign = "left";
      ctx.fillText(code, cursorX + 7, row2Y);
    }
  }

  const t = String(slot.type || "LECTURE").toUpperCase();
  const badgePalette = t === "PRACTICAL"
    ? { bg: pal.pracBg, border: pal.pracBorder, color: pal.pracText }
    : t === "TUTORIAL"
      ? { bg: pal.tutBg, border: pal.tutBorder, color: pal.tutText }
      : { bg: pal.lectureBg, border: pal.lectureBorder, color: pal.lectureText };

  const row3Y = cardY + 79;
  ctx.font = "700 10px Inter, sans-serif";
  const badgeW = ctx.measureText(t).width + 14;
  ctx.fillStyle = badgePalette.bg;
  drawRoundedRect(ctx, cardX + padX, row3Y - 9, badgeW, 18, 9);
  ctx.fill();
  ctx.strokeStyle = badgePalette.border;
  ctx.stroke();
  ctx.fillStyle = badgePalette.color;
  ctx.textAlign = "left";
  ctx.fillText(t, cardX + padX + 7, row3Y);
}

function createHiDpiCanvas(logicalWidth, logicalHeight, scale = 2) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(logicalWidth * scale);
  canvas.height = Math.round(logicalHeight * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.imageSmoothingEnabled = true;
  return { canvas, ctx };
}


async function triggerPngDownload(canvas, filename) {
  const blob = await new Promise(resolve => {
    canvas.toBlob(resolve, "image/png");
  });

  if (!blob) {
    alert("Could not generate timetable image.");
    return;
  }

  // Mobile: open the native sharing menu with the PNG attached.
  const isMobile = window.matchMedia("(max-width: 920px)").matches;

  if (isMobile) {
    const file = new File([blob], filename, {
      type: "image/png"
    });

    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title: "ThaparOS Timetable"
        });
        return;
      } catch (err) {
        // User cancelled sharing: don't trigger another download.
        if (err.name === "AbortError") return;

        console.error("Image sharing failed:", err);
      }
    }
  }

  // Desktop or unsupported mobile browser: normal PNG download.
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 2000);
}


function downloadDailyWeekPng(pal) {
  const pad = 24;
  const colW = 360;
  const colGap = 14;
  const cardH = 104;
  const cardGap = 12;
  const dayHeaderH = 38;
  const topPad = 76;

  const dayColumns = DAYS.map((day) => ({ day, items: getDayClasses(selectedBatch, day) }));
  const maxItems = Math.max(1, ...dayColumns.map((d) => d.items.length));

  const logicalW = pad * 2 + DAYS.length * colW + (DAYS.length - 1) * colGap;
  const logicalH = pad + topPad + dayHeaderH + 12 + maxItems * (cardH + cardGap) + pad;
  const { canvas, ctx } = createHiDpiCanvas(logicalW, logicalH, 2);

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, logicalW, logicalH);

  ctx.fillStyle = pal.text;
  ctx.font = "700 28px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(`ThaparOS — ${selectedBatch} Full Week (Daily View)`, pad, pad + 30);

  dayColumns.forEach(({ day, items }, cIdx) => {
    const x = pad + cIdx * (colW + colGap);
    const y = pad + topPad;

    ctx.fillStyle = pal.surface2;
    drawRoundedRect(ctx, x, y, colW, dayHeaderH, 8);
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = pal.text;
    ctx.font = "700 13px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(day, x + 12, y + dayHeaderH / 2);

    ctx.fillStyle = pal.muted;
    ctx.font = "600 12px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(`${items.length} blocks`, x + colW - 12, y + dayHeaderH / 2);

    items.forEach((item, rIdx) => {
      const cardY = y + dayHeaderH + 12 + rIdx * (cardH + cardGap);
      drawSlotCardRows(ctx, pal, item, x, cardY, colW, cardH, `${item.startLabel}–${item.endLabel}`);
    });
  });

  triggerPngDownload(canvas, `thaparos-${selectedBatch.toLowerCase()}-daily-week.png`);
}

function downloadMobileWeeklyPng() {
  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  const pal = getCanvasColors(theme);

  const visibleSlots = getVisibleWeeklySlots(selectedBatch);

  // Compact timetable dimensions
  const pad = 12;
  const timeColW = 110;
  const dayColW = 230;
  const headerH = 48;
  const rowH = 112;

  const tableX = pad;
  const tableY = pad;
  const tableW = timeColW + dayColW * DAYS.length;
  const tableH = headerH + rowH * visibleSlots.length;

  const logicalW = tableW + pad * 2;
  const logicalH = tableH + pad * 2;

  const { canvas, ctx } = createHiDpiCanvas(logicalW, logicalH, 2);

  // Background
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, logicalW, logicalH);

  // Table background
  ctx.fillStyle = pal.surface;
  ctx.fillRect(tableX, tableY, tableW, tableH);

  // Header
  ctx.fillStyle = pal.surface2;
  ctx.fillRect(tableX, tableY, tableW, headerH);

  ctx.fillStyle = pal.text;
  ctx.font = "700 12px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillText("TIME", tableX + timeColW / 2, tableY + headerH / 2);

  DAYS.forEach((day, i) => {
    ctx.fillText(
      day,
      tableX + timeColW + i * dayColW + dayColW / 2,
      tableY + headerH / 2
    );
  });

  // Small pill helper
  function drawMobilePill(label, centerX, centerY, bg, border, fg, maxW, fontSize = 8) {
    if (!label || label === "-") return;

    ctx.font = `700 ${fontSize}px Inter, sans-serif`;

    const pillH = 13;
    const pillW = Math.min(ctx.measureText(label).width + 10, maxW);

    drawRoundedRect(
      ctx,
      centerX - pillW / 2,
      centerY - pillH / 2,
      pillW,
      pillH,
      6
    );

    ctx.fillStyle = bg;
    ctx.fill();

    ctx.strokeStyle = border;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, centerX, centerY, pillW - 5);
  }

  // Class card
  function drawMobileClass(slot, x, y) {
    const cardX = x + 5;
    const cardY = y + 5;
    const cardW = dayColW - 10;
    const cardH = rowH - 10;
    const centerX = cardX + cardW / 2;

    // Card background
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 8);

    ctx.fillStyle = pal.surface;
    ctx.fill();

    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    // 1. Class type
    const type = String(slot.type || "LECTURE").toUpperCase();

    const badge = type === "PRACTICAL"
      ? {
        bg: pal.pracBg,
        border: pal.pracBorder,
        text: pal.pracText
      }
      : type === "TUTORIAL"
        ? {
          bg: pal.tutBg,
          border: pal.tutBorder,
          text: pal.tutText
        }
        : {
          bg: pal.lectureBg,
          border: pal.lectureBorder,
          text: pal.lectureText
        };

    drawMobilePill(
      type,
      centerX,
      cardY + 13,
      badge.bg,
      badge.border,
      badge.text,
      cardW - 16,
      7
    );

    // 2. Subject name — maximum two lines
    const name = String(slot.name || slot.code || "Class").trim();
    const words = name.split(/\s+/);
    const lines = [];

    ctx.font = "600 12px Inter, sans-serif";

    let line = "";

    for (const word of words) {
      const test = line ? `${line} ${word}` : word;

      if (ctx.measureText(test).width > cardW - 18 && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }

    if (line) lines.push(line);

    const shownLines = lines.slice(0, 2);
    const lineH = 13;
    const nameCenterY = cardY + 37;
    const nameStartY =
      nameCenterY - ((shownLines.length - 1) * lineH) / 2;

    ctx.fillStyle = pal.text;
    ctx.font = "600 12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    shownLines.forEach((txt, i) => {
      ctx.fillText(
        txt,
        centerX,
        nameStartY + i * lineH,
        cardW - 18
      );
    });

    // 3. Subject code
    const code = String(slot.code || "").trim();

    if (code) {
      drawMobilePill(
        code,
        centerX,
        cardY + 59,
        pal.codeBg,
        pal.codeBorder,
        pal.codeText,
        cardW - 16,
        7
      );
    }

    // 4. Room number
    const room = String(slot.room || "").trim();

    if (room && room !== "-") {
      drawMobilePill(
        room,
        centerX,
        cardY + 82,
        pal.surface2,
        pal.border,
        pal.muted,
        cardW - 16,
        7
      );
    }
  }

  // Draw timetable rows
  visibleSlots.forEach(([slotNum, label], rIdx) => {
    const y = tableY + headerH + rIdx * rowH;

    // Time column
    ctx.fillStyle = pal.surface2;
    ctx.fillRect(tableX, y, timeColW, rowH);

    ctx.fillStyle = pal.text;
    ctx.font = "600 12px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, tableX + timeColW / 2, y + rowH / 2);

    // Weekday columns
    DAYS.forEach((day, cIdx) => {
      const x = tableX + timeColW + cIdx * dayColW;
      const { slot } = getEffectiveSlot(selectedBatch, day, slotNum);

      if (slot) {
        drawMobileClass(slot, x, y);
      } else {
        ctx.fillStyle = pal.muted;
        ctx.font = "500 16px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("—", x + dayColW / 2, y + rowH / 2);
      }
    });
  });

  // Grid lines
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1;

  // Outer border
  ctx.strokeRect(tableX, tableY, tableW, tableH);

  // Vertical lines
  for (let i = 0; i <= DAYS.length; i++) {
    const x = tableX + timeColW + i * dayColW;

    ctx.beginPath();
    ctx.moveTo(x, tableY);
    ctx.lineTo(x, tableY + tableH);
    ctx.stroke();
  }

  // Horizontal lines
  for (let i = 0; i <= visibleSlots.length; i++) {
    const y = tableY + headerH + i * rowH;

    ctx.beginPath();
    ctx.moveTo(tableX, y);
    ctx.lineTo(tableX + tableW, y);
    ctx.stroke();
  }

  // PNG export — keeps your existing mobile share sheet
  triggerPngDownload(
    canvas,
    `thaparos-${selectedBatch.toLowerCase()}-weekly-timetable.png`
  );
}

function downloadTimetablePng() {
  if (!selectedBatch) return;
  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  const pal = getCanvasColors(theme);

  if (selectedView === "daily") {
    downloadDailyWeekPng(pal);
    return;
  }

  const visibleSlots = getVisibleWeeklySlots(selectedBatch);
  const timeColW = 140;
  const dayColW = 260;
  const headerH = 54;
  const topPad = 76;
  const rowH = 104;
  const pad = 24;

  const logicalW = pad * 2 + timeColW + dayColW * DAYS.length;
  const logicalH = pad + topPad + headerH + rowH * visibleSlots.length + pad;
  const { canvas, ctx } = createHiDpiCanvas(logicalW, logicalH, 2);

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, logicalW, logicalH);

  ctx.fillStyle = pal.text;
  ctx.font = "700 28px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(`ThaparOS — ${selectedBatch} Timetable`, pad, pad + 30);

  const tableX = pad;
  const tableY = pad + topPad;
  const tableW = timeColW + dayColW * DAYS.length;

  ctx.fillStyle = pal.surface;
  ctx.fillRect(tableX, tableY, tableW, headerH + rowH * visibleSlots.length);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(tableX, tableY, tableW, headerH + rowH * visibleSlots.length);

  ctx.fillStyle = pal.surface2;
  ctx.fillRect(tableX, tableY, tableW, headerH);

  ctx.fillStyle = pal.muted;
  ctx.font = "700 14px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TIME", tableX + timeColW / 2, tableY + headerH / 2);
  DAYS.forEach((d, i) => {
    ctx.fillText(d, tableX + timeColW + i * dayColW + dayColW / 2, tableY + headerH / 2);
  });

  visibleSlots.forEach(([slotNum, label], rIdx) => {
    const y = tableY + headerH + rIdx * rowH;

    ctx.strokeStyle = pal.border;
    ctx.beginPath();
    ctx.moveTo(tableX, y);
    ctx.lineTo(tableX + tableW, y);
    ctx.stroke();

    ctx.fillStyle = pal.text;
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(label, tableX + timeColW / 2, y + rowH / 2);

    DAYS.forEach((day, cIdx) => {
      const x = tableX + timeColW + cIdx * dayColW;
      ctx.strokeStyle = pal.border;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + rowH);
      ctx.stroke();

      const { slot } = getEffectiveSlot(selectedBatch, day, slotNum);
      if (!slot) {
        ctx.fillStyle = pal.muted;
        ctx.font = "500 16px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText("—", x + dayColW / 2, y + rowH / 2);
        return;
      }

      drawSlotCardRows(ctx, pal, slot, x + 6, y + 6, dayColW - 12, rowH - 12);
    });
  });

  triggerPngDownload(canvas, `thaparos-${selectedBatch.toLowerCase()}-weekly-timetable.png`);
}

async function fetchTimetableJson() {
  const candidates = [
    "./data/timetable_fixed.json",
    "./data/timetable.json",
    "data/timetable_fixed.json",
    "data/timetable.json",
    "/frontend/data/timetable.json",
    "/data/timetable.json"
  ];
  for (const url of candidates) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch {
      // try next path
    }
  }
  return null;
}

async function loadBatches() {
  loadError = false;
  const raw = await fetchTimetableJson();
  if (!raw) {
    loadError = true;
    batches = [];
    scheduleMap = {};
    courseCatalog = {};
    return;
  }
  const normalized = normalizeDataset(raw);
  batches = normalized.list;
  scheduleMap = normalized.map;
  courseCatalog = normalized.catalog;
}

async function initTimetable() {
  if (!searchInput || !batchMenu || !ttBody) return;

  populateSlotSelects();
  await loadBatches();

  const savedBatch = localStorage.getItem(TT_BATCH_KEY) || "";
  const initialBatch = batches.includes(savedBatch) ? savedBatch : "";
  renderGrid(initialBatch, true);

  const toggleMenu = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!batchMenu) return;
    const isOpen = !batchMenu.classList.contains("hidden") && batchMenu.style.display !== "none";
    if (isOpen) {
      closeMenu();
    } else {
      openMenu("");
    }
  };

  dropdownBtn?.addEventListener("click", toggleMenu);

  const showMenu = () => {
    if (Date.now() < resetGuardUntil) return;
    openMenu(searchInput.value);
  };
  searchInput.addEventListener("focus", showMenu);
  searchInput.addEventListener("input", showMenu);
  searchInput.addEventListener("search", () => {
    if (Date.now() < resetGuardUntil) return;

    if (searchInput.value === "") {
      openMenu("");
      return;
    }

    showMenu();
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const first = batchMenu.querySelector("[data-batch]");
      if (first) selectBatch(first.dataset.batch);
    }
  });

  batchMenu.addEventListener("touchstart", () => { touchMoved = false; }, { passive: true });
  batchMenu.addEventListener("touchmove", () => { touchMoved = true; }, { passive: true });

  const handleMenuSelection = (e) => {
    const retryBtn = e.target.closest("#ttRetryLoadBtn");
    if (retryBtn) {
      e.preventDefault();
      e.stopPropagation();
      loadBatches().then(() => openMenu(searchInput.value));
      return true;
    }
    const btn = e.target.closest("[data-batch]");
    if (!btn) return false;
    e.preventDefault();
    e.stopPropagation();
    selectBatch(btn.dataset.batch);
    return true;
  };

  batchMenu.addEventListener("touchend", (e) => {
    if (!touchMoved) handleMenuSelection(e);
  });
  batchMenu.addEventListener("click", handleMenuSelection);

  document.addEventListener("click", (e) => {
    if (Date.now() - menuJustOpenedAt < 250) return;
    if (
      !e.target.closest(".tt-picker") &&
      !e.target.closest("#batchMenu") &&
      !e.target.closest("#batchDropdownBtn")
    ) {
      closeMenu();
    }
  });

  window.addEventListener("scroll", () => {
    if (Date.now() - menuJustOpenedAt < 350) return;
    closeMenu();
  }, { passive: true });

  ttViewWeeklyBtn?.addEventListener("click", () => {
    selectedView = "weekly";
    localStorage.setItem(TT_VIEW_KEY, selectedView);
    renderGrid(selectedBatch, false);
  });

  ttViewDailyBtn?.addEventListener("click", () => {
    selectedView = "daily";
    localStorage.setItem(TT_VIEW_KEY, selectedView);
    renderGrid(selectedBatch, false);
  });

  ttDayPills?.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-tt-day]");
    if (!pill) return;
    const day = pill.dataset.ttDay || "ALL";
    selectedDay = DAYS.includes(day) ? day : "ALL";
    localStorage.setItem(TT_DAY_KEY, selectedDay);
    renderGrid(selectedBatch, false);
  });

  ttChooseElectivesBtn?.addEventListener("click", openElectivePickerModal);
  ttCloseElectivePickerBtn?.addEventListener("click", closeElectivePickerModal);
  ttElectivePickerModal?.addEventListener("click", (e) => {
    if (e.target === ttElectivePickerModal) closeElectivePickerModal();
  });

  ttElectivePickerList?.addEventListener("click", (e) => {
    const row = e.target.closest("[data-elective-toggle]");
    if (!row) return;
    const code = baseCodeFrom(row.dataset.electiveToggle);
    if (!code) return;
    if (pendingElectiveCodes.has(code)) {
      pendingElectiveCodes.delete(code);
    } else {
      if (electiveSelectionConflicts(selectedBatch, code, Array.from(pendingElectiveCodes))) return;
      pendingElectiveCodes.add(code);
    }
    renderElectivePickerList();
  });

  ttClearElectivesBtn?.addEventListener("click", () => {
    pendingElectiveCodes.clear();
    if (selectedBatch) {
      delete batchElectiveSelection[selectedBatch];
      saveBatchElectiveSelection();
      Object.keys(electiveChoices).forEach((k) => {
        if (k.startsWith(`${selectedBatch}|`)) delete electiveChoices[k];
      });
      saveElectiveChoices();
      renderGrid(selectedBatch, false);
    }
    closeElectivePickerModal();
  });

  ttSaveElectivesBtn?.addEventListener("click", () => {
    if (!selectedBatch) return;
    batchElectiveSelection[selectedBatch] = Array.from(pendingElectiveCodes);
    saveBatchElectiveSelection();
    closeElectivePickerModal();
    renderGrid(selectedBatch, false);
  });

  ttBody.addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-tt-del-day][data-tt-del-slot]");
    if (delBtn) {
      e.stopPropagation();
      setSlotOverride(selectedBatch, delBtn.dataset.ttDelDay, delBtn.dataset.ttDelSlot, null);
      return;
    }
    const target = e.target.closest("[data-tt-day][data-tt-slot]");
    if (!target) return;
    openEditModal(target.dataset.ttDay, target.dataset.ttSlot);
  });

  ttDailyWrap?.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-day]");
    if (addBtn) {
      e.stopPropagation();
      const day = addBtn.dataset.addDay;
      openEditModal(day, getFirstFreeSlot(selectedBatch, day));
      return;
    }
    const delBtn = e.target.closest("[data-tt-del-day][data-tt-del-slot]");
    if (delBtn) {
      e.stopPropagation();
      const endSlot = getSlotSpanEnd(selectedBatch, delBtn.dataset.ttDelDay, delBtn.dataset.ttDelSlot);
      setSlotRangeOverride(selectedBatch, delBtn.dataset.ttDelDay, delBtn.dataset.ttDelSlot, endSlot, null);
      return;
    }
    const card = e.target.closest("[data-tt-day][data-tt-slot]");
    if (!card) return;
    openEditModal(card.dataset.ttDay, card.dataset.ttSlot);
  });

  ttStartSlotSelect?.addEventListener("change", () => {
    if (!activeCell || !selectedBatch) return;
    const startNum = Number(ttStartSlotSelect.value || "1");
    if (ttEndSlotSelect && Number(ttEndSlotSelect.value) < startNum) {
      ttEndSlotSelect.value = String(startNum);
    }
    activeCell.slotNum = String(startNum);
    syncModalSlotMeta(activeCell.day, activeCell.slotNum);
  });

  ttEndSlotSelect?.addEventListener("change", () => {
    if (!activeCell || !selectedBatch) return;
    const startNum = Number(ttStartSlotSelect?.value || activeCell.slotNum || "1");
    const endNum = Number(ttEndSlotSelect.value || startNum);
    if (endNum < startNum && ttEndSlotSelect) ttEndSlotSelect.value = String(startNum);
    activeCell.endSlotNum = ttEndSlotSelect?.value || String(startNum);
    syncModalSlotMeta(activeCell.day, String(startNum));
  });

  ttCloseModalBtn?.addEventListener("click", closeEditModal);
  ttEditModal?.addEventListener("click", (e) => {
    if (e.target === ttEditModal) closeEditModal();
  });

  ttSaveSlotBtn?.addEventListener("click", () => {
    if (!activeCell || !selectedBatch) return;
    const startSlot = selectedView === "daily" && ttStartSlotSelect ? ttStartSlotSelect.value : activeCell.slotNum;
    const endSlot = selectedView === "daily" && ttEndSlotSelect ? ttEndSlotSelect.value : startSlot;
    setSlotRangeOverride(selectedBatch, activeCell.day, startSlot, endSlot, {
      type: ttTypeSelect?.value || "LECTURE",
      code: ttCodeInput?.value.trim() || "",
      name: ttNameInput?.value.trim() || ttCodeInput?.value.trim() || "Class",
      room: ttRoomInput?.value.trim() || "-"
    });
    closeEditModal();
  });

  ttClearSlotBtn?.addEventListener("click", () => {
    if (!activeCell || !selectedBatch) return;
    const startSlot = selectedView === "daily" && ttStartSlotSelect ? ttStartSlotSelect.value : activeCell.slotNum;
    const endSlot = selectedView === "daily" && ttEndSlotSelect ? ttEndSlotSelect.value : startSlot;
    setSlotRangeOverride(selectedBatch, activeCell.day, startSlot, endSlot, null);
    closeEditModal();
  });

  ttResetEditsBtn?.addEventListener("pointerdown", (e) => {
    if (document.activeElement === searchInput) e.preventDefault();
  });

  ttResetEditsBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    resetGuardUntil = Date.now() + 450;
    const rawBatch = selectedBatch || localStorage.getItem(TT_BATCH_KEY) || searchInput?.value?.trim() || "";
    const current = resolveBatchKey(rawBatch);
    if (!current) return;

    selectedBatch = current;
    localStorage.setItem(TT_BATCH_KEY, current);

    Object.keys(overrides || {}).forEach((k) => {
      if (k.toLowerCase() === current.toLowerCase()) delete overrides[k];
    });
    saveOverrides();

    Object.keys(electiveChoices || {}).forEach((k) => {
      if (k.startsWith(`${current}|`)) delete electiveChoices[k];
    });
    saveElectiveChoices();

    delete batchElectiveSelection[current];
    saveBatchElectiveSelection();

    closeMenu();
    searchInput?.blur();
    renderGrid(current, true);
  });

  ttDownloadBtn?.addEventListener("click", downloadTimetablePng);
}

initTimetable();