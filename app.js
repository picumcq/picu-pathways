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

/* ---------------- Icon set (SF-Symbols-style line glyphs, single stroke weight) ---------------- */
function svgWrap(inner) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
}
const ICONS = {
  home: svgWrap('<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>'),
  compass: svgWrap('<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5Z"/>'),
  pill: svgWrap('<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>'),
  calculator: svgWrap('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7"/><path d="M8.5 12h0M12 12h0M15.5 12h0M8.5 15.5h0M12 15.5h0M15.5 15.5h0M8.5 19h0M12 19h0M15.5 19h0"/>'),
  chart: svgWrap('<path d="M4 4v15.5h16"/><path d="M8.5 16v-5M12.5 16V8M16.5 16v-8"/>'),
  codeblue: svgWrap('<path d="M12 20.7C6.4 17 3 13.9 3 10.3 3 7.4 5.2 5 8 5c1.7 0 3.2.9 4 2.2C12.8 5.9 14.3 5 16 5c2.8 0 5 2.4 5 5.3 0 3.6-3.4 6.7-9 10.4Z"/><path d="M4.5 12h3.6l1.8-2.6 3 5.2 1.8-2.6h4.8"/>'),
  heart: svgWrap('<path d="M12 20.7C6.4 17 3 13.9 3 10.3 3 7.4 5.2 5 8 5c1.7 0 3.2.9 4 2.2C12.8 5.9 14.3 5 16 5c2.8 0 5 2.4 5 5.3 0 3.6-3.4 6.7-9 10.4Z"/>'),
  lungs: svgWrap('<path d="M12 3.5v5"/><path d="M12 8.5c-.2 1.7-1.2 2.6-2.5 3.2C7.9 12.9 7.2 15.5 7 18c-.1 1.3.6 2 1.8 2 1.4 0 2.2-.8 2.2-2.3V10"/><path d="M12 8.5c.2 1.7 1.2 2.6 2.5 3.2 1.6 1.2 2.3 3.8 2.5 6.3.1 1.3-.6 2-1.8 2-1.4 0-2.2-.8-2.2-2.3V10"/>'),
  brain: svgWrap('<path d="M9.5 4.6A2.5 2.5 0 0 0 7 7.1c-1.4.3-2.5 1.5-2.5 3 0 .6.2 1.1.5 1.6A3.5 3.5 0 0 0 6 19c.5 1 1.6 1.7 2.8 1.7.3 0 .7-.1.7-.1V4.6Z"/><path d="M14.5 4.6A2.5 2.5 0 0 1 17 7.1c1.4.3 2.5 1.5 2.5 3 0 .6-.2 1.1-.5 1.6A3.5 3.5 0 0 1 18 19c-.5 1-1.6 1.7-2.8 1.7-.3 0-.7-.1-.7-.1V4.6Z"/>'),
  kidney: svgWrap('<path d="M14.8 3.8C11 4.3 8.8 7.6 8.8 12s2.2 7.7 6 8.2c2.1.3 3.7-1.1 3.7-3.2 0-1.2-.6-2.1-1.5-2.8-.9-.7-1.4-1.7-1.4-3.2s.5-2.5 1.4-3.2c.9-.7 1.5-1.6 1.5-2.8 0-2.1-1.6-3.5-3.7-3.2Z"/>'),
  droplet: svgWrap('<path d="M12 3.5s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"/>'),
  flask: svgWrap('<path d="M10 3h4"/><path d="M10.5 3v5.2L5.7 17a2.4 2.4 0 0 0 2.1 3.5h8.4a2.4 2.4 0 0 0 2.1-3.5L13.5 8.2V3"/><path d="M8.2 15h7.6"/>'),
  virus: svgWrap('<circle cx="12" cy="12" r="4.2"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/><path d="M10.4 10.4h0M13.8 13.8h0"/>'),
  ambulance: svgWrap('<path d="M3 7h11v9H3z"/><path d="M14 10h3.8L21 13.2V16h-7"/><circle cx="7" cy="18.2" r="1.8"/><circle cx="17" cy="18.2" r="1.8"/><path d="M8.5 9.5v4M6.5 11.5h4"/>'),
  stomach: svgWrap('<path d="M8.5 3h5"/><path d="M10.2 3v4.2c0 1.2-.4 2-1 2.9-1 1.5-1.6 2.9-1.6 4.6a5.2 5.2 0 0 0 10.4 0c0-2.5-1.5-3.8-3.2-4.2-1.5-.4-2.6-1.4-2.6-3.3V3"/>'),
  blood: svgWrap('<path d="M12 3.5s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"/><path d="M8.8 14.8h1.8l1-1.9 1.5 3.2 1-1.3h1.3"/>'),
  skull: svgWrap('<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.9 1.6 4.9 3.5 6.1V20h8v-3.4c1.9-1.2 3.5-3.2 3.5-6.1A7.5 7.5 0 0 0 12 3Z"/><circle cx="9.2" cy="11" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11" r="1.2" fill="currentColor" stroke="none"/><path d="M12 13.8v1.8M10.2 20v-2M13.8 20v-2"/>'),
  lifering: svgWrap('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.8"/><path d="M6.2 6.2l3 3M17.8 6.2l-3 3M6.2 17.8l3-3M17.8 17.8l-3-3"/>'),
  syringe: svgWrap('<path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3a2.41 2.41 0 0 1-3.4 0l-.6-.6a2.41 2.41 0 0 1 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/>'),
  scale: svgWrap('<path d="M12 4v13"/><path d="M9 21h6"/><path d="M12 4H5.5M12 4h6.5"/><path d="m5.5 4-2.2 5.2a3.6 3.6 0 0 0 4.4 0L5.5 4Z"/><path d="m18.5 4-2.2 5.2a3.6 3.6 0 0 0 4.4 0L18.5 4Z"/>'),
  nutrition: svgWrap('<path d="M12 7.6c.9-2.1 2.9-3.2 5-3.1.1 2.1-.6 4.4-2.5 5.4-1.4 1.2-2.5-.3-2.5-2.3Z"/><path d="M12 8.2c-.8-1.3-2.2-2.1-3.9-2.1-2.9 0-4.7 2.7-4.7 6 0 4.3 2.9 8.4 4.9 8.4 1 0 1.5-.4 2.5-.4s1.5.4 2.5.4c1.4 0 3.2-2 4.2-4.6"/>'),
  bolt: svgWrap('<path d="M13 2.5 4.5 13.5H11L9.5 21.5l8.5-11h-6.5L13 2.5Z"/>'),
  search: svgWrap('<circle cx="11" cy="11" r="6.5"/><path d="m20.5 20.5-4-4"/>'),
  chevR: svgWrap('<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>'),
  chevL: svgWrap('<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>'),
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 3.6 2.5 5.1 5.6.8-4 4 1 5.5-5.1-2.7-5.1 2.7 1-5.5-4-4 5.6-.8L12 3.6Z"/></svg>',
  weight: svgWrap('<circle cx="12" cy="15" r="5.4"/><path d="M8.6 10.6a4.2 4.2 0 0 1 6.8 0"/>'),
  person: svgWrap('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.4 3.6-5 7-5s6.2 1.6 7 5"/>'),
  alert: svgWrap('<path d="M12 3.8 21.5 20h-19L12 3.8Z"/><path d="M12 10v4.4M12 17.2h0"/>'),
  activity: svgWrap('<path d="M3 12h4l2.5-6.5 4 13 2.5-6.5h5"/>'),
  wind: svgWrap('<path d="M3 8h9.5a2.8 2.8 0 1 0-2.8-2.8"/><path d="M3 12.5h14a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 17h6"/>'),
  checkCircle: svgWrap('<circle cx="12" cy="12" r="8.5"/><path d="m8.4 12.3 2.4 2.4 4.8-5.2"/>'),
  clock: svgWrap('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.2l3.4 2"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.4v13.2L18.6 12 8 5.4Z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.8" y="5" width="3.4" height="14" rx="1.1" fill="currentColor"/><rect x="13.8" y="5" width="3.4" height="14" rx="1.1" fill="currentColor"/></svg>',
  thermometer: svgWrap('<path d="M10 4.2a2 2 0 0 1 4 0v9a4.5 4.5 0 1 1-4 0V4.2Z"/><path d="M12 9v5.5"/><circle cx="12" cy="17.3" r="1.3" fill="currentColor" stroke="none"/>')
};
function ic(name, cls) {
  return '<span class="ico ' + (cls || "") + '" aria-hidden="true">' + (ICONS[name] || "") + "</span>";
}
const SYS_ICON = {
  respiratory: "lungs", cardiovascular: "heart", neurology: "brain", renal: "kidney",
  endocrine: "flask", infectious: "virus", trauma: "ambulance", gi: "stomach",
  hemeonc: "blood", toxicology: "skull", support: "lifering"
};
function sysTile(sysId, light) {
  return '<span class="sys-tile' + (light ? " light" : "") + '">' + ic(SYS_ICON[sysId] || "compass") + "</span>";
}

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
  else if (parts[0] === "pathways") { setActive("pathways"); html = parts[1] ? viewPathwaySystem(parts[1]) : viewPathways(); }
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
function libCalcs() { return (typeof window !== "undefined" && window.LIB_CALCS) || []; }

function viewHome() {
  const quick = [
    { href: "#/codeblue", icon: "codeblue", title: "Code Blue", sub: "Timer · epinephrine countdown · event log", danger: true },
    { href: "#/drugs", icon: "pill", title: "Drug Dosing by Weight", sub: "Weight-based doses, calculated live" },
    { href: "#/pathway/septic-shock", icon: "thermometer", title: "Septic Shock", sub: "SSC Children pathway" },
    { href: "#/pathway/cardiac-arrest", icon: "activity", title: "PALS — Cardiac Arrest", sub: "Algorithms & post-ROSC care" }
  ];
  const quickHtml = quick.map(q =>
    '<a class="quick-card" href="' + q.href + '"><span class="sys-tile' + (q.danger ? " danger" : "") + '">' + ic(q.icon) +
    '</span><span class="q-title">' + esc(q.title) + '</span><span class="q-sub">' + esc(q.sub) + "</span></a>"
  ).join("");
  const sysRows = SYSTEMS.map(s => {
    const n = PATHWAYS.filter(p => p.system === s.id).length;
    return '<a class="row-card" href="#/pathways/' + s.id + '">' + sysTile(s.id) +
      '<span class="grow"><span class="row-title">' + esc(s.name) + '</span>' +
      '<div class="row-sub">' + n + ' pathways</div></span><span class="chev">' + ic("chevR") + "</span></a>";
  }).join("");
  const libRows = [
    { href: "#/pathways", icon: "compass", title: "Pathways", sub: PATHWAYS.length + " bedside pathways" },
    { href: "#/drugs", icon: "pill", title: "Drugs", sub: DRUGS.length + " drugs · weight-based dosing" },
    { href: "#/calculators", icon: "calculator", title: "Calculators", sub: (CALCULATORS.length + libCalcs().length) + " formulas & calculators" },
    { href: "#/scores", icon: "chart", title: "Scores & Criteria", sub: "Phoenix · pSOFA · PELOD-2 · PIM3 · PEWS · checklists" },
    { href: "#/codeblue", icon: "codeblue", title: "Code Blue", sub: "Resuscitation timer & event log" }
  ].map(r =>
    '<a class="row-card" href="' + r.href + '"><span class="sys-tile light">' + ic(r.icon) + '</span>' +
    '<span class="grow"><span class="row-title">' + esc(r.title) + '</span>' +
    '<div class="row-sub">' + esc(r.sub) + '</div></span><span class="chev">' + ic("chevR") + "</span></a>"
  ).join("");
  return `
  <h1 class="home-title">Find it fast</h1>
  <p class="lede">${esc(DISCLAIMER)}</p>
  <div class="search-box">${ic("search")}<input id="homeSearch" type="search" placeholder="Search pathways, drugs, calculators, scores…" autocomplete="off"></div>
  <div class="search-results" id="homeResults"></div>
  <h2>Quick access</h2>
  <div class="quick-grid">${quickHtml}</div>
  <h2>Pathways by system</h2>
  <div class="group">${sysRows}</div>
  <h2>Library</h2>
  <div class="group">${libRows}</div>`;
}

/* ---------------- Global search ----------------
   One index over ALL content (pathways, drugs, legacy + library calculators,
   scores & criteria). Matching is token-based over title + blurb + category /
   system + id words, expanded with clinical synonyms (adrenaline ↔
   epinephrine, sepsis ↔ septic …). Short tokens (≤3 chars, e.g. "OI", "GIR")
   must match a whole word, so abbreviations surface their calculator instead
   of substring noise like "Thyroid". Results are grouped by type and ranked
   with title matches first. */
const SEARCH_SYNONYMS = {
  adrenaline: ["epinephrine"], epinephrine: ["adrenaline"],
  noradrenaline: ["norepinephrine"], norepinephrine: ["noradrenaline"],
  sepsis: ["septic"], septic: ["sepsis"],
  salbutamol: ["albuterol"], albuterol: ["salbutamol"],
  paracetamol: ["acetaminophen"], acetaminophen: ["paracetamol"],
  frusemide: ["furosemide"], furosemide: ["frusemide"],
  lignocaine: ["lidocaine"], lidocaine: ["lignocaine"],
  levothyroxine: ["thyroxine"], thyroxine: ["levothyroxine"]
};
let _searchIndex = null;
function searchIndex() {
  if (_searchIndex) return _searchIndex;
  const idx = [];
  const wordsOf = s => String(s || "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const mk = (type, href, title, sub, extra) => {
    const hay = (title + " " + (sub || "") + " " + (extra || "")).toLowerCase();
    idx.push({ type: type, href: href, title: title, sub: sub || "", hay: hay, tokens: new Set(wordsOf(hay)) });
  };
  PATHWAYS.forEach(p => mk("Pathway", "#/pathway/" + p.id, p.title, systemOf(p.system).name, p.id.replace(/-/g, " ")));
  DRUGS.forEach(d => mk("Drug", "#/drug/" + d.id, d.name, d.category, d.id.replace(/-/g, " ")));
  CALCULATORS.forEach(c => mk("Calculator", "#/calc/" + c.id, c.name, c.blurb, c.id));
  libCalcs().forEach(c => mk("Calculator", "#/calc/" + c.id, c.name, c.blurb, (c.formula || "") + " " + c.id));
  SCORES.forEach(s => mk(s.kind === "score" ? "Score" : "Criteria", "#/score/" + s.id, s.name,
    s.kind === "score" ? "Score" : "Diagnostic criteria", s.id.replace(/-/g, " ")));
  _searchIndex = idx;
  return idx;
}
function searchQuery(raw) {
  const q = String(raw || "").trim().toLowerCase();
  if (q.length < 2) return null;
  const tokens = q.split(/[^a-z0-9]+/).filter(Boolean);
  if (!tokens.length) return null;
  const groups = { Pathway: [], Drug: [], Calculator: [], Score: [], Criteria: [] };
  searchIndex().forEach(it => {
    const titleL = it.title.toLowerCase();
    let score = 0, ok = true;
    for (const t of tokens) {
      const variants = [t].concat(SEARCH_SYNONYMS[t] || []);
      let hit = 0;
      for (const v of variants) {
        if (titleL === v) hit = Math.max(hit, 5);
        else if (titleL.startsWith(v)) hit = Math.max(hit, 4);
        else if (v.length <= 3) { if (it.tokens.has(v)) hit = Math.max(hit, 3); }
        else if (titleL.includes(v)) hit = Math.max(hit, 3);
        else if (it.hay.includes(v)) hit = Math.max(hit, 1);
      }
      if (!hit) { ok = false; break; }
      score += hit;
    }
    if (ok) groups[it.type].push({ it: it, score: score });
  });
  Object.keys(groups).forEach(k => groups[k].sort((a, b) => b.score - a.score));
  return groups;
}
function searchAll(q) {
  const groups = searchQuery(q);
  if (!groups) return "";
  const order = [["Pathway", "Pathways"], ["Drug", "Drugs"], ["Calculator", "Calculators"], ["Score", "Scores"], ["Criteria", "Criteria"]];
  const caps = { Pathway: 10, Drug: 8, Calculator: 10, Score: 8, Criteria: 8 };
  let total = 0, h = "";
  order.forEach(pair => {
    const arr = groups[pair[0]];
    if (!arr.length) return;
    total += arr.length;
    h += '<div class="search-group-head">' + pair[1] + ' <span class="count">' + arr.length + "</span></div>";
    h += '<div class="list">' + arr.slice(0, caps[pair[0]]).map(r => row(r.it.href, r.it.type, r.it.title, r.it.sub)).join("") + "</div>";
  });
  if (!total) return '<p class="lede" style="margin-top:10px">No matches for &ldquo;' + esc(String(q).trim()) + '&rdquo; — try a synonym (e.g. adrenaline / epinephrine) or browse the full lists below.</p>';
  return h;
}
function row(href, tag, title, sub) {
  return '<a class="row-card" href="' + href + '"><span class="grow"><span class="search-tag">' + esc(tag) + '</span>' +
    '<div class="row-title">' + esc(title) + '</div>' + (sub ? '<div class="row-sub">' + esc(sub) + "</div>" : "") +
    '</span><span class="chev">' + ic("chevR") + "</span></a>";
}

/* ---------------- Pathways ---------------- */
function pathwayRow(p) {
  return '<a class="row-card" href="#/pathway/' + p.id + '"><span class="grow"><span class="row-title">' +
    (p.star ? '<span class="star">' + ic("star") + "</span> " : "") + esc(p.title) + '</span></span><span class="badge blue">Draft</span><span class="chev">' + ic("chevR") + "</span></a>";
}
function viewPathways() {
  let h = "<h1>Pathways</h1><p class='lede'>Fixed structure for every pathway: Presentation → Differentials → Investigations → Immediate Treatment → Escalation → ⚠ Pitfalls → Sources. <span class='star'>★</span> = first-release group. Section content is drafted from source texts and published after clinical review.</p>";
  h += '<div class="search-box">' + ic("search") + '<input id="pathSearch" type="search" placeholder="Search everything — pathways, drugs, calculators, scores…" autocomplete="off"></div>';
  h += '<div class="search-results" id="pathResults"></div>';
  SYSTEMS.forEach(s => {
    const items = PATHWAYS.filter(p => p.system === s.id);
    if (!items.length) return;
    h += '<div class="system-head">' + sysTile(s.id) + "<span>" + esc(s.name) + '</span> <span class="count">' + items.length + "</span></div>";
    h += '<div class="group">' + items.map(pathwayRow).join("") + "</div>";
  });
  return h;
}

/* Deep-link target for the Home system tiles: exactly one system's pathways. */
function viewPathwaySystem(sysId) {
  const s = SYSTEMS.find(x => x.id === sysId);
  if (!s) return viewPathways();
  const items = PATHWAYS.filter(p => p.system === s.id);
  let h = '<a class="back-link" href="#/pathways">' + ic("chevL") + " All pathways</a>";
  h += '<div class="system-head">' + sysTile(s.id) + "<span>" + esc(s.name) + '</span> <span class="count">' + items.length + " pathways</span></div>";
  h += '<div class="group">' + items.map(pathwayRow).join("") + "</div>";
  return h;
}

function viewPathway(id) {
  const p = PATHWAYS.find(x => x.id === id);
  if (!p) return "<h1>Not found</h1><p class='lede'>This pathway does not exist yet.</p>";
  const s = systemOf(p.system);
  let h = '<a class="back-link" href="#/pathways/' + p.system + '">' + ic("chevL") + " " + esc(s.name) + "</a>";
  h += "<h1>" + (p.star ? '<span class="star">' + ic("star") + "</span> " : "") + esc(p.title) + "</h1>";
  h += '<p class="lede lede-icon">' + ic(SYS_ICON[p.system] || "compass") + " " + esc(s.name) + ' · <span class="badge">Draft — pending clinical review</span></p>';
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
  h += '<div class="search-box">' + ic("search") + '<input id="drugSearch" type="search" placeholder="Search drugs…" autocomplete="off"></div>';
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
    (d.source ? "<dt>Source</dt><dd>" + esc(d.source) + "</dd>" : "") +
    "</dl></section>" +
    '<p class="source-line"><b>Note:</b> Always verify against your local formulary before prescribing.</p>';
}

/* ---------------- Calculators ---------------- */
const CALC_META = {
  pgcs:    { formula: "Total = Eye (1–4) + Verbal (1–5) + Motor (1–6). Range 3–15.",
             source: "Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81-84; paediatric verbal scale as modified for children (James & Trauner)." },
  fluids:  { formula: "Per 24 h: 100 mL/kg for the first 10 kg + 50 mL/kg for the next 10 kg + 20 mL/kg for each kg above 20 kg. Hourly ≈ the 4-2-1 rule.",
             source: "Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(4):823-832." },
  abg:     { formula: "AG = Na⁺ − (Cl⁻ + HCO₃⁻); albumin-corrected AG = AG + 0.25 × (40 − albumin in g/L). Winter's formula: expected PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2 mmHg.",
             source: "Method note: anion gap and Winter's formula are definitional acid-base arithmetic; Winter's formula source: Albert MS, Dell RB, Winters RW. Ann Intern Med. 1967;66(2):312-322." },
  energy:  { formula: "Defibrillation: 2 J/kg → 4 J/kg → subsequent up to 10 J/kg (not exceeding the adult dose). Synchronised cardioversion: 0.5–1 J/kg → 2 J/kg.",
             source: "Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.." },
  ett:     { formula: "Uncuffed ID (mm) = 4 + age/4 · Cuffed ID (mm) = 3.5 + age/4 · Oral depth (cm) ≈ 12 + age/2 (≈ 3 × ID). Neonates sized by weight.",
             source: "Cole F. Pediatric formulas for the anesthesiologist. AMA J Dis Child. 1957;94(6):672-673; Khine HH et al. Comparison of cuffed and uncuffed endotracheal tubes in young children during general anesthesia. Anesthesiology. 1997;86(3):627-631. Note: this app's cuffed formula (age/4 + 3.5) is the later Duracher variant, not Khine's original age/4 + 3." },
  calcium: { formula: "Corrected Ca (mmol/L) = measured + 0.02 × (40 − albumin g/L). In mg/dL: corrected = measured + 0.8 × (4.0 − albumin g/dL).",
             source: "Payne RB, Little AJ, Williams RB, Milner JR. Interpretation of serum calcium in patients with abnormal serum proteins. Br Med J. 1973;4(5893):643-646. PMID: 4758544." }
};

function calcGroupName(gid) {
  const g = CALC_GROUPS.find(x => x.id === gid);
  return g ? g.name : gid;
}

function viewCalculators() {
  let h = "<h1>Calculators</h1><p class='lede'>Every calculator shows its formula and source. " + weightNote() + "</p>";
  CALC_GROUPS.forEach(g => {
    const legacy = CALCULATORS.filter(c => c.group === g.id);
    const lib = libCalcs().filter(c => c.group === g.id);
    if (!legacy.length && !lib.length) return;
    h += '<div class="system-head"><span class="sys-tile light">' + ic(g.icon) + "</span><span>" + esc(g.name) +
      '</span> <span class="count">' + (legacy.length + lib.length) + "</span></div>";
    h += '<div class="group">';
    legacy.forEach(c => {
      h += '<a class="row-card" href="#/calc/' + c.id + '"><span class="grow"><span class="row-title">' + esc(c.name) +
        '</span><div class="row-sub">' + esc(c.blurb) + '</div></span><span class="badge ok">Interactive</span><span class="chev">' + ic("chevR") + "</span></a>";
    });
    lib.forEach(c => {
      h += '<a class="row-card" href="#/calc/' + c.id + '"><span class="grow"><span class="row-title">' + esc(c.name) +
        '</span><div class="row-sub">' + esc(c.blurb) + '</div></span><span class="chev">' + ic("chevR") + "</span></a>";
    });
    h += "</div>";
  });
  return h;
}

function viewCalc(id) {
  const meta = CALC_META[id];
  const calc = CALCULATORS.find(c => c.id === id);
  if (calc && meta) {
    let body = "";
    if (id === "pgcs") body = calcGCS();
    else if (id === "fluids") body = calcFluids();
    else if (id === "abg") body = calcABG();
    else if (id === "energy") body = calcEnergy();
    else if (id === "ett") body = calcETT();
    else if (id === "calcium") body = calcCalcium();
    return '<a class="back-link" href="#/calculators">' + ic("chevL") + " All calculators</a><h1>" + esc(calc.name) + "</h1>" +
      body + formulaBox(meta.formula, meta.source);
  }
  const lib = libCalcs().find(c => c.id === id);
  if (lib) return viewLibCalc(lib);
  return "<h1>Not found</h1>";
}

/* Data-driven library calculator: fields -> live compute() -> result lines */
function libFieldValue(f) {
  if (f.type === "select") return f.def !== undefined ? f.def : (f.options && f.options.length ? f.options[0][0] : "");
  if (f.prefill === "weight" && Settings.weight) return Settings.weight;
  if (f.prefill === "age" && Settings.age) return Settings.age;
  return f.def !== undefined ? f.def : "";
}
function viewLibCalc(lib) {
  let h = '<a class="back-link" href="#/calculators">' + ic("chevL") + " All calculators</a>";
  h += "<h1>" + esc(lib.name) + "</h1>";
  h += '<p class="lede">' + esc(calcGroupName(lib.group)) + " · " + esc(lib.blurb) + "</p>";
  h += '<div class="calc-form">';
  lib.fields.forEach(f => {
    const fid = "lf_" + lib.id + "_" + f.id;
    const val = libFieldValue(f);
    if (f.type === "select") {
      h += selField(fid, f.label, f.options || [], val);
      if (f.hint) h += '<div class="hint" style="margin:-6px 0 10px">' + esc(f.hint) + "</div>";
    } else {
      h += numField(fid, f.label, val, f.step || "any", f.hint);
    }
  });
  h += '<div id="libOut"></div></div>';
  h += formulaBox(lib.formula, lib.source);
  return h;
}
function runLibCalc(lib) {
  const out = document.getElementById("libOut");
  if (!out) return;
  const v = {};
  lib.fields.forEach(f => {
    const el = document.getElementById("lf_" + lib.id + "_" + f.id);
    if (!el) { v[f.id] = null; return; }
    if (f.type === "select") v[f.id] = el.value;
    else { const n = parseFloat(el.value); v[f.id] = isNaN(n) ? null : n; }
  });
  let res = null;
  try { res = lib.compute(v, { weight: Settings.weight, age: Settings.age }); } catch (e) { res = null; }
  if (!res) { out.innerHTML = ""; return; }
  let h = "";
  if (res.headline) h += '<div class="r-label">' + esc(res.headline[0]) + '</div><div class="r-value">' + esc(res.headline[1]) + "</div>";
  (res.lines || []).forEach(l => { h += '<div class="r-line">' + esc(l) + "</div>"; });
  out.innerHTML = resultBox(h);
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
  return '<h1 class="h-icon">' + ic("codeblue") + " Code Blue</h1>" +
    "<p class='lede'>Resuscitation timer with 2-minute cycle alerts and an epinephrine countdown. Tap to log events — everything is timestamped and stays on this device. " + weightNote() + "</p>" +
    '<div class="cb-stage">' +
    '<div class="cb-elapsed" id="cbElapsed">00:00</div>' +
    '<div class="cb-cycle">Cycle: <b id="cbCycle">2:00</b> remaining</div>' +
    '<div class="cb-epi" id="cbEpi">Epinephrine countdown starts with the timer</div>' +
    '<div class="cb-alert" id="cbAlert">' + ic("alert") + ' 2-MINUTE CYCLE COMPLETE — rhythm & pulse check, swap compressor</div>' +
    '<div class="cb-controls">' +
    '<button class="btn gold" id="cbStartBtn"></button>' +
    '<button class="btn ghost" id="cbResetBtn">Reset</button>' +
    '<button class="btn danger" id="cbEndBtn" disabled>End code & summary</button>' +
    "</div></div>" +
    '<h2>Log event</h2><div class="cb-log-grid">' +
    [["epi", "syringe", "Epinephrine", ""], ["shock", "bolt", "Shock delivered", "red"], ["rhythm", "activity", "Rhythm / pulse check", ""],
     ["airway", "wind", "Airway / intubation", ""], ["med", "pill", "Medication (other)", ""], ["access", "blood", "Access / bloods", ""],
     ["rosc", "checkCircle", "ROSC", ""]].map(b =>
      '<button class="cb-log-btn ' + b[3] + '" data-cb="' + b[0] + '" disabled>' + ic(b[1]) + "<span>" + b[2] + "</span></button>").join("") +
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
    epiEl.textContent = "EPINEPHRINE DUE — give now, then every 3–5 min";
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
    startBtn.innerHTML = CB.running ? ic("pause") + " Pause" : (CB.elapsedBase > 0 ? ic("play") + " Resume" : ic("play") + " Start");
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
function bindSearch(inputId, resultsId) {
  const inp = document.getElementById(inputId);
  const out = document.getElementById(resultsId);
  if (!inp || !out) return;
  inp.addEventListener("input", () => { out.innerHTML = searchAll(inp.value); });
}
function bindView(parts) {
  if (parts.length === 0) bindSearch("homeSearch", "homeResults");
  if (parts[0] === "pathways" && parts.length === 1) bindSearch("pathSearch", "pathResults");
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
    const lib = libCalcs().find(c => c.id === id);
    if (lib) {
      lib.fields.forEach(f => on("lf_" + id + "_" + f.id, () => runLibCalc(lib)));
      runLibCalc(lib);
    }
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
