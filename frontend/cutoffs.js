(() => {
  const branchEl = document.getElementById("cutoffsBranchSelect");
  const semEl = document.getElementById("cutoffsSemSelect");
  const ALLOWED_CUTOFFS_BRANCHES = new Set(["COE", "COPC", "ENC", "ECE"]);
  const gpaBranchEl = document.getElementById("branchSelect");

  if (gpaBranchEl) {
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
  let cutsData = {};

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

  function getRows(branch, sem) {
    const custom = cutsData?.[branch]?.[sem];
    if (Array.isArray(custom) && custom.length) {
      return custom.map((r) => ({
        code: r.code ?? "",
        name: r.name ?? r.code ?? "Subject",
        credits: r.credits ?? 0,
        A: fmtCut(r.A),
        "A-": fmtCut(r["A-"]),
        B: fmtCut(r.B),
        "B-": fmtCut(r["B-"]),
        C: fmtCut(r.C)
      }));
    }

    const baseCourses = typeof COURSE_DATA !== "undefined" ? COURSE_DATA?.[branch]?.[sem] : null;
    if (!Array.isArray(baseCourses) || !baseCourses.length) return [];

    return baseCourses.map((c) => ({
      code: c.code ?? "",
      name: c.name ?? c.code ?? "Subject",
      credits: c.credits ?? 0,
      A: DEFAULT_CUT,
      "A-": DEFAULT_CUT,
      B: DEFAULT_CUT,
      "B-": DEFAULT_CUT,
      C: DEFAULT_CUT
    }));
  }

  function renderCutoffs() {
    const branch = branchEl.value;
    const sem = semEl.value;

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

    bodyEl.innerHTML = rows.map((r) => `
      <tr>
        <td>
          <div style="font-weight:600">${escapeHtml(r.name)} <span class="mono muted">(${escapeHtml(r.credits)})</span></div>
          <div class="mono muted" style="font-size:0.75rem">${escapeHtml(r.code)}</div>
        </td>
        <td class="mono">${escapeHtml(r.A)}</td>
        <td class="mono">${escapeHtml(r["A-"])}</td>
        <td class="mono">${escapeHtml(r.B)}</td>
        <td class="mono">${escapeHtml(r["B-"])}</td>
        <td class="mono">${escapeHtml(r.C)}</td>
      </tr>
    `).join("");
  }

  branchEl.addEventListener("change", renderCutoffs);
  semEl.addEventListener("change", renderCutoffs);

  renderCutoffs();

  fetch("./data/grade-cuts.json")
    .then((res) => (res.ok ? res.json() : {}))
    .then((data) => {
      cutsData = data && typeof data === "object" ? data : {};
      renderCutoffs();
    })
    .catch(() => {});
})();