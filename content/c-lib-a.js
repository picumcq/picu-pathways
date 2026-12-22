/* PICU Pathways — calculator library: Respiratory, Cardiovascular, Infusions & Drug Math */
(function (global) {
  "use strict";
  var ENTRIES = [
  { id: "oi", group: "respiratory", name: "Oxygenation Index (OI)", blurb: "pARDS oxygenation severity on invasive ventilation",
    formula: "OI = (mean airway pressure × FiO₂ × 100) ÷ PaO₂",
    source: "Emeriaud G et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023;24(2):143-168.",
    fields: [
      { id: "mapaw", label: "Mean airway pressure (cmH₂O)", step: "0.1" },
      { id: "fio2", label: "FiO₂ (0.21–1.00)", step: "0.01", def: 1 },
      { id: "pao2", label: "PaO₂ (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.mapaw == null || v.fio2 == null || v.pao2 == null) return null;
      var oi = v.mapaw * v.fio2 * 100 / v.pao2;
      return { headline: ["OI", oi.toFixed(1)], lines: ["PALICC-2 (intubated): mild 4–<8 · moderate 8–<16 · severe ≥16."] };
    } },
  { id: "osi", group: "respiratory", name: "Oxygen Saturation Index (OSI)", blurb: "Non-invasive OI surrogate using SpO₂",
    formula: "OSI = (mean airway pressure × FiO₂ × 100) ÷ SpO₂",
    source: "Emeriaud G et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023;24(2):143-168.",
    fields: [
      { id: "mapaw", label: "Mean airway pressure (cmH₂O)", step: "0.1" },
      { id: "fio2", label: "FiO₂ (0.21–1.00)", step: "0.01", def: 1 },
      { id: "spo2", label: "SpO₂ (%)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.mapaw == null || v.fio2 == null || v.spo2 == null) return null;
      var osi = v.mapaw * v.fio2 * 100 / v.spo2;
      var lines = ["PALICC-2: mild 5–<7.5 · moderate 7.5–<12.3 · severe ≥12.3."];
      if (v.spo2 > 97) lines.push("Warning: OSI is valid only when SpO₂ ≤97% — above this the oxyhaemoglobin curve is flat.");
      return { headline: ["OSI", osi.toFixed(1)], lines: lines };
    } },
  { id: "pf-ratio", group: "respiratory", name: "P/F Ratio (PaO₂/FiO₂)", blurb: "Oxygenation ratio from arterial gas",
    formula: "P/F = PaO₂ ÷ FiO₂",
    source: "ARDS Definition Task Force. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526-2533.; Emeriaud G et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023;24(2):143-168.",
    fields: [
      { id: "pao2", label: "PaO₂ (mmHg)", step: "1" },
      { id: "fio2", label: "FiO₂ (0.21–1.00)", step: "0.01", def: 1 }
    ],
    compute: function (v) {
      if (v.pao2 == null || v.fio2 == null) return null;
      var pf = v.pao2 / v.fio2;
      var band = pf > 300 ? ">300 — normal / mild impairment" : (pf >= 200 ? "200–300 — mild" : (pf >= 100 ? "100–200 — moderate" : "<100 — severe"));
      return { headline: ["P/F ratio", pf.toFixed(0)], lines: ["Band: " + band + ".", "Interpret with the PEEP/CPAP level and mean airway pressure in context; P/F alone does not define pARDS severity in children — PALICC-2 uses OI/OSI."] };
    } },
  { id: "sf-ratio", group: "respiratory", name: "S/F Ratio (SpO₂/FiO₂)", blurb: "Non-invasive oxygenation ratio",
    formula: "S/F = SpO₂ ÷ FiO₂",
    source: "Rice TW et al. Improved oxygenation in patients with acute lung injury: the S/F ratio. Chest. 2007;132(2):410-417.",
    fields: [
      { id: "spo2", label: "SpO₂ (%)", step: "0.1" },
      { id: "fio2", label: "FiO₂ (0.21–1.00)", step: "0.01", def: 1 }
    ],
    compute: function (v) {
      if (v.spo2 == null || v.fio2 == null) return null;
      var sf = v.spo2 / v.fio2;
      var lines = ["Rice equivalents: S/F 253 ≈ P/F 300 · S/F 212 ≈ P/F 200."];
      if (v.spo2 > 97) lines.push("Warning: valid only when SpO₂ ≤97%.");
      return { headline: ["S/F ratio", sf.toFixed(0)], lines: lines };
    } },
  { id: "aa-gradient", group: "respiratory", name: "A–a Gradient", blurb: "Alveolar–arterial oxygen difference with age-expected value",
    formula: "PAO₂ = FiO₂ × (760 − 47) − PaCO₂ ÷ 0.8; A–a = PAO₂ − PaO₂; expected ≈ (age ÷ 4) + 4 mmHg",
    source: "Method note: alveolar gas equation as given in West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "fio2", label: "FiO₂ (0.21–1.00)", step: "0.01", def: 0.21 },
      { id: "pao2", label: "PaO₂ (mmHg)", step: "1" },
      { id: "paco2", label: "PaCO₂ (mmHg)", step: "1" },
      { id: "age", label: "Age (years)", step: "0.1", prefill: "age" }
    ],
    compute: function (v) {
      if (v.fio2 == null || v.pao2 == null || v.paco2 == null) return null;
      var pao2alv = v.fio2 * (760 - 47) - v.paco2 / 0.8;
      var aa = pao2alv - v.pao2;
      var lines = ["PAO₂ = " + pao2alv.toFixed(1) + " mmHg (Patm 760, PH₂O 47, R 0.8)."];
      if (v.age != null) lines.push("Expected A–a for age ≈ " + ((v.age / 4) + 4).toFixed(1) + " mmHg.");
      return { headline: ["A–a gradient", aa.toFixed(1) + " mmHg"], lines: lines };
    } },
  { id: "alveolar-gas", group: "respiratory", name: "Alveolar Gas Equation (PAO₂)", blurb: "Ideal alveolar oxygen tension",
    formula: "PAO₂ = FiO₂ × (Patm − 47) − PaCO₂ ÷ 0.8",
    source: "Method note: alveolar gas equation as given in West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "fio2", label: "FiO₂ (0.21–1.00)", step: "0.01", def: 0.21 },
      { id: "paco2", label: "PaCO₂ (mmHg)", step: "1" },
      { id: "patm", label: "Barometric pressure (mmHg)", step: "1", def: 760 }
    ],
    compute: function (v) {
      if (v.fio2 == null || v.paco2 == null || v.patm == null) return null;
      var pao2alv = v.fio2 * (v.patm - 47) - v.paco2 / 0.8;
      return { headline: ["PAO₂", pao2alv.toFixed(1) + " mmHg"], lines: ["Assumes PH₂O 47 mmHg and respiratory quotient R 0.8."] };
    } },
  { id: "cao2", group: "respiratory", name: "Arterial Oxygen Content (CaO₂)", blurb: "Oxygen carried per decilitre of arterial blood",
    formula: "CaO₂ = 1.34 × Hb × SaO₂ (fraction) + 0.003 × PaO₂",
    source: "Method note: CaO2 = 1.34 x Hb x SaO2 + 0.003 x PaO2; 1.34 mL/g is the Hufner constant and 0.003 the solubility coefficient - definitional physiology constants, see West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "hb", label: "Haemoglobin (g/dL)", step: "0.1" },
      { id: "sao2", label: "SaO₂ (%)", step: "0.1" },
      { id: "pao2", label: "PaO₂ (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.hb == null || v.sao2 == null || v.pao2 == null) return null;
      var cao2 = 1.34 * v.hb * (v.sao2 / 100) + 0.003 * v.pao2;
      return { headline: ["CaO₂", cao2.toFixed(1) + " mL/dL"], lines: ["Bound O₂ = " + (1.34 * v.hb * (v.sao2 / 100)).toFixed(1) + " mL/dL · dissolved O₂ = " + (0.003 * v.pao2).toFixed(2) + " mL/dL."] };
    } },
  { id: "do2i", group: "respiratory", name: "Oxygen Delivery Index (DO₂I)", blurb: "Indexed systemic oxygen delivery",
    formula: "DO₂I = CI × CaO₂ × 10, with CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂",
    source: "Method note: oxygen delivery = CaO2 x cardiac index (Fick principle, Fick 1870); see West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "hb", label: "Haemoglobin (g/dL)", step: "0.1" },
      { id: "sao2", label: "SaO₂ (%)", step: "0.1" },
      { id: "pao2", label: "PaO₂ (mmHg)", step: "1" },
      { id: "ci", label: "Cardiac index (L/min/m²)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.hb == null || v.sao2 == null || v.pao2 == null || v.ci == null) return null;
      var cao2 = 1.34 * v.hb * (v.sao2 / 100) + 0.003 * v.pao2;
      var do2i = v.ci * cao2 * 10;
      return { headline: ["DO₂I", do2i.toFixed(0) + " mL/min/m²"], lines: ["CaO₂ = " + cao2.toFixed(1) + " mL/dL."] };
    } },
  { id: "vo2-fick", group: "respiratory", name: "Oxygen Consumption by Fick (VO₂I)", blurb: "Indexed VO₂ and oxygen extraction ratio",
    formula: "VO₂I = CI × (CaO₂ − CvO₂) × 10; O₂ER = (CaO₂ − CvO₂) ÷ CaO₂ × 100%",
    source: "Method note: Fick principle (Fick, 1870) applied to arterial and mixed venous oxygen contents; see West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "hb", label: "Haemoglobin (g/dL)", step: "0.1" },
      { id: "sao2", label: "SaO₂ (%)", step: "0.1" },
      { id: "pao2", label: "PaO₂ (mmHg)", step: "1" },
      { id: "svo2", label: "SvO₂ (%)", step: "0.1" },
      { id: "pvo2", label: "PvO₂ (mmHg)", step: "1" },
      { id: "ci", label: "Cardiac index (L/min/m²)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.hb == null || v.sao2 == null || v.pao2 == null || v.svo2 == null || v.pvo2 == null || v.ci == null) return null;
      var cao2 = 1.34 * v.hb * (v.sao2 / 100) + 0.003 * v.pao2;
      var cvo2 = 1.34 * v.hb * (v.svo2 / 100) + 0.003 * v.pvo2;
      var vo2i = v.ci * (cao2 - cvo2) * 10;
      var o2er = (cao2 - cvo2) / cao2 * 100;
      return { headline: ["VO₂I", vo2i.toFixed(0) + " mL/min/m²"], lines: ["CaO₂ = " + cao2.toFixed(1) + " mL/dL · CvO₂ = " + cvo2.toFixed(1) + " mL/dL.", "Oxygen extraction ratio = " + o2er.toFixed(0) + "% (typically ~25%)."] };
    } },
  { id: "vt-targets", group: "respiratory", name: "Tidal Volume Targets", blurb: "Lung-protective VT by weight",
    formula: "VT (mL) = target mL/kg × weight (kg)",
    source: "Emeriaud G et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023;24(2):143-168.",
    fields: [
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.weight == null) return null;
      return { lines: ["4 mL/kg = " + (4 * v.weight).toFixed(0) + " mL", "6 mL/kg = " + (6 * v.weight).toFixed(0) + " mL", "8 mL/kg = " + (8 * v.weight).toFixed(0) + " mL", "Use predicted/ideal body weight where available; PALICC-2 suggests 5–8 mL/kg, lower (3–6) with poor respiratory compliance."] };
    } },
  { id: "minute-ventilation", group: "respiratory", name: "Minute Ventilation (VE)", blurb: "Total expired minute volume",
    formula: "VE = VT × RR",
    source: "Method note: minute ventilation = tidal volume x respiratory rate - arithmetic identity.",
    fields: [
      { id: "vt", label: "Tidal volume (mL)", step: "1" },
      { id: "rr", label: "Respiratory rate (/min)", step: "1" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.vt == null || v.rr == null) return null;
      var ve = v.vt * v.rr / 1000;
      var lines = [];
      if (v.weight != null) lines.push("Weight-indexed VE = " + (v.vt * v.rr / v.weight).toFixed(0) + " mL/kg/min.");
      return { headline: ["VE", ve.toFixed(2) + " L/min"], lines: lines };
    } },
  { id: "corrected-ve", group: "respiratory", name: "Corrected Minute Ventilation", blurb: "VE needed to reach a target PaCO₂",
    formula: "Required VE = current VE × current PaCO₂ ÷ target PaCO₂",
    source: "Method note: PaCO2 varies inversely with alveolar ventilation at constant CO2 production - definitional physiology, see West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "ve", label: "Current VE (L/min)", step: "0.1" },
      { id: "paco2now", label: "Current PaCO₂ (mmHg)", step: "1" },
      { id: "paco2target", label: "Target PaCO₂ (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.ve == null || v.paco2now == null || v.paco2target == null) return null;
      var req = v.ve * v.paco2now / v.paco2target;
      return { headline: ["Required VE", req.toFixed(2) + " L/min"], lines: ["Assumes constant CO₂ production and dead-space fraction."] };
    } },
  { id: "mapaw-est", group: "respiratory", name: "Estimated Mean Airway Pressure", blurb: "MAPaw estimate for square-wave pressure ventilation",
    formula: "MAPaw ≈ ((PIP − PEEP) × (Ti ÷ Ttot)) + PEEP, Ttot = 60 ÷ rate",
    source: "Method note: mean airway pressure estimated from ventilator settings (time-weighted pressure approximation); no validated primary source - treat as an estimate only.",
    fields: [
      { id: "pip", label: "PIP (cmH₂O)", step: "0.5" },
      { id: "peep", label: "PEEP (cmH₂O)", step: "0.5" },
      { id: "ti", label: "Inspiratory time (s)", step: "0.05" },
      { id: "rate", label: "Rate (/min)", step: "1" }
    ],
    compute: function (v) {
      if (v.pip == null || v.peep == null || v.ti == null || v.rate == null) return null;
      var ttot = 60 / v.rate;
      var mapaw = ((v.pip - v.peep) * (v.ti / ttot)) + v.peep;
      return { headline: ["Estimated MAPaw", mapaw.toFixed(1) + " cmH₂O"], lines: ["Total cycle time = " + ttot.toFixed(2) + " s. Approximation for constant-flow/square pressure waveforms; read the ventilator-measured MAPaw when available."] };
    } },
  { id: "compliance-dyn", group: "respiratory", name: "Dynamic Compliance", blurb: "Respiratory system dynamic compliance",
    formula: "Cdyn = VT ÷ (PIP − PEEP)",
    source: "Method note: dynamic compliance = VT / (PIP - PEEP) - definitional respiratory mechanics, see West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "vt", label: "Tidal volume (mL)", step: "1" },
      { id: "pip", label: "PIP (cmH₂O)", step: "0.5" },
      { id: "peep", label: "PEEP (cmH₂O)", step: "0.5" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.vt == null || v.pip == null || v.peep == null) return null;
      var c = v.vt / (v.pip - v.peep);
      var lines = [];
      if (v.weight != null) lines.push("Weight-indexed = " + (c / v.weight).toFixed(2) + " mL/cmH₂O/kg.");
      return { headline: ["Cdyn", c.toFixed(1) + " mL/cmH₂O"], lines: lines };
    } },
  { id: "airway-resistance", group: "respiratory", name: "Airway Resistance", blurb: "Inspiratory airway resistance from peak–plateau gradient",
    formula: "Raw = (PIP − Pplat) ÷ flow (L/s)",
    source: "Method note: resistance = pressure difference / flow, from the equation of motion of the respiratory system; see West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Philadelphia: Wolters Kluwer; 2021.",
    fields: [
      { id: "pip", label: "PIP (cmH₂O)", step: "0.5" },
      { id: "pplat", label: "Plateau pressure (cmH₂O)", step: "0.5" },
      { id: "flow", label: "Flow (L/s)", step: "0.01", hint: "Convert L/min to L/s by dividing by 60." }
    ],
    compute: function (v) {
      if (v.pip == null || v.pplat == null || v.flow == null) return null;
      var r = (v.pip - v.pplat) / v.flow;
      return { headline: ["Airway resistance", r.toFixed(1) + " cmH₂O/L/s"], lines: ["Requires constant (square) inspiratory flow and an end-inspiratory hold for Pplat."] };
    } },
  { id: "vd-vt", group: "respiratory", name: "Dead Space Fraction (Vd/Vt, Enghoff)", blurb: "Physiological dead space fraction",
    formula: "Vd/Vt = (PaCO₂ − PECO₂) ÷ PaCO₂ × 100%",
    source: "Bohr C. Ueber die Lungenathmung. Skand Arch Physiol. 1891 (Bohr equation), as modified by Enghoff H (1938) using PaCO2 in place of alveolar PCO2.",
    fields: [
      { id: "paco2", label: "PaCO₂ (mmHg)", step: "1" },
      { id: "peco2", label: "Mixed expired PCO₂, PECO₂ (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.paco2 == null || v.peco2 == null) return null;
      var vdvt = (v.paco2 - v.peco2) / v.paco2 * 100;
      return { headline: ["Vd/Vt", vdvt.toFixed(0) + "%"], lines: ["Normal ~30%; higher values indicate wasted ventilation."] };
    } },
  { id: "ventilation-index", group: "respiratory", name: "Ventilation Index (VI)", blurb: "Combined ventilation–pressure–CO₂ index",
    formula: "VI = RR × (PIP − PEEP) × PaCO₂ ÷ 1000",
    source: "Paret G et al. Ventilation index and outcome in children with acute respiratory distress syndrome. Pediatr Pulmonol. 1998;26(2):125-128.",
    fields: [
      { id: "rr", label: "Respiratory rate (/min)", step: "1" },
      { id: "pip", label: "PIP (cmH₂O)", step: "0.5" },
      { id: "peep", label: "PEEP (cmH₂O)", step: "0.5" },
      { id: "paco2", label: "PaCO₂ (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.rr == null || v.pip == null || v.peep == null || v.paco2 == null) return null;
      var vi = v.rr * (v.pip - v.peep) * v.paco2 / 1000;
      return { headline: ["Ventilation index", vi.toFixed(1)], lines: ["VI > 40 was historically associated with poor outcome in pARDS — interpret with modern context (current ventilation strategy, ECMO availability and overall trajectory)."] };
    } },
  { id: "rsbi-peds", group: "respiratory", name: "Rapid Shallow Breathing Index (RSBI)", blurb: "Weaning index — adult-derived, use with caution in children",
    formula: "RSBI = RR ÷ VT (L)",
    source: "Yang KL, Tobin MJ. A prospective study of indexes predicting the outcome of trials of weaning from mechanical ventilation. N Engl J Med. 1991;324(21):1445-1450.",
    fields: [
      { id: "rr", label: "Respiratory rate (/min)", step: "1" },
      { id: "vt", label: "Tidal volume (mL)", step: "1" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.rr == null || v.vt == null) return null;
      var rsbi = v.rr / (v.vt / 1000);
      var lines = ["Adult threshold: RSBI <105 breaths/min/L predicted successful weaning (Yang & Tobin)."];
      if (v.weight != null) lines.push("Weight-indexed variant: RR ÷ (VT mL/kg) = " + (v.rr / (v.vt / v.weight)).toFixed(1) + ".");
      lines.push("Caution: RSBI is adult-derived and not validated as a stand-alone extubation criterion in children — use within a full readiness assessment.");
      return { headline: ["RSBI", rsbi.toFixed(0) + " /min/L"], lines: lines };
    } },
  { id: "rox", group: "respiratory", name: "ROX Index", blurb: "HFNC failure predictor — adult-derived",
    formula: "ROX = (SpO₂ ÷ FiO₂) ÷ RR",
    source: "Roca O et al. An index combining respiratory rate and oxygenation to predict outcome of nasal high-flow therapy. Am J Respir Crit Care Med. 2019;199(11):1368-1376. PMID: 30576221.",
    fields: [
      { id: "spo2", label: "SpO₂ (%)", step: "0.1" },
      { id: "fio2", label: "FiO₂ (0.21–1.00)", step: "0.01" },
      { id: "rr", label: "Respiratory rate (/min)", step: "1" }
    ],
    compute: function (v) {
      if (v.spo2 == null || v.fio2 == null || v.rr == null) return null;
      var rox = (v.spo2 / v.fio2) / v.rr;
      return { headline: ["ROX index", rox.toFixed(2)], lines: ["In adults on HFNC, ROX ≥4.88 at 12 h was reassuring (lower intubation risk).", "Caution: paediatric evidence is limited — do not use adult thresholds alone to decide escalation in children."] };
    } },
  { id: "etco2-gap", group: "respiratory", name: "PaCO₂–EtCO₂ Gradient", blurb: "Arterial to end-tidal CO₂ difference",
    formula: "Gradient = PaCO₂ − EtCO₂",
    source: "Method note: arterial-to-end-tidal CO2 gradient is a definitional difference (PaCO2 - EtCO2); no primary citation.",
    fields: [
      { id: "paco2", label: "PaCO₂ (mmHg)", step: "1" },
      { id: "etco2", label: "EtCO₂ (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.paco2 == null || v.etco2 == null) return null;
      var gap = v.paco2 - v.etco2;
      return { headline: ["PaCO₂–EtCO₂ gradient", gap.toFixed(0) + " mmHg"], lines: ["Normal gradient 2–5 mmHg; widening suggests increased dead space or low cardiac output."] };
    } },
  { id: "hfnc-flow", group: "respiratory", name: "HFNC Flow by Weight", blurb: "Weight-based high-flow nasal cannula starting flow",
    formula: "Flow = 2 L/kg/min for the first 10 kg + 0.5 L/kg/min for each kg above 10 kg (cap ~50 L/min)",
    source: "Franklin D et al. A randomized trial of high-flow oxygen therapy in infants with bronchiolitis. N Engl J Med. 2018;378(12):1121-1131.",
    fields: [
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.weight == null) return null;
      var flow = v.weight <= 10 ? 2 * v.weight : 20 + 0.5 * (v.weight - 10);
      var capped = flow > 50;
      if (capped) flow = 50;
      var lines = ["PARIS/Franklin scheme: 2 L/kg/min to 10 kg, then 0.5 L/kg/min per additional kg."];
      if (capped) lines.push("Capped at ~50 L/min.");
      lines.push("Titrate to clinical response and local protocol.");
      return { headline: ["HFNC flow", flow.toFixed(1) + " L/min"], lines: lines };
    } },
  { id: "map-calc", group: "cardiovascular", name: "Mean Arterial Pressure (MAP)", blurb: "MAP from systolic and diastolic pressures",
    formula: "MAP = (SBP + 2 × DBP) ÷ 3",
    source: "Method note: MAP = DBP + (SBP - DBP)/3 - standard bedside arithmetic approximation of the pressure waveform mean.",
    fields: [
      { id: "sbp", label: "Systolic BP (mmHg)", step: "1" },
      { id: "dbp", label: "Diastolic BP (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.sbp == null || v.dbp == null) return null;
      var map = (v.sbp + 2 * v.dbp) / 3;
      return { headline: ["MAP", map.toFixed(0) + " mmHg"], lines: ["Approximation; a measured (transduced) MAP is preferred when an arterial line is present."] };
    } },
  { id: "shock-index", group: "cardiovascular", name: "Shock Index", blurb: "Heart rate relative to systolic pressure",
    formula: "SI = HR ÷ SBP",
    source: "Allgower M, Burri C. Schockindex. Dtsch Med Wochenschr. 1967;92(43):1947-1950.",
    fields: [
      { id: "hr", label: "Heart rate (/min)", step: "1" },
      { id: "sbp", label: "Systolic BP (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.hr == null || v.sbp == null) return null;
      var si = v.hr / v.sbp;
      return { headline: ["Shock index", si.toFixed(2)], lines: ["Higher values suggest haemodynamic compromise; interpret against age-appropriate norms (see SIPA for children)."] };
    } },
  { id: "sipa", group: "cardiovascular", name: "SIPA (Age-Adjusted Shock Index)", blurb: "Paediatric shock index compared with age cutoffs",
    formula: "SI = HR ÷ SBP, compared with SIPA cutoff for age",
    source: "Acker SN et al. Pediatric specific shock index accurately identifies severely injured children. J Pediatr Surg. 2015;50(2):331-334.",
    fields: [
      { id: "hr", label: "Heart rate (/min)", step: "1" },
      { id: "sbp", label: "Systolic BP (mmHg)", step: "1" },
      { id: "age", label: "Age (years)", step: "0.1", prefill: "age" }
    ],
    compute: function (v) {
      if (v.hr == null || v.sbp == null || v.age == null) return null;
      var si = v.hr / v.sbp;
      var cutoff = null;
      if (v.age >= 4 && v.age <= 6) cutoff = 1.22;
      else if (v.age > 6 && v.age <= 12) cutoff = 1.0;
      else if (v.age > 12) cutoff = 0.9;
      if (cutoff == null) return { headline: ["Shock index", si.toFixed(2)], lines: ["No validated SIPA cutoff below 4 years of age — report the shock index alone and interpret clinically."] };
      var verdict = si > cutoff ? "Above the SIPA cutoff (" + cutoff + ") — elevated, associated with worse outcome in paediatric trauma." : "At or below the SIPA cutoff (" + cutoff + ").";
      return { headline: ["Shock index", si.toFixed(2)], lines: [verdict, "SIPA cutoffs (Acker 2015): 4–6 y 1.22 · 7–12 y 1.0 · >12 y 0.9."] };
    } },
  { id: "qtc-bazett", group: "cardiovascular", name: "QTc — Bazett", blurb: "Corrected QT by the Bazett formula",
    formula: "QTc = QT ÷ √RR, RR (s) = 60 ÷ HR",
    source: "Bazett HC. An analysis of the time-relations of electrocardiograms. Heart. 1920;7:353-370.",
    fields: [
      { id: "qt", label: "QT interval (ms)", step: "1" },
      { id: "hr", label: "Heart rate (/min)", step: "1" }
    ],
    compute: function (v) {
      if (v.qt == null || v.hr == null) return null;
      var rr = 60 / v.hr;
      var qtc = v.qt / Math.sqrt(rr);
      return { headline: ["QTc (Bazett)", qtc.toFixed(0) + " ms"], lines: ["Bazett over-corrects at high heart rates and under-corrects at low rates; compare with Fridericia when the rate is extreme."] };
    } },
  { id: "qtc-fridericia", group: "cardiovascular", name: "QTc — Fridericia", blurb: "Corrected QT by the Fridericia formula",
    formula: "QTc = QT ÷ ∛RR, RR (s) = 60 ÷ HR",
    source: "Fridericia LS. Die Systolendauer im Elektrokardiogramm bei normalen Menschen und bei Herzkranken. Acta Med Scand. 1920;53:469-486.",
    fields: [
      { id: "qt", label: "QT interval (ms)", step: "1" },
      { id: "hr", label: "Heart rate (/min)", step: "1" }
    ],
    compute: function (v) {
      if (v.qt == null || v.hr == null) return null;
      var rr = 60 / v.hr;
      var qtc = v.qt / Math.pow(rr, 1 / 3);
      return { headline: ["QTc (Fridericia)", qtc.toFixed(0) + " ms"], lines: ["Often preferred over Bazett at high heart rates."] };
    } },
  { id: "qtc-hodges", group: "cardiovascular", name: "QTc — Hodges", blurb: "Corrected QT by the Hodges linear formula",
    formula: "QTc = QT + 1.75 × (HR − 60)",
    source: "Hodges M, Salerno D, Erlien D. Bazett's QT correction reviewed: evidence that a linear QT correction for heart rate is better. J Am Coll Cardiol. 1983;1(2):694 (abstract).",
    fields: [
      { id: "qt", label: "QT interval (ms)", step: "1" },
      { id: "hr", label: "Heart rate (/min)", step: "1" }
    ],
    compute: function (v) {
      if (v.qt == null || v.hr == null) return null;
      var qtc = v.qt + 1.75 * (v.hr - 60);
      return { headline: ["QTc (Hodges)", qtc.toFixed(0) + " ms"], lines: ["Linear correction; QT in ms and HR in beats/min."] };
    } },
  { id: "svri", group: "cardiovascular", name: "SVR Index (SVRI)", blurb: "Indexed systemic vascular resistance",
    formula: "SVRI = (MAP − CVP) × 80 ÷ CI",
    source: "Method note: SVRI = 80 x (MAP - CVP) / cardiac index - definitional haemodynamic formula (80 converts to dyn.s/cm5).",
    fields: [
      { id: "map", label: "MAP (mmHg)", step: "1" },
      { id: "cvp", label: "CVP (mmHg)", step: "1" },
      { id: "ci", label: "Cardiac index (L/min/m²)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.map == null || v.cvp == null || v.ci == null) return null;
      var svri = (v.map - v.cvp) * 80 / v.ci;
      return { headline: ["SVRI", svri.toFixed(0) + " dyn·s/cm⁵/m²"], lines: ["Typical range approximately 800–1600 dyn·s/cm⁵/m² (approximate; varies with age and source)."] };
    } },
  { id: "pvri", group: "cardiovascular", name: "PVR Index (PVRI)", blurb: "Indexed pulmonary vascular resistance",
    formula: "PVRI = (mPAP − PAWP) ÷ CI",
    source: "Method note: PVRI = 80 x (mean PAP - PAOP) / cardiac index; result in dyn.s/cm5/m2 (Wood units x 80) - definitional haemodynamic formula.",
    fields: [
      { id: "mpap", label: "Mean pulmonary artery pressure (mmHg)", step: "1" },
      { id: "pawp", label: "PA wedge pressure / left atrial pressure (mmHg)", step: "1" },
      { id: "ci", label: "Cardiac index (L/min/m²)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.mpap == null || v.pawp == null || v.ci == null) return null;
      var pvri = (v.mpap - v.pawp) / v.ci;
      return { headline: ["PVRI", pvri.toFixed(2) + " Wood units·m²"], lines: ["Typical PVRI <3 Wood units·m²."] };
    } },
  { id: "pulse-pressure", group: "cardiovascular", name: "Pulse Pressure", blurb: "Pulse pressure and its fraction of systolic pressure",
    formula: "PP = SBP − DBP",
    source: "Method note: pulse pressure = SBP - DBP - arithmetic identity.",
    fields: [
      { id: "sbp", label: "Systolic BP (mmHg)", step: "1" },
      { id: "dbp", label: "Diastolic BP (mmHg)", step: "1" }
    ],
    compute: function (v) {
      if (v.sbp == null || v.dbp == null) return null;
      var pp = v.sbp - v.dbp;
      return { headline: ["Pulse pressure", pp.toFixed(0) + " mmHg"], lines: ["PP ÷ SBP = " + (pp / v.sbp).toFixed(2) + " — a narrow fraction can accompany low stroke volume; a wide pulse pressure suggests runoff or vasodilation. Interpret in context."] };
    } },
  { id: "vis", group: "cardiovascular", name: "Vasoactive-Inotropic Score (VIS)", blurb: "Quantifies cardiovascular support intensity",
    formula: "VIS = dopamine + dobutamine + 100 × epinephrine + 100 × norepinephrine + 10 × milrinone + 10000 × vasopressin",
    source: "Gaies MG et al. Vasoactive-inotropic score as a predictor of morbidity and mortality in infants after cardiopulmonary bypass. Pediatr Crit Care Med. 2010;11(2):234-238.",
    fields: [
      { id: "dopamine", label: "Dopamine (mcg/kg/min)", step: "0.1", hint: "Leave blank if not running (counts as 0)." },
      { id: "dobutamine", label: "Dobutamine (mcg/kg/min)", step: "0.1", hint: "Leave blank if not running (counts as 0)." },
      { id: "epinephrine", label: "Epinephrine (mcg/kg/min)", step: "0.01", hint: "Leave blank if not running (counts as 0)." },
      { id: "norepinephrine", label: "Norepinephrine (mcg/kg/min)", step: "0.01", hint: "Leave blank if not running (counts as 0)." },
      { id: "milrinone", label: "Milrinone (mcg/kg/min)", step: "0.01", hint: "Leave blank if not running (counts as 0)." },
      { id: "vasopressin", label: "Vasopressin (units/kg/min)", step: "0.0001", hint: "Leave blank if not running (counts as 0)." }
    ],
    compute: function (v) {
      var vis = (v.dopamine || 0) + (v.dobutamine || 0) + 100 * (v.epinephrine || 0) + 100 * (v.norepinephrine || 0) + 10 * (v.milrinone || 0) + 10000 * (v.vasopressin || 0);
      return { headline: ["VIS", vis.toFixed(1)], lines: ["Gaies 2010 formula; all catecholamine/inodilator doses in mcg/kg/min, vasopressin in units/kg/min. Blank fields count as 0."] };
    } },
  { id: "bsa", group: "cardiovascular", name: "Body Surface Area (BSA)", blurb: "Mosteller and Haycock formulas",
    formula: "Mosteller: BSA = √(height cm × weight kg ÷ 3600); Haycock: BSA = 0.024265 × H^0.3964 × W^0.5378",
    source: "Mosteller RD. Simplified calculation of body-surface area. N Engl J Med. 1987;317(17):1098; Haycock GB et al. Geometric method for measuring body surface area. J Pediatr. 1978;93(1):62-66.",
    fields: [
      { id: "height", label: "Height (cm)", step: "0.1" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.height == null || v.weight == null) return null;
      var most = Math.sqrt(v.height * v.weight / 3600);
      var hay = 0.024265 * Math.pow(v.height, 0.3964) * Math.pow(v.weight, 0.5378);
      return { headline: ["BSA (Mosteller)", most.toFixed(3) + " m²"], lines: ["Haycock BSA = " + hay.toFixed(3) + " m²."] };
    } },
  { id: "cardiac-index", group: "cardiovascular", name: "Cardiac Index & Stroke Volume Index", blurb: "CI from cardiac output, plus SVI",
    formula: "CI = CO ÷ BSA; SVI = CI × 1000 ÷ HR",
    source: "Method note: cardiac index = cardiac output / BSA, with BSA by Mosteller RD. N Engl J Med. 1987;317(17):1098.",
    fields: [
      { id: "co", label: "Cardiac output (L/min)", step: "0.1" },
      { id: "bsa", label: "BSA (m²) — or leave blank and give height + weight", step: "0.01" },
      { id: "height", label: "Height (cm)", step: "0.1" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
      { id: "hr", label: "Heart rate (/min) — for SVI", step: "1" }
    ],
    compute: function (v) {
      if (v.co == null) return null;
      var bsa = v.bsa;
      if (bsa == null) {
        if (v.height == null || v.weight == null) return null;
        bsa = Math.sqrt(v.height * v.weight / 3600);
      }
      var ci = v.co / bsa;
      var lines = ["BSA used = " + bsa.toFixed(3) + " m²" + (v.bsa == null ? " (Mosteller)." : ".")];
      if (v.hr != null) lines.push("Stroke volume index = " + (ci * 1000 / v.hr).toFixed(1) + " mL/beat/m².");
      return { headline: ["Cardiac index", ci.toFixed(2) + " L/min/m²"], lines: lines };
    } },
  { id: "shortening-fraction", group: "cardiovascular", name: "Shortening Fraction (Echo)", blurb: "Left ventricular shortening fraction from M-mode dimensions",
    formula: "SF = (LVIDd − LVIDs) ÷ LVIDd × 100%",
    source: "Method note: shortening fraction = (LVIDd - LVIDs) / LVIDd - definitional echocardiographic measurement; normal range per American Society of Echocardiography paediatric guidance.",
    fields: [
      { id: "lvidd", label: "LVIDd (cm)", step: "0.01" },
      { id: "lvids", label: "LVIDs (cm)", step: "0.01" }
    ],
    compute: function (v) {
      if (v.lvidd == null || v.lvids == null) return null;
      var sf = (v.lvidd - v.lvids) / v.lvidd * 100;
      return { headline: ["Shortening fraction", sf.toFixed(1) + "%"], lines: ["Normal approximately 28–44%."] };
    } },
  { id: "dose-to-rate", group: "infusions", name: "Dose → Infusion Rate", blurb: "Convert a weight-based dose to mL/h",
    formula: "Rate (mL/h) = dose per hour × weight ÷ concentration",
    source: "Method note: dose-to-rate is a unit conversion (dose x weight x 60 / concentration); no primary citation - arithmetic identity.",
    fields: [
      { id: "dose", label: "Dose (per kg, in the selected unit)", step: "0.001" },
      { id: "doseUnit", label: "Dose unit", type: "select", options: [["mcg/kg/min", "mcg/kg/min"], ["mg/kg/min", "mg/kg/min"], ["mg/kg/h", "mg/kg/h"], ["mcg/kg/h", "mcg/kg/h"], ["units/kg/h", "units/kg/h"]], def: "mcg/kg/min" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
      { id: "conc", label: "Concentration value", step: "0.001" },
      { id: "concUnit", label: "Concentration unit", type: "select", options: [["mcg/mL", "mcg/mL"], ["mg/mL", "mg/mL"], ["units/mL", "units/mL"]], def: "mg/mL" }
    ],
    compute: function (v) {
      if (v.dose == null || v.weight == null || v.conc == null) return null;
      var doseSub = v.doseUnit.indexOf("mcg") === 0 ? "mcg" : (v.doseUnit.indexOf("mg") === 0 ? "mg" : "units");
      var concSub = v.concUnit.indexOf("mcg") === 0 ? "mcg" : (v.concUnit.indexOf("mg") === 0 ? "mg" : "units");
      if (doseSub !== concSub) return { lines: ["Warning: dose substance unit (" + doseSub + ") does not match concentration substance unit (" + concSub + ") — convert the concentration first; no rate calculated."] };
      var perHour = v.doseUnit.indexOf("/min") >= 0 ? v.dose * 60 : v.dose;
      var rate = perHour * v.weight / v.conc;
      return { headline: ["Infusion rate", rate.toFixed(2) + " mL/h"], lines: ["Dose = " + perHour + " " + doseSub + "/kg/h × " + v.weight + " kg ÷ " + v.conc + " " + v.concUnit + "."] };
    } },
  { id: "rate-to-dose", group: "infusions", name: "Infusion Rate → Dose", blurb: "Back-calculate the dose from a running rate",
    formula: "Dose = rate × concentration ÷ weight (then converted to the selected per-kg unit)",
    source: "Method note: rate-to-dose is a unit conversion (rate x concentration / weight / 60); no primary citation - arithmetic identity.",
    fields: [
      { id: "rate", label: "Infusion rate (mL/h)", step: "0.1" },
      { id: "conc", label: "Concentration value", step: "0.001" },
      { id: "concUnit", label: "Concentration unit", type: "select", options: [["mcg/mL", "mcg/mL"], ["mg/mL", "mg/mL"], ["units/mL", "units/mL"]], def: "mg/mL" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
      { id: "doseUnit", label: "Report dose as", type: "select", options: [["mcg/kg/min", "mcg/kg/min"], ["mg/kg/min", "mg/kg/min"], ["mg/kg/h", "mg/kg/h"], ["mcg/kg/h", "mcg/kg/h"], ["units/kg/h", "units/kg/h"]], def: "mcg/kg/min" }
    ],
    compute: function (v) {
      if (v.rate == null || v.conc == null || v.weight == null) return null;
      var doseSub = v.doseUnit.indexOf("mcg") === 0 ? "mcg" : (v.doseUnit.indexOf("mg") === 0 ? "mg" : "units");
      var concSub = v.concUnit.indexOf("mcg") === 0 ? "mcg" : (v.concUnit.indexOf("mg") === 0 ? "mg" : "units");
      if (doseSub !== concSub) return { lines: ["Warning: concentration substance unit (" + concSub + ") does not match the requested dose substance unit (" + doseSub + ") — no dose calculated."] };
      var perKgHour = v.rate * v.conc / v.weight;
      var dose = v.doseUnit.indexOf("/min") >= 0 ? perKgHour / 60 : perKgHour;
      return { headline: ["Dose", dose.toFixed(3) + " " + v.doseUnit], lines: ["Total delivery = " + (v.rate * v.conc) + " " + concSub + "/h."] };
    } },
  { id: "dose-volume", group: "infusions", name: "Dose Volume (Draw-Up)", blurb: "Total dose and volume to draw up for a bolus",
    formula: "Total dose = dose (mg/kg) × weight; volume = total dose ÷ concentration",
    source: "Method note: volume = dose x weight / concentration - arithmetic identity.",
    fields: [
      { id: "dose", label: "Dose (mg/kg)", step: "0.01" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
      { id: "conc", label: "Concentration (mg/mL)", step: "0.01" }
    ],
    compute: function (v) {
      if (v.dose == null || v.weight == null || v.conc == null) return null;
      var total = v.dose * v.weight;
      return { headline: ["Volume to draw up", (total / v.conc).toFixed(2) + " mL"], lines: ["Total dose = " + total.toFixed(2) + " mg."] };
    } },
  { id: "dilution", group: "infusions", name: "Dilution (C1V1 = C2V2)", blurb: "Stock and diluent volumes for a target concentration",
    formula: "V1 = C2 × V2 ÷ C1; diluent = V2 − V1",
    source: "Method note: C1V1 = C2V2 dilution identity - arithmetic identity.",
    fields: [
      { id: "c1", label: "Stock concentration (same unit as target)", step: "0.01" },
      { id: "c2", label: "Target concentration (same unit as stock)", step: "0.01" },
      { id: "v2", label: "Final volume (mL)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.c1 == null || v.c2 == null || v.v2 == null) return null;
      var v1 = v.c2 * v.v2 / v.c1;
      var lines = ["Diluent volume = " + (v.v2 - v1).toFixed(2) + " mL."];
      if (v.c2 > v.c1) lines.push("Warning: target concentration is higher than the stock — this dilution is not possible.");
      return { headline: ["Stock volume", v1.toFixed(2) + " mL"], lines: lines };
    } },
  { id: "gir", group: "infusions", name: "Glucose Infusion Rate (GIR)", blurb: "Glucose delivery from a dextrose infusion",
    formula: "GIR (mg/kg/min) = (dextrose % × rate mL/h) ÷ (6 × weight kg)",
    source: "Method note: glucose infusion rate = dextrose % x rate / (6 x weight) - derived unit conversion (mg/kg/min); arithmetic identity.",
    fields: [
      { id: "dextrose", label: "Dextrose concentration (%)", step: "0.5" },
      { id: "rate", label: "Infusion rate (mL/h)", step: "0.1" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.dextrose == null || v.rate == null || v.weight == null) return null;
      var gir = (v.dextrose * v.rate) / (6 * v.weight);
      var gPerDay = v.dextrose / 100 * v.rate * 24;
      return { headline: ["GIR", gir.toFixed(2) + " mg/kg/min"], lines: ["Glucose delivered = " + gPerDay.toFixed(1) + " g/day."] };
    } },
  { id: "insulin-rate", group: "infusions", name: "Insulin Rate → Dose", blurb: "Units per hour and per kg from a running insulin infusion",
    formula: "Units/h = concentration (units/mL) × rate (mL/h); per kg = units/h ÷ weight",
    source: "Method note: insulin rate conversion is a unit conversion (units/h from dose and concentration); arithmetic identity.",
    fields: [
      { id: "conc", label: "Insulin concentration (units/mL)", step: "0.01" },
      { id: "rate", label: "Infusion rate (mL/h)", step: "0.1" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.conc == null || v.rate == null) return null;
      var unitsH = v.conc * v.rate;
      var lines = [];
      if (v.weight != null) lines.push("Dose = " + (unitsH / v.weight).toFixed(3) + " units/kg/h.");
      return { headline: ["Insulin delivery", unitsH.toFixed(2) + " units/h"], lines: lines };
    } },
  { id: "insulin-dose-to-rate", group: "infusions", name: "Insulin Dose → Rate", blurb: "mL/h for a target insulin dose",
    formula: "Rate (mL/h) = target (units/kg/h) × weight ÷ concentration (units/mL)",
    source: "Method note: insulin dose-to-rate is a unit conversion; arithmetic identity.",
    fields: [
      { id: "dose", label: "Target dose (units/kg/h)", step: "0.01" },
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
      { id: "conc", label: "Insulin concentration (units/mL)", step: "0.01" }
    ],
    compute: function (v) {
      if (v.dose == null || v.weight == null || v.conc == null) return null;
      var rate = v.dose * v.weight / v.conc;
      return { headline: ["Infusion rate", rate.toFixed(2) + " mL/h"], lines: ["Total insulin = " + (v.dose * v.weight).toFixed(2) + " units/h."] };
    } },
  { id: "percent-solution", group: "infusions", name: "Percent Solution Converter", blurb: "Convert a % solution to mg/mL and g/L",
    formula: "1% = 1 g per 100 mL = 10 mg/mL = 10 g/L",
    source: "Method note: % w/v means grams of solute per 100 mL of solution - pharmaceutical definition.",
    fields: [
      { id: "pct", label: "Concentration (%)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.pct == null) return null;
      return { headline: [v.pct + "% solution", (v.pct * 10) + " mg/mL"], lines: ["Equivalent to " + (v.pct * 10) + " g/L."] };
    } },
  { id: "rule-of-six", group: "infusions", name: "Rule of Six", blurb: "Classic paediatric infusion preparation shortcut",
    formula: "mcg/kg/min drugs: 6 × weight × dose = mg in 100 mL, then mL/h = dose numerically; mg/kg/h drugs: 0.6 × weight × dose = mg in 100 mL",
    source: "Method note: the 'rule of six' (6 x weight in kg = mg of drug in 50 mL, run at 1 mL/h = 1 unit dose) is a historical bedside preparation convention; no primary paper - verify concentration against local formulary.",
    fields: [
      { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
      { id: "dose", label: "Dose (mcg/kg/min)", step: "0.01" },
      { id: "dose2", label: "Alternative dose (mg/kg/h) — optional", step: "0.01" }
    ],
    compute: function (v) {
      if (v.weight == null || v.dose == null) return null;
      var mg = 6 * v.weight * v.dose;
      var lines = ["Add " + mg.toFixed(1) + " mg to 100 mL; then the rate in mL/h equals the dose in mcg/kg/min numerically."];
      if (v.dose2 != null) lines.push("For a mg/kg/h drug at " + v.dose2 + " mg/kg/h: add " + (0.6 * v.weight * v.dose2).toFixed(1) + " mg to 100 mL; then mL/h equals the dose numerically.");
      else lines.push("For mg/kg/h drugs the multiplier is 0.6 × weight × dose (mg per 100 mL).");
      lines.push("Verify with a standard concentration and local policy — many centres now prefer standardised concentrations over the rule of six.");
      return { headline: ["Amount to add", mg.toFixed(1) + " mg per 100 mL"], lines: lines };
    } },
  { id: "conc-builder", group: "infusions", name: "Concentration Builder", blurb: "Concentration from an amount in a volume",
    formula: "Concentration = amount ÷ volume",
    source: "Method note: concentration builder is mass/volume arithmetic; arithmetic identity.",
    fields: [
      { id: "amount", label: "Amount (mg)", step: "0.1" },
      { id: "volume", label: "Volume (mL)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.amount == null || v.volume == null) return null;
      var mgml = v.amount / v.volume;
      return { headline: ["Concentration", mgml.toFixed(3) + " mg/mL"], lines: ["Equivalent to " + (mgml * 1000).toFixed(0) + " mcg/mL."] };
    } },
  { id: "total-dose-time", group: "infusions", name: "Total Dose Over Time", blurb: "Cumulative dose delivered by an infusion",
    formula: "Total = rate × concentration × hours",
    source: "Method note: total dose over time = rate x concentration x time / weight - arithmetic identity.",
    fields: [
      { id: "rate", label: "Infusion rate (mL/h)", step: "0.1" },
      { id: "conc", label: "Concentration (mg/mL)", step: "0.01" },
      { id: "hours", label: "Duration (h)", step: "0.1" },
      { id: "weight", label: "Weight (kg) — optional", step: "0.1", prefill: "weight" }
    ],
    compute: function (v) {
      if (v.rate == null || v.conc == null || v.hours == null) return null;
      var total = v.rate * v.conc * v.hours;
      var lines = [];
      if (v.weight != null) lines.push("Weight-indexed total = " + (total / v.weight).toFixed(2) + " mg/kg.");
      return { headline: ["Total dose", total.toFixed(1) + " mg"], lines: lines };
    } },
  { id: "drip-rate", group: "infusions", name: "Drip Rate", blurb: "Drops per minute from mL/h and giving-set drop factor",
    formula: "Drops/min = rate (mL/h) × drop factor (gtt/mL) ÷ 60",
    source: "Method note: drip rate = volume x drop factor / time - arithmetic identity.",
    fields: [
      { id: "rate", label: "Infusion rate (mL/h)", step: "0.1" },
      { id: "factor", label: "Drop factor (gtt/mL)", type: "select", options: [["15", "15 gtt/mL"], ["20", "20 gtt/mL"], ["60", "60 gtt/mL (microdrip)"]], def: "60" }
    ],
    compute: function (v) {
      if (v.rate == null) return null;
      var gtt = v.rate * Number(v.factor) / 60;
      return { headline: ["Drip rate", gtt.toFixed(1) + " drops/min"], lines: ["Drop factor " + v.factor + " gtt/mL."] };
    } },
  { id: "electrolyte-converter", group: "infusions", name: "Electrolyte Unit Converter", blurb: "Convert between mg, mmol and mEq for common electrolytes",
    formula: "mmol = mg ÷ atomic weight; mEq = mmol × valence",
    source: "Method note: mEq conversion uses atomic weight / valence (Na 23/1, K 39.1/1, Cl 35.5/1, Ca 40/2, Mg 24.3/2) - definitional chemistry.",
    fields: [
      { id: "substance", label: "Substance", type: "select", options: [["sodium", "Sodium (Na)"], ["potassium", "Potassium (K)"], ["chloride", "Chloride (Cl)"], ["calcium", "Calcium (Ca)"], ["magnesium", "Magnesium (Mg)"]], def: "sodium" },
      { id: "amount", label: "Amount", step: "0.01" },
      { id: "fromUnit", label: "Amount is in", type: "select", options: [["mg", "mg"], ["mmol", "mmol"], ["mEq", "mEq"]], def: "mg" }
    ],
    compute: function (v) {
      if (v.amount == null) return null;
      var table = { sodium: [23, 1, "Sodium"], potassium: [39.1, 1, "Potassium"], chloride: [35.5, 1, "Chloride"], calcium: [40, 2, "Calcium"], magnesium: [24.3, 2, "Magnesium"] };
      var t = table[v.substance];
      var mmol = v.fromUnit === "mg" ? v.amount / t[0] : (v.fromUnit === "mEq" ? v.amount / t[1] : v.amount);
      var mg = mmol * t[0];
      var meq = mmol * t[1];
      return { headline: [t[2], mmol.toFixed(3) + " mmol"], lines: ["= " + mg.toFixed(2) + " mg", "= " + meq.toFixed(3) + " mEq (valence " + t[1] + ", atomic weight " + t[0] + ")."] };
    } },
  { id: "steroid-equivalence", group: "infusions", name: "Steroid Equivalence", blurb: "Equivalent glucocorticoid doses",
    formula: "Equivalent doses: hydrocortisone 20 mg = prednisolone 5 mg = methylprednisolone 4 mg = dexamethasone 0.75 mg",
    source: "Method note: conventional glucocorticoid equivalence table (hydrocortisone 20 mg = prednisolone 5 mg = methylprednisolone 4 mg = dexamethasone 0.75 mg, anti-inflammatory potency); verify against local formulary - no single originating paper.",
    fields: [
      { id: "drug", label: "Drug given", type: "select", options: [["hydrocortisone", "Hydrocortisone"], ["prednisolone", "Prednisolone"], ["methylprednisolone", "Methylprednisolone"], ["dexamethasone", "Dexamethasone"]], def: "hydrocortisone" },
      { id: "amount", label: "Amount (mg)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.amount == null) return null;
      var eq = { hydrocortisone: 20, prednisolone: 5, methylprednisolone: 4, dexamethasone: 0.75 };
      var names = { hydrocortisone: "Hydrocortisone", prednisolone: "Prednisolone", methylprednisolone: "Methylprednisolone", dexamethasone: "Dexamethasone" };
      var hcEq = v.amount * 20 / eq[v.drug];
      var lines = ["Hydrocortisone-equivalent = " + hcEq.toFixed(2) + " mg."];
      for (var k in eq) {
        if (k !== v.drug) lines.push(names[k] + " equivalent = " + (hcEq * eq[k] / 20).toFixed(2) + " mg.");
      }
      lines.push("Equivalences reflect anti-inflammatory potency only; mineralocorticoid effect and duration of action differ.");
      return { headline: [names[v.drug] + " " + v.amount + " mg", "HC-equivalent " + hcEq.toFixed(2) + " mg"], lines: lines };
    } },
  { id: "opioid-conversion", group: "infusions", name: "Opioid Conversion (Approximate)", blurb: "Equianalgesic equivalents relative to IV morphine",
    formula: "IV morphine 10 mg = PO morphine 30 mg = IV fentanyl 0.1 mg = PO oxycodone 20 mg = IV hydromorphone 1.5 mg",
    source: "Method note: approximate equianalgesic opioid conversion table; ratios vary between references and patients - verify against local formulary before prescribing.",
    fields: [
      { id: "drug", label: "Drug and route given", type: "select", options: [["iv_morphine", "IV morphine"], ["po_morphine", "PO morphine"], ["iv_fentanyl", "IV fentanyl"], ["po_oxycodone", "PO oxycodone"], ["iv_hydromorphone", "IV hydromorphone"]], def: "iv_morphine" },
      { id: "amount", label: "Amount (mg)", step: "0.01" }
    ],
    compute: function (v) {
      if (v.amount == null) return null;
      var eq = { iv_morphine: 10, po_morphine: 30, iv_fentanyl: 0.1, po_oxycodone: 20, iv_hydromorphone: 1.5 };
      var names = { iv_morphine: "IV morphine", po_morphine: "PO morphine", iv_fentanyl: "IV fentanyl", po_oxycodone: "PO oxycodone", iv_hydromorphone: "IV hydromorphone" };
      var ivMorph = v.amount / eq[v.drug] * 10;
      var lines = [];
      for (var k in eq) {
        if (k !== v.drug) lines.push(names[k] + " equivalent ≈ " + (ivMorph / 10 * eq[k]).toFixed(3) + " mg.");
      }
      lines.push("CAUTION: equianalgesic figures are approximate. Reduce the starting dose for incomplete cross-tolerance, organ dysfunction and frailty, and verify with local guidance before prescribing.");
      return { headline: ["IV morphine equivalent", ivMorph.toFixed(2) + " mg"], lines: lines };
    } },
  { id: "benzo-conversion", group: "infusions", name: "Benzodiazepine Conversion (Approximate)", blurb: "Equivalent IV benzodiazepine doses",
    formula: "IV midazolam 2.5 mg ≈ IV lorazepam 1 mg ≈ IV diazepam 5 mg",
    source: "Method note: approximate benzodiazepine equivalence table; ratios vary between references - verify against local formulary.",
    fields: [
      { id: "drug", label: "Drug given (IV)", type: "select", options: [["midazolam", "Midazolam IV"], ["lorazepam", "Lorazepam IV"], ["diazepam", "Diazepam IV"]], def: "midazolam" },
      { id: "amount", label: "Amount (mg)", step: "0.1" }
    ],
    compute: function (v) {
      if (v.amount == null) return null;
      var eq = { midazolam: 2.5, lorazepam: 1, diazepam: 5 };
      var names = { midazolam: "Midazolam IV", lorazepam: "Lorazepam IV", diazepam: "Diazepam IV" };
      var base = v.amount / eq[v.drug];
      var lines = [];
      for (var k in eq) {
        if (k !== v.drug) lines.push(names[k] + " equivalent ≈ " + (base * eq[k]).toFixed(2) + " mg.");
      }
      lines.push("Caution: equivalences are approximate and context-dependent (indication, tolerance, organ function) — verify with local guidance.");
      return { headline: [names[v.drug] + " " + v.amount + " mg", "see equivalents"], lines: lines };
    } },
  { id: "insulin-sensitivity", group: "infusions", name: "Insulin Sensitivity Factor (ISF)", blurb: "Correction factor from total daily insulin dose",
    formula: "ISF = 1800 ÷ TDD (mg/dL per unit) or 100 ÷ TDD (mmol/L per unit)",
    source: "Method note: empirical insulin sensitivity rules - correction factor approx. 1800 / total daily dose (mg/dL) or 100 / total daily dose (mmol/L) for rapid-acting analogues; empirical rule, not trial-derived.",
    fields: [
      { id: "tdd", label: "Total daily insulin dose (units)", step: "0.5" }
    ],
    compute: function (v) {
      if (v.tdd == null) return null;
      return { headline: ["ISF", (100 / v.tdd).toFixed(1) + " mmol/L per unit"], lines: ["ISF = " + (1800 / v.tdd).toFixed(0) + " mg/dL per unit (1800 rule).", "Verify against the child's actual response and local diabetes-team guidance — paediatric ISF is individualised."] };
    } },
  { id: "carb-ratio", group: "infusions", name: "Insulin-to-Carb Ratio (ICR)", blurb: "Grams of carbohydrate covered by 1 unit of insulin",
    formula: "ICR = 500 ÷ TDD (grams per unit)",
    source: "Method note: empirical carb-ratio rule - grams of carbohydrate covered by 1 unit approx. 500 / total daily dose (rapid-acting insulin); empirical rule, not trial-derived.",
    fields: [
      { id: "tdd", label: "Total daily insulin dose (units)", step: "0.5" }
    ],
    compute: function (v) {
      if (v.tdd == null) return null;
      return { headline: ["ICR", "1 unit per " + (500 / v.tdd).toFixed(0) + " g carbohydrate"], lines: ["500 rule. Some centres use the 450 or 300 rule in younger children — follow the child's diabetes-team plan."] };
    } }
  ];
  global.LIB_CALCS = (global.LIB_CALCS || []).concat(ENTRIES);
  if (typeof module !== "undefined" && module.exports) module.exports = ENTRIES;
})(typeof window !== "undefined" ? window : globalThis);
