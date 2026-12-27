const TT_BATCH_KEY = "thaparos-tt-batch-v1";
const TT_OVERRIDES_KEY = "thaparos-tt-overrides-v1";
const DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];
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
  [12, "05:10 PM", "17:10"]
];

const SHORT_COURSE_NAMES = {
  "Engineering Design Project": "EDP",
  "Engineering Design Project II": "EDP II",
  "Object Oriented Programming": "OOP",
  "Discrete Mathematical Structures": "Discrete Math",
  "Numerical Linear Algebra": "Num. Linear Algebra",
  "Differential Equations and Linear Algebra": "DE & Linear Algebra",
  "Introduction to Sustainable Green Computing": "Green Computing",
  "The Evolutionary Basis of Human Behaviour for Engineers": "Human Behaviour",
  "Evolutionary Basis of Human Behaviour": "Human Behaviour",
  "Programming for Problem Solving": "PPS",
  "Electrical & Electronics Engineering": "EEE",
  "Database Management Systems": "DBMS",
  "Design and Analysis of Algorithms": "DAA",
  "Operating Systems": "OS",
  "Data Structures": "DSA",
  "Computer Networks": "CN",
  "AI for Engineers": "AI",
  "Probability and Statistics": "Prob & Stats"
};

let batches = [];
let scheduleMap = {};
let overrides = loadOverrides();
let selectedBatch = "";
let activeCell = null;

const ttTitleEl = document.querySelector("#timetableView .tt-title");
const searchInput = document.getElementById("batchSearchInput");
const dropdownBtn = document.getElementById("batchDropdownBtn");
const batchMenu = document.getElementById("batchMenu");
const ttBody = document.getElementById("ttBody");
const ttResetEditsBtn = document.getElementById("ttResetEditsBtn");
const ttDownloadBtn = document.getElementById("ttDownloadBtn");

const ttEditModal = document.getElementById("ttEditModal");
const ttEditTitle = document.getElementById("ttEditTitle");
const ttEditMeta = document.getElementById("ttEditMeta");
const ttTypeSelect = document.getElementById("ttTypeSelect");
const ttCodeInput = document.getElementById("ttCodeInput");
const ttNameInput = document.getElementById("ttNameInput");
const ttRoomInput = document.getElementById("ttRoomInput");
const ttCloseModalBtn = document.getElementById("ttCloseModalBtn");
const ttClearSlotBtn = document.getElementById("ttClearSlotBtn");
const ttSaveSlotBtn = document.getElementById("ttSaveSlotBtn");

function loadOverrides() {
  try {
    const parsed = JSON.parse(localStorage.getItem(TT_OVERRIDES_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveOverrides() {
  localStorage.setItem(TT_OVERRIDES_KEY, JSON.stringify(overrides));
}

function escapeTtHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatShortCourseName(name, code = "") {
  const raw = String(name ?? "").trim();
  const upperCode = String(code ?? "").trim().toUpperCase();
  if (SHORT_COURSE_NAMES[raw]) return SHORT_COURSE_NAMES[raw];
  if (SHORT_COURSE_NAMES[upperCode]) return SHORT_COURSE_NAMES[upperCode];
  if (raw.length <= 22) return raw;
  const words = raw
    .split(/\s+/)
    .filter((w) => !["for", "and", "of", "the", "to"].includes(w.toLowerCase()));
  return words.slice(0, 3).join(" ");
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

function normalizeDataset(raw) {
  if (!raw || typeof raw !== "object") return { list: [], map: {} };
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
        const slotObj = {
          type: classType,
          name: item?.course_name || item?.course_code || "Class",
          room: item?.room || "-",
          code: item?.course_code || "",
          alternateWeek: Boolean(item?.alternate_week)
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
  return { list, map };
}

function getEffectiveSlot(batch, day, slotNum) {
  const batchOv = overrides?.[batch]?.[day];
  if (batchOv && Object.prototype.hasOwnProperty.call(batchOv, String(slotNum))) {
    const ov = batchOv[String(slotNum)];
    return ov ? { slot: ov, edited: true } : { slot: null, edited: true };
  }
  const base = scheduleMap[batch]?.[day]?.[String(slotNum)] ?? scheduleMap[batch]?.[day]?.[slotNum] ?? null;
  if (base && isJunkSlot(base)) return { slot: null, edited: false };
  return { slot: base, edited: false };
}

function renderBatchMenu(filter = "") {
  if (!batchMenu) return;
  const q = filter.trim().toLowerCase();
  const matches = batches.filter((b) => String(b).toLowerCase().includes(q));
  batchMenu.innerHTML = matches.length
    ? matches.map((b) => `
        <button class="tt-option mono ${b === selectedBatch ? "active" : ""}" type="button" data-batch="${escapeTtHtml(b)}">
          ${escapeTtHtml(b)}
        </button>
      `).join("")
    : `<div class="muted" style="padding:0.55rem 0.7rem">No matching batch</div>`;
}

function openMenu(filter = searchInput?.value || "") {
  if (!batchMenu) return;
  renderBatchMenu(filter);
  batchMenu.classList.remove("hidden");
  searchInput?.closest(".tt-picker")?.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  batchMenu?.classList.add("hidden");
  searchInput?.closest(".tt-picker")?.setAttribute("aria-expanded", "false");
}

function renderGrid(batch) {
  selectedBatch = batch || "";
  if (searchInput && document.activeElement !== searchInput) {
    searchInput.value = selectedBatch;
  }
  if (selectedBatch) {
    localStorage.setItem(TT_BATCH_KEY, selectedBatch);
  }
  if (ttTitleEl) {
    ttTitleEl.textContent = selectedBatch ? `${selectedBatch} timetable` : "Timetable";
  }
  if (!scheduleMap[selectedBatch] && !overrides[selectedBatch]) {
    if (ttBody) ttBody.innerHTML = "";
    return;
  }
  if (!ttBody) return;

  ttBody.innerHTML = SLOTS.map(([slotNum, timeLabel]) => {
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
      const shortName = formatShortCourseName(slot.name, slot.code);
      return `
        <td>
          <div class="tt-slot ${edited ? "is-edited" : ""}" data-tt-day="${day}" data-tt-slot="${slotNum}" title="${escapeTtHtml(slot.name)}">
            <button class="tt-slot-del" type="button" data-tt-del-day="${day}" data-tt-del-slot="${slotNum}" aria-label="Remove slot">×</button>
            <span class="tt-badge ${badgeClass}">${escapeTtHtml(rawType)}</span>
            <div class="tt-name">${escapeTtHtml(shortName)}</div>
            <div class="tt-meta-row">
              <span class="tt-code mono">${escapeTtHtml(slot.code)}</span>
              <span class="tt-room">${escapeTtHtml(slot.room)}</span>
            </div>
          </div>
        </td>
      `;
    }).join("");

    const timeHtml = timeLabel.replace(/\s+(AM|PM)$/i, "<br><span>$1</span>");
    return `<tr><td class="tt-time-col mono">${timeHtml}</td>${cells}</tr>`;
  }).join("");
}

function setSlotOverride(batch, day, slotNum, value) {
  overrides[batch] = overrides[batch] || {};
  overrides[batch][day] = overrides[batch][day] || {};
  overrides[batch][day][String(slotNum)] = value;
  saveOverrides();
  renderGrid(batch);
}

function openEditModal(day, slotNum) {
  if (!selectedBatch) return;
  if (!ttEditModal) {
    const code = prompt("Course code (e.g. UCS303):", "") ?? "";
    if (!code.trim()) return;
    const name = prompt("Course name:", code.trim()) ?? code.trim();
    const room = prompt("Room:", "-") ?? "-";
    setSlotOverride(selectedBatch, day, slotNum, {
      type: "LECTURE",
      code: code.trim(),
      name: name.trim(),
      room: room.trim() || "-"
    });
    return;
  }

  activeCell = { day, slotNum: String(slotNum) };
  const { slot } = getEffectiveSlot(selectedBatch, day, slotNum);
  const timeLabel = SLOTS.find(([n]) => String(n) === String(slotNum))?.[1] || "";

  ttEditTitle.textContent = slot ? "Edit Slot" : "Add Slot";
  ttEditMeta.textContent = `${selectedBatch} • ${day} • ${timeLabel}`;
  ttTypeSelect.value = ["LECTURE", "TUTORIAL", "PRACTICAL"].includes(String(slot?.type || "").toUpperCase())
    ? String(slot.type).toUpperCase()
    : "LECTURE";
  ttCodeInput.value = slot?.code || "";
  ttNameInput.value = slot?.name || "";
  ttRoomInput.value = slot?.room || "";
  ttEditModal.classList.remove("hidden");
}

function closeEditModal() {
  activeCell = null;
  ttEditModal?.classList.add("hidden");
}

function downloadTimetablePng() {
  if (!selectedBatch) return;
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const bg = isLight ? "#f5f6fa" : "#050609";
  const surface = isLight ? "#ffffff" : "#0d1117";
  const surface2 = isLight ? "#f1f3f7" : "#131923";
  const border = isLight ? "#dde2eb" : "#202733";
  const text = isLight ? "#172033" : "#e8edf5";
  const muted = isLight ? "#667085" : "#8993a2";
  const accent = isLight ? "#315fea" : "#16cbe3";

  const timeColW = 140;
  const dayColW = 250;
  const headerH = 54;
  const topPad = 76;
  const rowH = 88;
  const pad = 24;

  const canvas = document.createElement("canvas");
  canvas.width = pad * 2 + timeColW + dayColW * DAYS.length;
  canvas.height = pad + topPad + headerH + rowH * SLOTS.length + pad;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = text;
  ctx.font = "700 28px Inter, sans-serif";
  ctx.fillText(`ThaparOS — ${selectedBatch} Timetable`, pad, pad + 30);

  const tableX = pad;
  const tableY = pad + topPad;
  const tableW = timeColW + dayColW * DAYS.length;

  ctx.fillStyle = surface;
  ctx.fillRect(tableX, tableY, tableW, headerH + rowH * SLOTS.length);

  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(tableX, tableY, tableW, headerH + rowH * SLOTS.length);

  ctx.fillStyle = surface2;
  ctx.fillRect(tableX, tableY, tableW, headerH);

  ctx.fillStyle = muted;
  ctx.font = "700 14px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TIME", tableX + timeColW / 2, tableY + headerH / 2);
  DAYS.forEach((d, i) => {
    ctx.fillText(d, tableX + timeColW + i * dayColW + dayColW / 2, tableY + headerH / 2);
  });

  SLOTS.forEach(([slotNum, label], rIdx) => {
    const y = tableY + headerH + rIdx * rowH;

    ctx.strokeStyle = border;
    ctx.beginPath();
    ctx.moveTo(tableX, y);
    ctx.lineTo(tableX + tableW, y);
    ctx.stroke();

    ctx.fillStyle = text;
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(label, tableX + timeColW / 2, y + rowH / 2);

    DAYS.forEach((day, cIdx) => {
      const x = tableX + timeColW + cIdx * dayColW;
      ctx.strokeStyle = border;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + rowH);
      ctx.stroke();

      const { slot } = getEffectiveSlot(selectedBatch, day, slotNum);
      if (!slot) {
        ctx.fillStyle = muted;
        ctx.font = "500 16px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText("—", x + dayColW / 2, y + rowH / 2);
        return;
      }

      const cardX = x + 6;
      const cardY = y + 6;
      const cardW = dayColW - 12;
      const cardH = rowH - 12;
      ctx.fillStyle = surface2;
      ctx.fillRect(cardX, cardY, cardW, cardH);

      const t = String(slot.type || "LECTURE").toUpperCase();
      ctx.fillStyle = t === "PRACTICAL" ? "#f59e0b" : t === "TUTORIAL" ? "#c084fc" : accent;
      ctx.font = "700 11px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(t, cardX + 10, cardY + 16);

      ctx.fillStyle = text;
      ctx.font = "600 13px Inter, sans-serif";
      const name = String(slot.name || "");
      ctx.fillText(name.length > 30 ? `${name.slice(0, 29)}…` : name, cardX + 10, cardY + 38);

      ctx.fillStyle = muted;
      ctx.font = "600 12px 'JetBrains Mono', monospace";
      ctx.fillText(`${slot.code || ""}  ${slot.room || ""}`.trim(), cardX + 10, cardY + 60);
    });
  });

  const link = document.createElement("a");
  link.download = `thaparos-${selectedBatch.toLowerCase()}-timetable.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

async function fetchTimetableJson() {
  const candidates = [
    "./data/timetable-coe-3.json",
    "data/timetable-coe-3.json",
    "/frontend/data/timetable-coe-3.json",
    "/data/timetable-coe-3.json"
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

async function initTimetable() {
  if (!searchInput || !dropdownBtn || !batchMenu || !ttBody) return;

  const raw = await fetchTimetableJson();
  const normalized = normalizeDataset(raw);
  batches = normalized.list;
  scheduleMap = normalized.map;

  const saved = localStorage.getItem(TT_BATCH_KEY) || "";
  const initial = batches.includes(saved) ? saved : (batches.includes("2C42") ? "2C42" : batches[0] || "");
  renderGrid(initial);

  const showBatchList = () => openMenu(searchInput.value);
  searchInput.addEventListener("focus", showBatchList);
  searchInput.addEventListener("click", showBatchList);
  searchInput.addEventListener("input", showBatchList);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      return;
    }
    if (e.key === "Enter") {
      const first = batchMenu.querySelector("[data-batch]");
      if (first) {
        const chosen = first.dataset.batch;
        searchInput.value = chosen;
        renderGrid(chosen);
        closeMenu();
      }
    }
  });

  dropdownBtn.addEventListener("click", () => {
    batchMenu.classList.contains("hidden") ? openMenu("") : closeMenu();
  });

  batchMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-batch]");
    if (!btn) return;
    const chosen = btn.dataset.batch;
    searchInput.value = chosen;
    renderGrid(chosen);
    closeMenu();
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".tt-picker")) closeMenu();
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

  ttCloseModalBtn?.addEventListener("click", closeEditModal);
  ttEditModal?.addEventListener("click", (e) => {
    if (e.target === ttEditModal) closeEditModal();
  });

  ttSaveSlotBtn?.addEventListener("click", () => {
    if (!activeCell || !selectedBatch) return;
    const { day, slotNum } = activeCell;
    setSlotOverride(selectedBatch, day, slotNum, {
      type: ttTypeSelect.value,
      code: ttCodeInput.value.trim(),
      name: ttNameInput.value.trim() || ttCodeInput.value.trim() || "Class",
      room: ttRoomInput.value.trim() || "-"
    });
    closeEditModal();
  });

  ttClearSlotBtn?.addEventListener("click", () => {
    if (!activeCell || !selectedBatch) return;
    setSlotOverride(selectedBatch, activeCell.day, activeCell.slotNum, null);
    closeEditModal();
  });

  ttResetEditsBtn?.addEventListener("click", () => {
    if (!selectedBatch || !overrides[selectedBatch]) return;
    delete overrides[selectedBatch];
    saveOverrides();
    renderGrid(selectedBatch);
  });

  ttDownloadBtn?.addEventListener("click", downloadTimetablePng);
}

initTimetable();