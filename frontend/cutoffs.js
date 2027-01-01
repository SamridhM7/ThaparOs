(() => {
  const branchEl = document.getElementById("cutoffsBranchSelect");
  const semEl = document.getElementById("cutoffsSemSelect");
  const ALLOWED_CUTOFFS_BRANCHES = new Set(["COE", "COPC", "ENC", "ECE"]);
  const gpaBranchEl = document.getElementById("branchSelect");

  if (gpaBranchEl && branchEl) {
    const currentVal = branchEl.value;
    const options = Array.from(gpaBranchEl.options)
      .filter((opt) => opt.value === "" || ALLOWED_CUTOFFS_BRANCHES.has(opt.value))
      .map((opt) => {
        const clone = document.createElement("option");
        clone.value = opt.value;
        clone.textContent = opt.textContent;
        return clone;
      });
    branchEl.replaceChildren(...options);
    branchEl.value = ALLOWED_CUTOFFS_BRANCHES.has(currentVal) ? currentVal : "";
  }

  const cardEl = document.getElementById("cutoffsTableCard");
  const bodyEl = document.getElementById("cutoffsBody");
  if (!branchEl || !semEl || !bodyEl) return;

  const DEFAULT_CUT = "-";
  const STORAGE_KEY = "thaparos-elective-cutoffs-v1";

  let cutsData = {};
  let electiveCatalog = {};
  let electiveSelections = loadSavedSelections();
  const currentRowsByKey = new Map();

  // Shared popup picker modal (desktop + mobile)
  let activeModalKey = "";
  const modalEl = document.createElement("div");
  modalEl.id = "cutoffElectiveModal";
  modalEl.className = "modal hidden";
  modalEl.setAttribute("role", "dialog");
  modalEl.setAttribute("aria-modal", "true");
  modalEl.setAttribute("aria-labelledby", "cutoffElectiveModalTitle");
  modalEl.innerHTML = `
    <div class="modal-card cutoff-picker-modal-card">
      <div class="modal-header">
        <h2 id="cutoffElectiveModalTitle">Select Elective</h2>
        <button id="cutoffElectiveCloseBtn" class="btn btn-ghost btn-sm" type="button">Close</button>
      </div>
      <div class="field" style="margin-bottom: 0.75rem;">
        <input
          id="cutoffElectiveModalSearch"
          type="search"
          placeholder="Search elective..."
          autocomplete="off"
        />
      </div>
      <div id="cutoffElectiveModalList" class="cutoff-picker-list" role="radiogroup"></div>
    </div>
  `;
  document.body.appendChild(modalEl);

  const modalTitleEl = modalEl.querySelector("#cutoffElectiveModalTitle");
  const modalSearchEl = modalEl.querySelector("#cutoffElectiveModalSearch");
  const modalListEl = modalEl.querySelector("#cutoffElectiveModalList");
  const modalCloseBtn = modalEl.querySelector("#cutoffElectiveCloseBtn");

  function loadSavedSelections() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveSelections() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(electiveSelections));
    } catch { }
  }

  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtCut(val) {
    return val === null || val === undefined || val === "" ? DEFAULT_CUT : String(val);
  }

  function normalizeSubjectKey(name) {
    return String(name || "")
      .toLowerCase()
      .replace(/\b(and|of|the|for|in|i|ii|iii|iv|v|1|2|3|4)\b/g, " ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function findOverrideCuts(branch, semKey, course) {
    const semMap = cutsData?.cutOverrides?.[branch]?.[semKey];
    if (!semMap || typeof semMap !== "object") return null;

    const codeKey = String(course?.code || "").trim().toUpperCase();
    if (codeKey && semMap[codeKey]) return semMap[codeKey];

    const normCourse = normalizeSubjectKey(course?.name ?? course?.code);
    if (!normCourse) return null;

    for (const [key, val] of Object.entries(semMap)) {
      const normKey = normalizeSubjectKey(key);
      if (normKey === normCourse) return val;
    }

    for (const [key, val] of Object.entries(semMap)) {
      const normKey = normalizeSubjectKey(key);
      if (normKey && (normCourse.startsWith(normKey) || normKey.startsWith(normCourse))) {
        return val;
      }
    }

    return null;
  }

  function isElectiveRow(row) {
    const code = String(row.code || "").trim().toUpperCase();
    const name = String(row.name || "").trim().toLowerCase();
    return (
      Boolean(row.isElective) ||
      /^(PEC|OEC|GE|DE|PE)\d*$/i.test(code) ||
      name.includes("elective")
    );
  }

  function getElectiveKind(row) {
    const code = String(row.code || "").trim().toUpperCase();
    const name = String(row.name || "").trim().toLowerCase();
    if (
      code.startsWith("OEC") ||
      code.startsWith("GE") ||
      name.includes("generic") ||
      name.includes("open")
    ) {
      return "OEC";
    }
    return "PEC";
  }

  function getScopedElectives(branch, sem, row) {
    const kind = getElectiveKind(row);
    const semKey = String(sem);
    const fromCatalog = electiveCatalog?.[branch]?.[semKey];

    if (Array.isArray(fromCatalog)) return fromCatalog;
    if (fromCatalog && typeof fromCatalog === "object") {
      if (Array.isArray(fromCatalog[kind]) && fromCatalog[kind].length) {
        return fromCatalog[kind];
      }
      if (kind === "OEC" && Array.isArray(fromCatalog.GE)) return fromCatalog.GE;
      if (kind === "PEC" && Array.isArray(fromCatalog.DE)) return fromCatalog.DE;
    }

    const fromCuts = cutsData?.electives?.[branch]?.[semKey];
    if (Array.isArray(fromCuts)) return fromCuts;
    if (fromCuts && Array.isArray(fromCuts[kind])) return fromCuts[kind];

    return [];
  }

  function normalizeOption(opt, idx = 0) {
    const cuts = opt?.cuts && typeof opt.cuts === "object" ? opt.cuts : opt || {};
    const code = String(opt?.code ?? `opt-${idx}`).trim();
    const name = String(opt?.name ?? opt?.title ?? code).trim();
    return {
      code,
      name,
      credits: opt?.credits ?? "",
      cuts: {
        A: fmtCut(cuts.A),
        "A-": fmtCut(cuts["A-"]),
        B: fmtCut(cuts.B),
        "B-": fmtCut(cuts["B-"]),
        C: fmtCut(cuts.C),
      },
    };
  }

  function getRows(branch, sem) {
    const semKey = String(sem);
    const baseCourses =
      typeof COURSE_DATA !== "undefined" ? COURSE_DATA?.[branch]?.[semKey] : null;

    if (Array.isArray(baseCourses) && baseCourses.length) {
      return baseCourses.map((c, idx) => {
        const override = findOverrideCuts(branch, semKey, c);
        return {
          rowId: `${c.code || "row"}-${idx}`,
          code: c.code ?? "",
          name: c.name ?? c.code ?? "Subject",
          credits: c.credits ?? 0,
          isElective: Boolean(c.isElective),
          electiveOptions: Array.isArray(c.options) ? c.options : null,
          A: fmtCut(override?.A),
          "A-": fmtCut(override?.["A-"]),
          B: fmtCut(override?.B),
          "B-": fmtCut(override?.["B-"]),
          C: fmtCut(override?.C),
        };
      });
    }

    const custom = cutsData?.[branch]?.[semKey] ?? cutsData?.cuts?.[branch]?.[semKey];
    if (Array.isArray(custom) && custom.length) {
      return custom.map((r, idx) => ({
        rowId: `${r.code || "row"}-${idx}`,
        code: r.code ?? "",
        name: r.name ?? r.code ?? "Subject",
        credits: r.credits ?? 0,
        isElective: Boolean(r.isElective),
        electiveOptions: Array.isArray(r.options) ? r.options : null,
        A: fmtCut(r.A),
        "A-": fmtCut(r["A-"]),
        B: fmtCut(r.B),
        "B-": fmtCut(r["B-"]),
        C: fmtCut(r.C),
      }));
    }

    return [];
  }

  function renderElectiveCell(row, branch, sem, stateKey) {
    const kind = getElectiveKind(row);
    const rawPool = row.electiveOptions || getScopedElectives(branch, sem, row);
    const options = rawPool.map(normalizeOption);
    const selectedCode = electiveSelections[stateKey] || "";
    const selected = options.find((o) => o.code === selectedCode) || null;
    const credits =
      selected?.credits !== "" && selected?.credits !== undefined
        ? selected.credits
        : row.credits;

    return `
      <div
        class="cutoff-elective-wrap"
        data-state-key="${escapeHtml(stateKey)}"
        data-kind="${escapeHtml(kind)}"
      >
        <div class="cutoff-elective-top">
          <span style="font-weight:600">${escapeHtml(row.name)}</span>
          ${credits !== "" && credits !== undefined ? `<span class="mono muted">(${escapeHtml(credits)})</span>` : ""}
        </div>
        <div class="cutoff-combo">
          <input
            type="text"
            readonly
            class="cutoff-combo-input"
            value="${escapeHtml(selected ? selected.name : "")}"
            placeholder="Select elective..."
            aria-label="Select ${escapeHtml(row.name)}"
          />
          <button
            type="button"
            class="cutoff-combo-toggle"
            aria-label="Open elective picker"
          >▾</button>
        </div>
      </div>
    `;
  }

  function renderModalList(query = "") {
    if (!activeModalKey) return;
    const [branch, sem] = activeModalKey.split("|");
    const row = currentRowsByKey.get(activeModalKey);
    if (!row) return;

    const rawPool = row.electiveOptions || getScopedElectives(branch, sem, row);
    const options = rawPool.map(normalizeOption);
    const q = query.trim().toLowerCase();
    const selectedCode = electiveSelections[activeModalKey] || "";

    const filtered = q
      ? options.filter(
        (o) =>
          o.name.toLowerCase().includes(q) ||
          o.code.toLowerCase().includes(q),
      )
      : options;

    const clearRow = selectedCode
      ? `
        <button
          type="button"
          class="cutoff-picker-item cutoff-picker-clear"
          data-code=""
          role="radio"
          aria-checked="false"
        >
          <span class="muted">Clear selection</span>
          <span class="cutoff-radio" aria-hidden="true"></span>
        </button>
      `
      : "";

    if (!filtered.length) {
      modalListEl.innerHTML = `<div class="muted" style="padding: 0.75rem;">No electives match "${escapeHtml(query)}"</div>`;
      return;
    }

    modalListEl.innerHTML =
      clearRow +
      filtered
        .map((o) => {
          const checked = o.code === selectedCode;
          return `
            <button
              type="button"
              class="cutoff-picker-item ${checked ? "is-selected" : ""}"
              data-code="${escapeHtml(o.code)}"
              role="radio"
              aria-checked="${checked}"
            >
              <span>${escapeHtml(o.name)}</span>
              <span class="cutoff-radio ${checked ? "is-checked" : ""}" aria-hidden="true"></span>
            </button>
          `;
        })
        .join("");
  }

  function openElectiveModal(stateKey) {
    const row = currentRowsByKey.get(stateKey);
    if (!row) return;
    activeModalKey = stateKey;
    modalTitleEl.textContent = row.name || "Select Elective";
    modalSearchEl.value = "";
    renderModalList("");
    modalEl.classList.remove("hidden");
    const isMobile = window.matchMedia("(max-width: 920px)").matches;
    if (!isMobile) {
      requestAnimationFrame(() => modalSearchEl?.focus());
    }
  }

  function closeElectiveModal() {
    activeModalKey = "";
    modalEl.classList.add("hidden");
  }

  function applyElectiveSelection(stateKey, code) {
    if (!stateKey) return;
    if (code) {
      electiveSelections[stateKey] = code;
    } else {
      delete electiveSelections[stateKey];
    }
    saveSelections();
    renderCutoffs();
  }

  function renderCutoffs() {
    const branch = branchEl.value;
    const sem = semEl.value;
    currentRowsByKey.clear();

    if (!branch || !sem) {
      bodyEl.innerHTML = "";
      cardEl?.classList.add("hidden");
      return;
    }

    cardEl?.classList.remove("hidden");
    const rows = getRows(branch, sem);

    if (!rows.length) {
      bodyEl.innerHTML = "";
      return;
    }

    bodyEl.innerHTML = rows
      .map((r) => {
        const stateKey = `${branch}|${sem}|${r.rowId}`;
        currentRowsByKey.set(stateKey, r);

        if (isElectiveRow(r)) {
          const rawPool = r.electiveOptions || getScopedElectives(branch, sem, r);
          const options = rawPool.map(normalizeOption);
          const selected =
            options.find((o) => o.code === electiveSelections[stateKey]) || null;
          const cuts = selected?.cuts || {
            A: DEFAULT_CUT,
            "A-": DEFAULT_CUT,
            B: DEFAULT_CUT,
            "B-": DEFAULT_CUT,
            C: DEFAULT_CUT,
          };

          return `
            <tr data-row-key="${escapeHtml(stateKey)}">
              <td>${renderElectiveCell(r, branch, sem, stateKey)}</td>
              <td class="mono">${escapeHtml(cuts.A)}</td>
              <td class="mono">${escapeHtml(cuts["A-"])}</td>
              <td class="mono">${escapeHtml(cuts.B)}</td>
              <td class="mono">${escapeHtml(cuts["B-"])}</td>
              <td class="mono">${escapeHtml(cuts.C)}</td>
            </tr>
          `;
        }

        return `
          <tr>
            <td>
              <div style="font-weight:600">${escapeHtml(r.name)} <span class="mono muted">(${escapeHtml(r.credits)})</span></div>
            </td>
            <td class="mono">${escapeHtml(r.A)}</td>
            <td class="mono">${escapeHtml(r["A-"])}</td>
            <td class="mono">${escapeHtml(r.B)}</td>
            <td class="mono">${escapeHtml(r["B-"])}</td>
            <td class="mono">${escapeHtml(r.C)}</td>
          </tr>
        `;
      })
      .join("");
  }

  bodyEl.addEventListener("click", (e) => {
    const trigger = e.target.closest(".cutoff-combo-input, .cutoff-combo-toggle");
    if (!trigger) return;
    const wrap = trigger.closest(".cutoff-elective-wrap");
    if (!wrap) return;
    openElectiveModal(wrap.dataset.stateKey || "");
  });

  modalSearchEl?.addEventListener("input", () => {
    renderModalList(modalSearchEl.value);
  });

  modalListEl?.addEventListener("click", (e) => {
    const item = e.target.closest(".cutoff-picker-item");
    if (!item || !activeModalKey) return;
    const key = activeModalKey;
    closeElectiveModal();
    applyElectiveSelection(key, item.dataset.code || "");
  });

  modalCloseBtn?.addEventListener("click", closeElectiveModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeElectiveModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModalKey) closeElectiveModal();
  });

  branchEl.addEventListener("change", renderCutoffs);
  semEl.addEventListener("change", renderCutoffs);

  renderCutoffs();

  Promise.all([
    fetch("./data/grade-cuts.json")
      .then((res) => (res.ok ? res.json() : {}))
      .catch(() => ({})),
    fetch("./data/electives.json")
      .then((res) => (res.ok ? res.json() : {}))
      .catch(() => ({})),
  ]).then(([cutsJson, electivesJson]) => {
    cutsData = cutsJson && typeof cutsJson === "object" ? cutsJson : {};
    electiveCatalog =
      electivesJson && typeof electivesJson === "object" ? electivesJson : {};
    renderCutoffs();
  });
})();