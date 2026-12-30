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

let batches = [];
let scheduleMap = {};
let overrides = loadOverrides();
let selectedBatch = "";
let activeCell = null;
let loadError = false;
let touchMoved = false;
let menuJustOpenedAt = 0;
let resetGuardUntil = 0;

const searchInput = document.getElementById("batchSearchInput");
const dropdownBtn = document.getElementById("batchDropdownBtn");
const batchMenu = document.getElementById("batchMenu");
const ttBatchLabel = document.getElementById("ttBatchLabel");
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

function resolveBatchKey(batchName) {
  const target = String(batchName || "").trim();
  if (!target) return "";
  if (scheduleMap[target]) return target;
  const lower = target.toLowerCase();
  const match = batches.find((b) => String(b).toLowerCase() === lower);
  return match || target;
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
      ttBatchLabel.innerHTML = `Weekly timetable for <strong>${escapeTtHtml(selectedBatch.toUpperCase())}</strong>`;
      ttBatchLabel.classList.remove("hidden");
    } else {
      ttBatchLabel.textContent = "";
      ttBatchLabel.classList.add("hidden");
    }
  }
  if (!selectedBatch || (!scheduleMap[selectedBatch] && !overrides[selectedBatch])) {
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
      const fullName = String(slot.name || slot.code || "Class").trim();
      return `
        <td>
          <div class="tt-slot ${edited ? "is-edited" : ""}" data-tt-day="${day}" data-tt-slot="${slotNum}" title="${escapeTtHtml(fullName)}">
            <button class="tt-slot-del" type="button" data-tt-del-day="${day}" data-tt-del-slot="${slotNum}" aria-label="Remove slot">×</button>
            <span class="tt-badge ${badgeClass}">${escapeTtHtml(rawType)}</span>
            <div class="tt-name">${escapeTtHtml(fullName)}</div>
            <div class="tt-room">${escapeTtHtml(slot.room)}</div>
            <span class="tt-code mono">${escapeTtHtml(slot.code)}</span>
          </div>
        </td>
      `;
    }).join("");

    const timeHtml = timeLabel.replace(/\s+(AM|PM)$/i, "<br><span>$1</span>");
    return `<tr><td class="tt-time-col mono">${timeHtml}</td>${cells}</tr>`;
  }).join("");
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
  const theme = document.documentElement.getAttribute("data-theme");
  const isLight = theme === "light" || theme === "beige";
  const bg = theme === "beige" ? "#f6f1ea" : isLight ? "#f5f6fa" : "#050609";
  const surface = theme === "beige" ? "#fcf9f4" : isLight ? "#ffffff" : "#0d1117";
  const surface2 = theme === "beige" ? "#ede4d8" : isLight ? "#f1f3f7" : "#131923";
  const border = theme === "beige" ? "#d8cbb8" : isLight ? "#dde2eb" : "#202733";
  const text = theme === "beige" ? "#2a211b" : isLight ? "#172033" : "#e8edf5";
  const muted = theme === "beige" ? "#6f5e52" : isLight ? "#667085" : "#8993a2";
  const accent = theme === "beige" ? "#6b4226" : isLight ? "#315fea" : "#16cbe3";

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
      ctx.fillText(name.length > 34 ? `${name.slice(0, 33)}…` : name, cardX + 10, cardY + 38);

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

async function loadBatches() {
  loadError = false;
  const raw = await fetchTimetableJson();
  if (!raw) {
    loadError = true;
    batches = [];
    scheduleMap = {};
    return;
  }
  const normalized = normalizeDataset(raw);
  batches = normalized.list;
  scheduleMap = normalized.map;
}

async function initTimetable() {
  if (!searchInput || !batchMenu || !ttBody) return;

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
    if (searchInput.value === "" && selectedBatch) {
      searchInput.value = selectedBatch;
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

  batchMenu.addEventListener("touchstart", () => {
    touchMoved = false;
  }, { passive: true });

  batchMenu.addEventListener("touchmove", () => {
    touchMoved = true;
  }, { passive: true });

  batchMenu.addEventListener("touchend", (e) => {
    if (touchMoved) return;
    const retryBtn = e.target.closest("#ttRetryLoadBtn");
    if (retryBtn) {
      e.preventDefault();
      loadBatches().then(() => openMenu(searchInput.value));
      return;
    }
    const btn = e.target.closest("[data-batch]");
    if (!btn) return;
    e.preventDefault();
    selectBatch(btn.dataset.batch);
  });

  batchMenu.addEventListener("click", (e) => {
    const retryBtn = e.target.closest("#ttRetryLoadBtn");
    if (retryBtn) {
      e.stopPropagation();
      loadBatches().then(() => openMenu(searchInput.value));
      return;
    }
    const btn = e.target.closest("[data-batch]");
    if (!btn) return;
    e.stopPropagation();
    selectBatch(btn.dataset.batch);
  });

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

  ttResetEditsBtn?.addEventListener("pointerdown", (e) => {
    if (document.activeElement === searchInput) {
      e.preventDefault();
    }
  });

  ttResetEditsBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    resetGuardUntil = Date.now() + 450;

    const rawBatch =
      selectedBatch ||
      localStorage.getItem(TT_BATCH_KEY) ||
      searchInput?.value?.trim() ||
      "";
    const current = resolveBatchKey(rawBatch);
    if (!current) return;

    selectedBatch = current;
    localStorage.setItem(TT_BATCH_KEY, current);

    if (overrides && typeof overrides === "object") {
      Object.keys(overrides).forEach((k) => {
        if (k.toLowerCase() === current.toLowerCase()) {
          delete overrides[k];
        }
      });
      saveOverrides();
    }

    closeMenu();
    searchInput?.blur();
    renderGrid(current, true);
  });

  ttDownloadBtn?.addEventListener("click", downloadTimetablePng);
}

initTimetable();