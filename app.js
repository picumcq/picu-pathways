/* PICU Pathways — app logic (Phase 1 shell)
   All data stays on-device (localStorage for weight/age only). */
"use strict";

const $view = document.getElementById("view");
const C = window.PICUCalc;

/* ---------------- Settings: weight + age, set once, used everywhere ---------------- */
const Settings = {
  load() {
    try { return JSON.parse(localStorage.getItem("picuPathways.settings")) || {}; }
    catch (e) { return {}; }
  },
  save() {
    localStorage.setItem("picuPathways.settings", JSON.stringify({ weight: this.weight, age: this.age }));
  },
  weight: null,
  age: null
};
(function initSettings() {
  const s = Settings.load();
  Settings.weight = (s.weight != null && !isNaN(s.weight)) ? s.weight : null;
  Settings.age = (s.age != null && !isNaN(s.age)) ? s.age : null;
  const w = document.getElementById("weightInput");
  const a = document.getElementById("ageInput");
  if (Settings.weight != null) w.value = Settings.weight;
  if (Settings.age != null) a.value = Settings.age;
  w.addEventListener("input", () => { Settings.weight = parseFloat(w.value) || null; Settings.save(); });
  a.addEventListener("input", () => { Settings.age = parseFloat(a.value) || null; Settings.save(); });
  w.addEventListener("change", () => render());
  a.addEventListener("change", () => render());
})();

document.getElementById("draftBanner").textContent = DRAFT_BANNER;
document.getElementById("disclaimerBar").textContent = DISCLAIMER;

/* ---------------- Phase 2 content merge (content/*.js loaded before app.js) ---------------- */
PATHWAYS.forEach(p => { if (PATHWAY_CONTENT[p.id]) p.sections = PATHWAY_CONTENT[p.id]; });
DRUGS.forEach(d => { if (DRUG_CONTENT[d.id]) Object.assign(d, DRUG_CONTENT[d.id]); });

/* ---------------- Helpers ---------------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmt(n, dp) {
  if (n == null || isNaN(n)) return "—";
  return Number(n).toFixed(dp == null ? 0 : dp);
}
function weightNote() {
  return Settings.weight != null
    ? "Using weight: <b>" + esc(Settings.weight) + " kg</b> (change it in the header at any time)."
    : "No weight set — enter the child's weight in the header to calculate.";
}
function formulaBox(formula, source) {
  let h = "";
  if (formula) h += '<div class="formula-box"><span class="f-label">Formula</span>' + esc(formula) + "</div>";
  if (source) h += '<p class="source-line"><b>Source:</b> ' + esc(source) + "</p>";
  return h;
}
function pendingLine(v) {
  return v == null ? '<span class="pending">' + esc(DRUG_PENDING) + "</span>" : esc(v);
}
function systemOf(id) { return SYSTEMS.find(s => s.id === id) || { name: id, icon: "" }; }

/* Pathway section text → HTML. Lines: "• " = bullet, "1. " = numbered step,
   anything else = paragraph. **text** = bold. Input is escaped first. */
function fmtSection(text) {
  if (!text) return '<div class="placeholder">' + esc(PLACEHOLDER_TEXT) + "</div>";
  const bold = s => esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  const lines = String(text).split("\n").map(s => s.trim()).filter(Boolean);
  let h = "", inList = false;
  lines.forEach(ln => {
    if (ln.startsWith("• ")) {
      if (!inList) { h += "<ul>"; inList = true; }
      h += "<li>" + bold(ln.slice(2)) + "</li>";
    } else {
      if (inList) { h += "</ul>"; inList = false; }
      const m = ln.match(/^(\d+)\.\s+(.*)$/);
      if (m) h += '<p class="step"><b>' + m[1] + ".</b> " + bold(m[2]) + "</p>";
      else h += "<p>" + bold(ln) + "</p>";
    }
  });
  if (inList) h += "</ul>";
  return '<div class="sect-body">' + h + "</div>";
}

/* ---------------- Router ---------------- */
let cbInterval = null;
function stopCodeBlueTimer() { if (cbInterval) { clearInterval(cbInterval); cbInterval = null; } }

window.addEventListener("hashchange", render);

function render() {
  stopCodeBlueTimer();
  const hash = (location.hash || "#/").replace(/^#/, "");
  const parts = hash.split("/").filter(Boolean);
  const nav = document.querySelectorAll(".tabbar a");
  nav.forEach(a => a.classList.remove("active"));

  let html = "";
  if (parts.length === 0) { setActive("home"); html = viewHome(); }
  else if (parts[0] === "pathways") { setActive("pathways"); html = viewPathways(); }
  else if (parts[0] === "pathway") { setActive("pathways"); html = viewPathway(parts[1]); }
  else if (parts[0] === "drugs") { setActive("drugs"); html = viewDrugs(); }
  else if (parts[0] === "drug") { setActive("drugs"); html = viewDrug(parts[1]); }
  else if (parts[0] === "calculators") { setActive("calculators"); html = viewCalculators(); }
  else if (parts[0] === "calc") { setActive("calculators"); html = viewCalc(parts[1]); }
  else if (parts[0] === "scores") { setActive("scores"); html = viewScores(); }
  else if (parts[0] === "score") { setActive("scores"); html = viewScore(parts[1]); }
  else if (parts[0] === "codeblue") { setActive("codeblue"); html = viewCodeBlue(); }
  else { setActive("home"); html = viewHome(); }

  $view.innerHTML = html;
  bindView(parts);
  window.scrollTo(0, 0);
}
function setActive(name) {
  document.querySelectorAll(".tabbar a").forEach(a => {
    if (a.dataset.nav === name) a.classList.add("active");
  });
}

/* ---------------- Home ---------------- */
function viewHome() {
  const groups = SYSTEMS.map(s => {
    const n = PATHWAYS.filter(p => p.system === s.id).length;
    return '<a class="card" href="#/pathways"><div class="card-ico">' + s.icon + '</div>' +
      '<div class="card-title">' + esc(s.name) + '</div><div class="card-sub">' + n + ' pathways</div></a>';
  }).join("");
  return `
  <h1>Find it fast</h1>
  <p class="lede">${esc(DISCLAIMER)}</p>
  <div class="search-box">🔎<input id="homeSearch" type="search" placeholder="Search pathways, drugs, calculators, scores…" autocomplete="off"></div>
  <div class="search-results" id="homeResults"></div>
  <h2>Pathways by system</h2>
  <div class="grid">${groups}</div>
  <h2>Quick access</h2>
  <div class="list">
    <a class="row-card" href="#/codeblue"><span>🆘</span><span class="grow"><span class="row-title">Code Blue</span><div class="row-sub">Resuscitation timer, cycle & epinephrine alerts, event log</div></span><span class="chev">›</span></a>
    <a class="row-card" href="#/calculators"><span>🧮</span><span class="grow"><span class="row-title">Calculators</span><div class="row-sub">GCS · fluids · ABG · shock energy · ETT · calcium</div></span><span class="chev">›</span></a>
    <a class="row-card" href="#/scores"><span>📊</span><span class="grow"><span class="row-title">Scores & Criteria</span><div class="row-sub">Phoenix · pSOFA · PELOD-2 · PIM3 · PEWS · criteria checklists</div></span><span class="chev">›</span></a>
    <a class="row-card" href="#/drugs"><span>💊</span><span class="grow"><span class="row-title">Drug Library</span><div class="row-sub">Weight-based doses, calculated live</div></span><span class="chev">›</span></a>
  </div>`;
}

function searchAll(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) return "";
  const rows = [];
  PATHWAYS.filter(p => p.title.toLowerCase().includes(q)).slice(0, 8).forEach(p =>
    rows.push(row("#/pathway/" + p.id, "Pathway", p.title, systemOf(p.system).name)));
  DRUGS.filter(d => d.name.toLowerCase().includes(q)).slice(0, 6).forEach(d =>
    rows.push(row("#/drug/" + d.id, "Drug", d.name, d.category)));
  CALCULATORS.filter(c => c.name.toLowerCase().includes(q)).slice(0, 5).forEach(c =>
    rows.push(row("#/calc/" + c.id, "Calculator", c.name, c.blurb)));
  SCORES.filter(s => s.name.toLowerCase().includes(q)).slice(0, 6).forEach(s =>
    rows.push(row("#/score/" + s.id, s.kind === "score" ? "Score" : "Criteria", s.name, "")));
  if (!rows.length) return '<p class="lede" style="margin-top:10px">No matches. Content is added in phases — check the full lists below.</p>';
  return '<div class="list" style="margin-top:10px">' + rows.join("") + "</div>";
}
function row(href, tag, title, sub) {
  return '<a class="row-card" href="' + href + '"><span class="grow"><span class="search-tag">' + esc(tag) + '</span>' +
    '<div class="row-title">' + esc(title) + '</div>' + (sub ? '<div class="row-sub">' + esc(sub) + "</div>" : "") +
    '</span><span class="chev">›</span></a>';
}

/* ---------------- Pathways ---------------- */
function viewPathways() {
  let h = "<h1>Pathways</h1><p class='lede'>Fixed structure for every pathway: Presentation → Differentials → Investigations → Immediate Treatment → Escalation → ⚠ Pitfalls → Sources. <span class='star'>★</span> = first-release group. Section content is drafted from source texts and published after clinical review.</p>";
  SYSTEMS.forEach(s => {
    const items = PATHWAYS.filter(p => p.system === s.id);
    if (!items.length) return;
    h += '<div class="system-head">' + s.icon + " " + esc(s.name) + ' <span class="count">' + items.length + "</span></div>";
    h += '<div class="list">' + items.map(p =>
      '<a class="row-card" href="#/pathway/' + p.id + '"><span class="grow"><span class="row-title">' +
      (p.star ? '<span class="star">★</span> ' : "") + esc(p.title) + '</span></span><span class="badge blue">Draft</span><span class="chev">›</span></a>'
    ).join("") + "</div>";
  });
  return h;
}

function viewPathway(id) {
  const p = PATHWAYS.find(x => x.id === id);
  if (!p) return "<h1>Not found</h1><p class='lede'>This pathway does not exist yet.</p>";
  const s = systemOf(p.system);
  let h = '<a class="back-link" href="#/pathways">‹ All pathways</a>';
  h += "<h1>" + (p.star ? '<span class="star">★</span> ' : "") + esc(p.title) + "</h1>";
  h += '<p class="lede">' + s.icon + " " + esc(s.name) + ' · <span class="badge">Draft — pending clinical review</span></p>';
  PATHWAY_SECTIONS.forEach(sec => {
    const body = (p.sections && p.sections[sec.key]) ? fmtSection(p.sections[sec.key])
      : '<div class="placeholder">' + esc(PLACEHOLDER_TEXT) + "</div>";
    h += '<section class="section-block' + (sec.key === "pitfalls" ? " pitfalls" : "") + '"><h3>' + esc(sec.title) + "</h3>" +
      body + "</section>";
  });
  return h;
}

/* ---------------- Drugs ---------------- */
function viewDrugs() {
  let h = "<h1>Drug Library</h1><p class='lede'>Searchable cards with standard weight-based dosing — calculated live from the header weight. Draft — verify against your local formulary before prescribing. " + weightNote() + "</p>";
  h += '<div class="search-box">🔎<input id="drugSearch" type="search" placeholder="Search drugs…" autocomplete="off"></div>';
  h += '<div id="drugList" style="margin-top:12px">' + drugRows("") + "</div>";
  return h;
}
function drugRows(q) {
  const items = DRUGS.filter(d => d.name.toLowerCase().includes(q.trim().toLowerCase()) || d.category.toLowerCase().includes(q.trim().toLowerCase()));
  if (!items.length) return '<p class="lede">No drugs match.</p>';
  return '<div class="list">' + items.map(d =>
    '<a class="row-card" href="#/drug/' + d.id + '"><span class="grow"><span class="row-title">' + esc(d.name) + '</span>' +
    '<div class="row-sub">' + esc(d.category) + " · per-kg: " + esc(d.doseUnit) + "</div></span>" +
    (d.highAlert ? '<span class="badge red">High-alert</span>' : "") + '<span class="chev">›</span></a>'
  ).join("") + "</div>";
}
function viewDrug(id) {
  const d = DRUGS.find(x => x.id === id);
  if (!d) return "<h1>Not found</h1>";
  let doseHtml;
  if (d.dosePerKg != null && Settings.weight != null) {
    doseHtml = '<div class="dose-live">Dose for <b>' + esc(Settings.weight) + ' kg</b>: <span class="big">' +
      fmt(d.dosePerKg * Settings.weight, 2) + " " + esc(d.doseUnit.replace(/\/kg/, "")) + '</span><br><span class="pending">' +
      fmt(d.dosePerKg, 3) + " " + esc(d.doseUnit) + " × " + esc(Settings.weight) + " kg</span></div>";
  } else if (d.dosePerKg != null) {
    doseHtml = '<div class="dose-live"><span class="pending">Set a weight in the header to calculate the dose.</span></div>';
  } else {
    doseHtml = '<div class="dose-live"><span class="pending">' + esc(DRUG_PENDING) + " — the calculated dose will appear here automatically once the verified per-kg dose is entered.</span></div>";
  }
  return '<a class="back-link" href="#/drugs">‹ All drugs</a>' +
    "<h1>" + esc(d.name) + "</h1>" +
    '<p class="lede">' + esc(d.category) + (d.highAlert ? ' · <span class="badge red">⚠ High-alert medication — independent double-check</span>' : "") + "</p>" +
    doseHtml +
    '<section class="section-block"><h3>Monograph</h3><dl class="kv">' +
    "<dt>Dose (per kg)</dt><dd>" + (d.dosePerKg != null ? fmt(d.dosePerKg, 3) + " " + esc(d.doseUnit) : pendingLine(null)) + "</dd>" +
    "<dt>Infusion range</dt><dd>" + pendingLine(d.infusion) + "</dd>" +
    "<dt>Preparation</dt><dd>" + pendingLine(d.preparation) + "</dd>" +
    "<dt>Renal adjustment</dt><dd>" + pendingLine(d.renal) + "</dd>" +
    "<dt>Contraindications</dt><dd>" + pendingLine(d.contraindications) + "</dd>" +
    "<dt>Side effects</dt><dd>" + pendingLine(d.sideEffects) + "</dd>" +
    "</dl></section>" +
    '<p class="source-line"><b>Note:</b> Always verify against your local formulary before prescribing.</p>';
}

/* ---------------- Calculators ---------------- */
const CALC_META = {
  pgcs:    { formula: "Total = Eye (1–4) + Verbal (1–5) + Motor (1–6). Range 3–15.",
             source: "Teasdale & Jennett, Lancet 1974; pediatric verbal scale (James & Trauner modification)." },
  fluids:  { formula: "Per 24 h: 100 mL/kg for the first 10 kg + 50 mL/kg for the next 10 kg + 20 mL/kg for each kg above 20 kg. Hourly ≈ the 4-2-1 rule.",
             source: "Holliday & Segar, Pediatrics 1957." },
  abg:     { formula: "AG = Na⁺ − (Cl⁻ + HCO₃⁻); albumin-corrected AG = AG + 0.25 × (40 − albumin in g/L). Winter's formula: expected PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2 mmHg.",
             source: "Standard acid–base analysis (Henderson–Hasselbalch; Winter's formula)." },
  energy:  { formula: "Defibrillation: 2 J/kg → 4 J/kg → subsequent up to 10 J/kg (not exceeding the adult dose). Synchronised cardioversion: 0.5–1 J/kg → 2 J/kg.",
             source: "AHA Pediatric Advanced Life Support (PALS) Guidelines, Circulation 2020." },
  ett:     { formula: "Uncuffed ID (mm) = 4 + age/4 · Cuffed ID (mm) = 3.5 + age/4 · Oral depth (cm) ≈ 12 + age/2 (≈ 3 × ID). Neonates sized by weight.",
             source: "Cole (1957); Khine et al., Anesthesiology 1997; AHA PALS." },
  calcium: { formula: "Corrected Ca (mmol/L) = measured + 0.02 × (40 − albumin g/L). In mg/dL: corrected = measured + 0.8 × (4.0 − albumin g/dL).",
             source: "Payne et al., BMJ 1973." }
};

function viewCalculators() {
  return "<h1>Calculators</h1><p class='lede'>Every calculator shows its formula and source. " + weightNote() + "</p>" +
    '<div class="list">' + CALCULATORS.map(c =>
      '<a class="row-card" href="#/calc/' + c.id + '"><span class="grow"><span class="row-title">' + esc(c.name) +
      '</span><div class="row-sub">' + esc(c.blurb) + '</div></span><span class="chev">›</span></a>').join("") + "</div>";
}

function viewCalc(id) {
  const meta = CALC_META[id];
  const calc = CALCULATORS.find(c => c.id === id);
  if (!calc || !meta) return "<h1>Not found</h1>";
  let body = "";
  if (id === "pgcs") body = calcGCS();
  else if (id === "fluids") body = calcFluids();
  else if (id === "abg") body = calcABG();
  else if (id === "energy") body = calcEnergy();
  else if (id === "ett") body = calcETT();
  else if (id === "calcium") body = calcCalcium();
  return '<a class="back-link" href="#/calculators">‹ All calculators</a><h1>' + esc(calc.name) + "</h1>" +
    body + formulaBox(meta.formula, meta.source);
}

function numField(id, label, val, step, hint) {
  return '<div class="field"><label for="' + id + '">' + esc(label) + '</label>' +
    '<input id="' + id + '" type="number" inputmode="decimal" step="' + (step || "any") + '" value="' + (val == null ? "" : esc(val)) + '">' +
    (hint ? '<div class="hint">' + esc(hint) + "</div>" : "") + "</div>";
}
function selField(id, label, options, val) {
  return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><select id="' + id + '">' +
    options.map(o => '<option value="' + o[0] + '"' + (String(o[0]) === String(val) ? " selected" : "") + ">" + esc(o[1]) + "</option>").join("") +
    "</select></div>";
}
function resultBox(inner) { return '<div class="result-box">' + inner + "</div>"; }

/* --- Pediatric GCS --- */
function calcGCS() {
  return '<div class="calc-form">' +
    selField("gcsEye", "Eye opening", [[4, "4 — Spontaneous"], [3, "3 — To voice"], [2, "2 — To pain"], [1, "1 — None"]], 4) +
    selField("gcsVerbal", "Verbal (pediatric)", [[5, "5 — Smiles / coos / oriented"], [4, "4 — Cries, consolable"], [3, "3 — Persistently irritable / inconsolable"], [2, "2 — Grunts / moans"], [1, "1 — None"]], 5) +
    selField("gcsMotor", "Motor", [[6, "6 — Normal spontaneous movements / obeys"], [5, "5 — Withdraws to touch / localises"], [4, "4 — Withdraws to pain"], [3, "3 — Flexion (decorticate)"], [2, "2 — Extension (decerebrate)"], [1, "1 — None"]], 6) +
    '<div id="gcsOut"></div></div>';
}
function runGCS() {
  const e = +document.getElementById("gcsEye").value, v = +document.getElementById("gcsVerbal").value, m = +document.getElementById("gcsMotor").value;
  const t = C.gcsTotal(e, v, m);
  document.getElementById("gcsOut").innerHTML = resultBox(
    '<div class="r-label">Total GCS</div><div class="r-value">' + t + " / 15</div>" +
    '<div class="r-line">E' + e + " V" + v + " M" + m + " · " + esc(C.gcsBand(t)) + "</div>");
}

/* --- Fluids --- */
function calcFluids() {
  return '<div class="calc-form">' + numField("flW", "Weight (kg)", Settings.weight, "0.1") +
    '<div id="flOut"></div></div>';
}
function runFluids() {
  const w = parseFloat(document.getElementById("flW").value);
  const out = document.getElementById("flOut");
  if (isNaN(w) || w <= 0) { out.innerHTML = ""; return; }
  const hs = C.hollidaySegar(w);
  out.innerHTML = resultBox(
    '<div class="r-label">Maintenance fluids</div><div class="r-value">' + hs.mlDay + " mL/day</div>" +
    '<div class="r-line">= ' + fmt(hs.mlHr, 1) + ' mL/h · 4-2-1 cross-check: ' + fmt(C.fourTwoOne(w), 1) + " mL/h</div>" +
    '<div class="r-line">Maintenance only — does not include deficit or ongoing losses.</div>');
}

/* --- ABG --- */
function calcABG() {
  return '<div class="calc-form">' +
    numField("abgPh", "pH", null, "0.01") + numField("abgPco2", "PaCO₂ (mmHg)", null, "1") +
    numField("abgHco3", "HCO₃⁻ (mmol/L)", null, "0.1") + numField("abgNa", "Na⁺ (mmol/L) — for anion gap", null, "1") +
    numField("abgCl", "Cl⁻ (mmol/L) — for anion gap", null, "1") + numField("abgAlb", "Albumin (g/L) — optional, corrects AG", null, "1") +
    '<div id="abgOut"></div></div>';
}
function runABG() {
  const g = id => { const v = parseFloat(document.getElementById(id).value); return isNaN(v) ? null : v; };
  const r = C.interpretABG({ ph: g("abgPh"), pco2: g("abgPco2"), hco3: g("abgHco3"), na: g("abgNa"), cl: g("abgCl"), albumin: g("abgAlb") });
  const out = document.getElementById("abgOut");
  if (g("abgPh") == null) { out.innerHTML = ""; return; }
  let h = '<div class="r-label">Interpretation</div><div class="r-line"><b>' + esc(r.primary) + "</b></div>";
  if (r.compensation) h += '<div class="r-line">' + esc(r.compensation) + "</div>";
  r.steps.forEach(s => { h += '<div class="r-line">' + esc(s) + "</div>"; });
  out.innerHTML = resultBox(h);
}

/* --- Shock energy --- */
function calcEnergy() {
  return '<div class="calc-form">' + numField("enW", "Weight (kg)", Settings.weight, "0.1") + '<div id="enOut"></div></div>';
}
function runEnergy() {
  const w = parseFloat(document.getElementById("enW").value);
  const out = document.getElementById("enOut");
  if (isNaN(w) || w <= 0) { out.innerHTML = ""; return; }
  const e = C.shockEnergy(w);
  out.innerHTML = resultBox(
    '<div class="r-label">Defibrillation (VF / pulseless VT)</div>' +
    '<div class="r-line">1st shock (2 J/kg): <b>' + e.defibFirst + ' J</b> · 2nd shock (4 J/kg): <b>' + e.defibSecond + " J</b></div>" +
    '<div class="r-line">Subsequent: ≥4 J/kg, up to 10 J/kg — never above the adult dose.</div>' +
    '<div class="r-label" style="margin-top:8px">Synchronised cardioversion (SVT / VT with a pulse)</div>' +
    '<div class="r-line"><b>' + fmt(e.cardioLow, 1) + "–" + fmt(e.cardioHigh, 1) + " J</b> (0.5–1 J/kg) → if ineffective <b>" + e.cardioSecond + " J</b> (2 J/kg)</div>");
}

/* --- ETT --- */
function calcETT() {
  return '<div class="calc-form">' +
    numField("ettAge", "Age (years)", Settings.age, "0.1", "Age formula applies from 1 year up.") +
    numField("ettW", "Weight (kg) — neonatal / infant bands", Settings.weight, "0.1") +
    '<div id="ettOut"></div></div>';
}
function runETT() {
  const age = parseFloat(document.getElementById("ettAge").value);
  const w = parseFloat(document.getElementById("ettW").value);
  const out = document.getElementById("ettOut");
  let lines = "";
  if (!isNaN(age) && age >= 1) {
    const r = C.ettByAge(age);
    lines += '<div class="r-line">Age ' + age + ' y → Cuffed ID <b>' + fmt(r.cuffed, 1) + ' mm</b> · Uncuffed ID <b>' + fmt(r.uncuffed, 1) + ' mm</b> · Oral depth ≈ <b>' + fmt(r.depthCm, 1) + " cm</b> at the lips</div>";
  }
  if (!isNaN(w) && w > 0) {
    const r2 = C.ettByWeight(w);
    if (r2) lines += '<div class="r-line">Weight ' + w + ' kg (infant band) → Uncuffed ID <b>' + r2.id + ' mm</b> · Depth ≈ <b>' + r2.depthCm + " cm</b></div>";
  }
  out.innerHTML = lines ? resultBox('<div class="r-label">ETT size & depth</div>' + lines +
    '<div class="r-line">Always confirm position clinically and with capnography + CXR.</div>') : "";
}

/* --- Corrected calcium --- */
function calcCalcium() {
  return '<div class="calc-form">' +
    selField("caUnit", "Units", [["mmol", "mmol/L (albumin in g/L)"], ["mgdl", "mg/dL (albumin in g/dL)"]], "mmol") +
    numField("caVal", "Measured total calcium", null, "0.01") +
    numField("caAlb", "Albumin", null, "0.1") +
    '<div id="caOut"></div></div>';
}
function runCalcium() {
  const unit = document.getElementById("caUnit").value === "mgdl" ? "mgdl" : "mmol";
  const v = parseFloat(document.getElementById("caVal").value);
  const alb = parseFloat(document.getElementById("caAlb").value);
  const out = document.getElementById("caOut");
  if (isNaN(v) || isNaN(alb)) { out.innerHTML = ""; return; }
  const corr = C.correctedCalcium(v, alb, unit);
  out.innerHTML = resultBox('<div class="r-label">Corrected calcium</div><div class="r-value">' + fmt(corr, 2) + (unit === "mgdl" ? " mg/dL" : " mmol/L") + "</div>" +
    '<div class="r-line">Ionised calcium is preferred in critical illness — albumin correction is an estimate.</div>');
}

/* ---------------- Scores & criteria ---------------- */
function viewScores() {
  const scores = SCORES.filter(s => s.kind === "score");
  const crit = SCORES.filter(s => s.kind === "criteria");
  const mk = arr => '<div class="list">' + arr.map(s =>
    '<a class="row-card" href="#/score/' + s.id + '"><span class="grow"><span class="row-title">' + esc(s.name) +
    '</span><div class="row-sub">' + esc(s.source) + '</div></span>' +
    (SCORE_DEFS[s.id] ? '<span class="badge">Interactive</span>' : '<span class="badge blue">Shell</span>') +
    '<span class="chev">›</span></a>').join("") + "</div>";
  return "<h1>Scores & Criteria</h1><p class='lede'>Severity scores and diagnostic-criteria checklists — select the findings and the result updates live. Every score shows its formula and source.</p>" +
    "<h2>Severity & assessment scores</h2>" + mk(scores) +
    "<h2>Diagnostic criteria checklists</h2>" + mk(crit);
}
function viewScore(id) {
  const s = SCORES.find(x => x.id === id);
  if (!s) return "<h1>Not found</h1>";
  const def = SCORE_DEFS[id];
  let h = '<a class="back-link" href="#/scores">‹ All scores & criteria</a><h1>' + esc(s.name) + "</h1>" +
    '<p class="lede"><span class="badge blue">' + (s.kind === "score" ? "Score" : "Diagnostic criteria") + '</span> · ' +
    (def ? '<span class="badge">Interactive</span>' : '<span class="badge">Shell — content in Phase 2</span>') +
    ' · <span class="badge">Draft — pending clinical review</span></p>';
  if (!def) {
    return h + formulaBox(s.formula || "Scoring items / checklist to be added in Phase 2. This shell reserves the standard layout: items → total → interpretation bands.", s.source) +
      '<section class="section-block"><h3>Scoring</h3><div class="placeholder">' + esc(PLACEHOLDER_TEXT) + "</div></section>";
  }
  h += formulaBox(def.formula || s.formula, s.source);
  h += '<div class="calc-form">';
  def.items.forEach(it => { h += scoreField(id, it); });
  h += '<div id="scoreOut_' + id + '"></div></div>';
  if (def.note) h += '<p class="source-line"><b>Note:</b> ' + esc(def.note) + "</p>";
  return h;
}
function scoreField(sid, it) {
  const fid = "scf_" + sid + "_" + it.id;
  if (it.type === "check") {
    return '<div class="field check"><label><input type="checkbox" id="' + fid + '"><span>' + esc(it.label) + "</span></label>" +
      (it.hint ? '<div class="hint">' + esc(it.hint) + "</div>" : "") + "</div>";
  }
  if (it.type === "number") return numField(fid, it.label, it.value != null ? it.value : null, it.step || "any", it.hint);
  return selField(fid, it.label, it.options, it.options[0][0]);
}
function runScore(sid) {
  const def = SCORE_DEFS[sid];
  const out = document.getElementById("scoreOut_" + sid);
  if (!def || !out) return;
  const v = {};
  def.items.forEach(it => {
    const el = document.getElementById("scf_" + sid + "_" + it.id);
    if (!el) { v[it.id] = null; return; }
    if (it.type === "check") v[it.id] = el.checked ? 1 : 0;
    else if (it.type === "number") { const n = parseFloat(el.value); v[it.id] = isNaN(n) ? null : n; }
    else { const n = parseFloat(el.value); v[it.id] = isNaN(n) ? el.value : n; }
  });
  let res = null;
  if (typeof def.compute === "function") {
    res = def.compute(v);
  } else {
    let total = 0;
    def.items.forEach(it => { total += Number(v[it.id]) || 0; });
    let band = "";
    (def.bands || []).forEach(b => { if (total >= b[0] && total <= b[1]) band = b[2]; });
    res = { total: total, max: def.max, verdict: band, lines: [] };
  }
  if (!res) { out.innerHTML = ""; return; }
  let h = '<div class="r-label">' + esc(def.resultLabel || "Result") + "</div>";
  if (res.total != null) {
    const t = Number(res.total);
    h += '<div class="r-value">' + (isNaN(t) ? esc(res.total) : fmt(t, Number.isInteger(t) ? 0 : 1)) +
      (res.max ? " / " + res.max : "") + "</div>";
  }
  (res.lines || []).forEach(l => { h += '<div class="r-line">' + esc(l) + "</div>"; });
  if (res.verdict) h += '<div class="r-line"><b>' + esc(res.verdict) + "</b></div>";
  out.innerHTML = resultBox(h);
}

/* ---------------- Code Blue ---------------- */
const CB = {
  running: false, startStamp: null, elapsedBase: 0, lastTick: null,
  cycleStart: 0, epiLast: null, log: [], ended: false, alertShown: false
};
const CB_CYCLE = 120;   // 2-minute cycles
const CB_EPI = 180;     // epinephrine every 3 min (3–5 min window)

function cbElapsed() {
  if (!CB.running) return CB.elapsedBase;
  return CB.elapsedBase + (Date.now() - CB.lastTick) / 1000;
}
function cbFmt(sec) {
  sec = Math.max(0, Math.floor(sec));
  return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
}
function viewCodeBlue() {
  return "<h1>🆘 Code Blue</h1>" +
    "<p class='lede'>Resuscitation timer with 2-minute cycle alerts and an epinephrine countdown. Tap to log events — everything is timestamped and stays on this device. " + weightNote() + "</p>" +
    '<div class="cb-stage">' +
    '<div class="cb-elapsed" id="cbElapsed">00:00</div>' +
    '<div class="cb-cycle">Cycle: <b id="cbCycle">2:00</b> remaining</div>' +
    '<div class="cb-epi" id="cbEpi">Epinephrine countdown starts with the timer</div>' +
    '<div class="cb-alert" id="cbAlert">⏰ 2-MINUTE CYCLE COMPLETE — rhythm & pulse check, swap compressor</div>' +
    '<div class="cb-controls">' +
    '<button class="btn gold" id="cbStartBtn">▶ Start</button>' +
    '<button class="btn ghost" id="cbResetBtn">Reset</button>' +
    '<button class="btn danger" id="cbEndBtn" disabled>End code & summary</button>' +
    "</div></div>" +
    '<h2>Log event</h2><div class="cb-log-grid">' +
    [["epi", "💉 Epinephrine", ""], ["shock", "⚡ Shock delivered", "red"], ["rhythm", "🫀 Rhythm / pulse check", ""],
     ["airway", "🫁 Airway / intubation", ""], ["med", "💊 Medication (other)", ""], ["access", "🩸 Access / bloods", ""],
     ["rosc", "✅ ROSC", ""]].map(b =>
      '<button class="cb-log-btn ' + b[2] + '" data-cb="' + b[0] + '" disabled>' + b[1] + "</button>").join("") +
    "</div>" +
    '<h2>Event log</h2><div id="cbLogWrap"><p class="lede">No events yet.</p></div>' +
    '<div id="cbSummary"></div>';
}

function cbRenderLog() {
  const wrap = document.getElementById("cbLogWrap");
  if (!wrap) return;
  if (!CB.log.length) { wrap.innerHTML = '<p class="lede">No events yet.</p>'; return; }
  wrap.innerHTML = '<table class="cb-table"><thead><tr><th>Code time</th><th>Clock</th><th>Event</th></tr></thead><tbody>' +
    CB.log.map(e => "<tr><td>" + cbFmt(e.elapsed) + "</td><td>" + esc(e.clock) + "</td><td>" + esc(e.label) + "</td></tr>").join("") +
    "</tbody></table>";
}
function cbLogEvent(type, label) {
  CB.log.push({ elapsed: cbElapsed(), clock: new Date().toLocaleTimeString(), type: type, label: label });
  if (type === "epi") CB.epiLast = cbElapsed();
  if (type === "rhythm") { CB.cycleStart = cbElapsed(); CB.alertShown = false; }
  cbRenderLog();
}
function cbTick() {
  const el = cbElapsed();
  const eEl = document.getElementById("cbElapsed"); if (!eEl) { stopCodeBlueTimer(); return; }
  eEl.textContent = cbFmt(el);
  const cycRem = CB_CYCLE - (el - CB.cycleStart);
  const cEl = document.getElementById("cbCycle");
  if (cycRem <= 0 && !CB.alertShown) {
    CB.alertShown = true;
    document.getElementById("cbAlert").classList.add("show");
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
  cEl.textContent = cbFmt(Math.max(0, cycRem));
  const epiEl = document.getElementById("cbEpi");
  const sinceEpi = el - (CB.epiLast == null ? 0 : CB.epiLast);
  const epiRem = CB_EPI - sinceEpi;
  if (epiRem > 0) {
    epiEl.textContent = "Next epinephrine due in " + cbFmt(epiRem) + " (every 3–5 min)";
    epiEl.classList.remove("due");
  } else {
    epiEl.textContent = "💉 EPINEPHRINE DUE — give now, then every 3–5 min";
    epiEl.classList.add("due");
  }
}
function cbSummaryText() {
  const total = cbElapsed();
  const epi = CB.log.filter(e => e.type === "epi").length;
  const shocks = CB.log.filter(e => e.type === "shock").length;
  const rosc = CB.log.some(e => e.type === "rosc");
  let t = "CODE BLUE SUMMARY\nDuration: " + cbFmt(total) +
    "\nWeight: " + (Settings.weight != null ? Settings.weight + " kg" : "not set") +
    "\nEpinephrine doses: " + epi + "\nShocks: " + shocks + "\nROSC: " + (rosc ? "Yes" : "Not recorded") + "\n\nEVENT LOG\n";
  CB.log.forEach(e => { t += cbFmt(e.elapsed) + "  (" + e.clock + ")  " + e.label + "\n"; });
  return t;
}
function bindCodeBlue() {
  const startBtn = document.getElementById("cbStartBtn");
  const resetBtn = document.getElementById("cbResetBtn");
  const endBtn = document.getElementById("cbEndBtn");
  const logBtns = document.querySelectorAll("[data-cb]");
  function setRunningUI() {
    startBtn.textContent = CB.running ? "⏸ Pause" : (CB.elapsedBase > 0 ? "▶ Resume" : "▶ Start");
    endBtn.disabled = !(CB.elapsedBase > 0 || CB.running);
    logBtns.forEach(b => { b.disabled = !(CB.running || CB.elapsedBase > 0); });
  }
  startBtn.addEventListener("click", () => {
    if (CB.running) {
      CB.elapsedBase = cbElapsed(); CB.running = false; stopCodeBlueTimer();
    } else {
      CB.running = true; CB.lastTick = Date.now(); CB.ended = false;
      cbInterval = setInterval(cbTick, 250); cbTick();
    }
    setRunningUI();
  });
  resetBtn.addEventListener("click", () => {
    stopCodeBlueTimer();
    Object.assign(CB, { running: false, elapsedBase: 0, cycleStart: 0, epiLast: null, log: [], alertShown: false });
    document.getElementById("cbElapsed").textContent = "00:00";
    document.getElementById("cbCycle").textContent = "2:00";
    const epiEl = document.getElementById("cbEpi");
    epiEl.textContent = "Epinephrine countdown starts with the timer"; epiEl.classList.remove("due");
    document.getElementById("cbAlert").classList.remove("show");
    document.getElementById("cbSummary").innerHTML = "";
    cbRenderLog(); setRunningUI();
  });
  endBtn.addEventListener("click", () => {
    if (CB.running) { CB.elapsedBase = cbElapsed(); CB.running = false; stopCodeBlueTimer(); }
    CB.ended = true;
    const txt = cbSummaryText();
    document.getElementById("cbSummary").innerHTML =
      '<h2>Summary report</h2><pre class="summary">' + esc(txt) + '</pre>' +
      '<button class="btn ghost" id="cbCopyBtn">Copy summary</button>';
    const cp = document.getElementById("cbCopyBtn");
    if (cp && navigator.clipboard) cp.addEventListener("click", () => { navigator.clipboard.writeText(txt); cp.textContent = "Copied ✓"; });
    setRunningUI();
  });
  const labels = { epi: "Epinephrine given", shock: "Shock delivered", rhythm: "Rhythm / pulse check", airway: "Airway / intubation", med: "Medication (other)", access: "Access / bloods", rosc: "ROSC" };
  logBtns.forEach(b => b.addEventListener("click", () => {
    cbLogEvent(b.dataset.cb, labels[b.dataset.cb]);
    if (b.dataset.cb === "rhythm") document.getElementById("cbAlert").classList.remove("show");
    cbTick();
  }));
  cbRenderLog(); setRunningUI(); cbTick();
}

/* ---------------- View bindings ---------------- */
function bindView(parts) {
  if (parts.length === 0) {
    const inp = document.getElementById("homeSearch");
    if (inp) inp.addEventListener("input", () => {
      document.getElementById("homeResults").innerHTML = searchAll(inp.value);
    });
  }
  if (parts[0] === "drugs") {
    const inp = document.getElementById("drugSearch");
    if (inp) inp.addEventListener("input", () => {
      document.getElementById("drugList").innerHTML = drugRows(inp.value);
    });
  }
  if (parts[0] === "calc") {
    const id = parts[1];
    const on = (el, fn) => { const n = document.getElementById(el); if (n) { n.addEventListener("input", fn); n.addEventListener("change", fn); } };
    if (id === "pgcs") { ["gcsEye", "gcsVerbal", "gcsMotor"].forEach(x => on(x, runGCS)); runGCS(); }
    if (id === "fluids") { on("flW", runFluids); runFluids(); }
    if (id === "abg") { ["abgPh", "abgPco2", "abgHco3", "abgNa", "abgCl", "abgAlb"].forEach(x => on(x, runABG)); }
    if (id === "energy") { on("enW", runEnergy); runEnergy(); }
    if (id === "ett") { on("ettAge", runETT); on("ettW", runETT); runETT(); }
    if (id === "calcium") { on("caUnit", runCalcium); on("caVal", runCalcium); on("caAlb", runCalcium); }
  }
  if (parts[0] === "score") {
    const sid = parts[1];
    if (SCORE_DEFS[sid]) {
      SCORE_DEFS[sid].items.forEach(it => {
        const el = document.getElementById("scf_" + sid + "_" + it.id);
        if (el) { el.addEventListener("input", () => runScore(sid)); el.addEventListener("change", () => runScore(sid)); }
      });
      runScore(sid);
    }
  }
  if (parts[0] === "codeblue") bindCodeBlue();
}

/* ---------------- Boot ---------------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
render();
