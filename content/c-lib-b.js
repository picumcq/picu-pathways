/* PICU Pathways — calculator library: Fluids & Electrolytes, Renal, Acid–Base, Neuro */
(function (global) {
  "use strict";

  function r(x, dp) {
    var f = Math.pow(10, dp == null ? 1 : dp);
    return String(Math.round(x * f) / f);
  }
  function hsDay(w) {
    if (w <= 10) return w * 100;
    if (w <= 20) return 1000 + (w - 10) * 50;
    return 1500 + (w - 20) * 20;
  }
  function hsHour(w) {
    if (w <= 10) return w * 4;
    if (w <= 20) return 40 + (w - 10) * 2;
    return 60 + (w - 20) * 1;
  }
  var TBW_OPTS = [["0.75", "Neonate (0.75)"], ["0.7", "Infant (0.7)"], ["0.6", "Child (0.6)"], ["0.55", "Adolescent (0.55)"]];
  var GLU_OPTS = [["mgdl", "mg/dL"], ["mmol", "mmol/L"]];

  var ENTRIES = [
    /* ================= FLUIDS & ELECTROLYTES ================= */
    { id: "fluid-deficit", group: "fluids", name: "Fluid Deficit", blurb: "Deficit (mL) from weight and estimated % dehydration.",
      formula: "Deficit (mL) = weight (kg) x dehydration (%) x 10",
      source: "Method note: deficit (mL) = weight x % dehydration x 10 - definitional (1% dehydration = 10 mL/kg). Maintenance component: Holliday MA, Segar WE. Pediatrics. 1957;19(4):823-832.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "pct", label: "Dehydration (%)", step: "0.5", hint: "Clinical estimate, e.g. 5 or 10" }
      ],
      compute: function (v) {
        if (v.weight == null || v.pct == null) return null;
        var d = v.weight * v.pct * 10;
        return { headline: ["Fluid deficit", r(d, 0) + " mL"], lines: ["Deficit = " + r(v.weight, 2) + " kg x " + r(v.pct, 1) + "% x 10 = " + r(d, 0) + " mL (" + r(d / 1000, 2) + " L).", "Replace deficit plus maintenance, minus any bolus already given; reassess perfusion and weight frequently."] };
      } },
    { id: "fluid-plan", group: "fluids", name: "Rehydration Plan (Deficit + Maintenance)", blurb: "Remaining volume and hourly rate over 24 or 48 hours.",
      formula: "Remaining = deficit + maintenance (Holliday-Segar per day x hours/24) - bolus given; rate = remaining / hours",
      source: "Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(4):823-832.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "pct", label: "Dehydration (%)", step: "0.5" },
        { id: "bolus", label: "Bolus already given (mL)", step: "10" },
        { id: "hours", label: "Replace over", type: "select", options: [["24", "24 hours"], ["48", "48 hours"]], def: "24" }
      ],
      compute: function (v) {
        if (v.weight == null || v.pct == null) return null;
        var hrs = Number(v.hours || "24");
        var bolus = v.bolus == null ? 0 : v.bolus;
        var deficit = v.weight * v.pct * 10;
        var maint = hsDay(v.weight) * hrs / 24;
        var remaining = deficit + maint - bolus;
        var rate = remaining / hrs;
        return { headline: ["Infusion rate", r(rate, 1) + " mL/h"], lines: ["Deficit: " + r(deficit, 0) + " mL. Maintenance over " + hrs + " h: " + r(maint, 0) + " mL (Holliday-Segar " + r(hsDay(v.weight), 0) + " mL/day).", "Bolus already given: " + r(bolus, 0) + " mL. Remaining volume: " + r(remaining, 0) + " mL over " + hrs + " h.", remaining < 0 ? "Bolus given already exceeds deficit + maintenance for this period - review the plan." : "Add ongoing losses separately and reassess at least every 4-6 h."] };
      } },
    { id: "sodium-deficit", group: "fluids", name: "Sodium Deficit", blurb: "Total mmol of Na+ needed to reach a target serum sodium.",
      formula: "Na+ deficit (mmol) = (target Na - measured Na) x TBW factor x weight (kg)",
      source: "Adrogue HJ, Madias NE. Hyponatremia. N Engl J Med. 2000;342(21):1581-1589.",
      fields: [
        { id: "target", label: "Target Na+ (mmol/L)", step: "1" },
        { id: "measured", label: "Measured Na+ (mmol/L)", step: "1" },
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "factor", label: "TBW factor", type: "select", options: TBW_OPTS, def: "0.6" }
      ],
      compute: function (v) {
        if (v.target == null || v.measured == null || v.weight == null) return null;
        var f = Number(v.factor || "0.6");
        var mmol = (v.target - v.measured) * f * v.weight;
        return { headline: ["Na+ required", r(mmol, 0) + " mmol"], lines: ["TBW = " + r(f * v.weight, 1) + " L (factor " + f + " x " + r(v.weight, 2) + " kg).", "Correct over 24-48 h, not as a bolus; limit the rise in chronic hyponatraemia and recheck Na+ frequently."] };
      } },
    { id: "free-water-deficit", group: "fluids", name: "Free Water Deficit", blurb: "Litres of free water needed to normalise hypernatraemia.",
      formula: "Free water deficit (L) = weight (kg) x TBW factor x (serum Na / 140 - 1)",
      source: "Adrogue HJ, Madias NE. Hypernatremia. N Engl J Med. 2000;342(20):1493-1499.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "factor", label: "TBW factor", type: "select", options: TBW_OPTS, def: "0.6" },
        { id: "na", label: "Serum Na+ (mmol/L)", step: "1" }
      ],
      compute: function (v) {
        if (v.weight == null || v.na == null) return null;
        var f = Number(v.factor || "0.6");
        var litres = v.weight * f * (v.na / 140 - 1);
        return { headline: ["Free water deficit", r(litres, 2) + " L"], lines: ["TBW = " + r(f * v.weight, 1) + " L. Deficit = TBW x (Na/140 - 1).", "Replace slowly: aim to lower Na+ by no more than about 10-12 mmol/L per 24 h in chronic hypernatraemia; add maintenance and ongoing losses."] };
      } },
    { id: "na-adrogue", group: "fluids", name: "Adrogue-Madias Sodium Change", blurb: "Predicted change in serum Na+ per litre of infusate, and for a planned volume.",
      formula: "Change in serum Na per litre = (infusate Na - serum Na) / (TBW + 1); TBW = weight x TBW factor",
      source: "Adrogue HJ, Madias NE. Hyponatremia. N Engl J Med. 2000;342(21):1581-1589.",
      fields: [
        { id: "na", label: "Serum Na+ (mmol/L)", step: "1" },
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "factor", label: "TBW factor", type: "select", options: TBW_OPTS, def: "0.6" },
        { id: "infusate", label: "Infusate", type: "select", options: [["0", "D5W (0 mmol/L)"], ["77", "0.45% saline (77 mmol/L)"], ["154", "0.9% saline (154 mmol/L)"], ["513", "3% saline (513 mmol/L)"]], def: "154" },
        { id: "volume", label: "Volume to give (L)", step: "0.1" }
      ],
      compute: function (v) {
        if (v.na == null || v.weight == null || v.volume == null) return null;
        var f = Number(v.factor || "0.6");
        var inf = Number(v.infusate || "154");
        var tbw = f * v.weight;
        var perL = (inf - v.na) / (tbw + 1);
        var total = perL * v.volume;
        return { headline: ["Expected change in Na+", (total >= 0 ? "+" : "") + r(total, 1) + " mmol/L"], lines: ["TBW = " + r(tbw, 1) + " L. Change per litre infusate: " + (perL >= 0 ? "+" : "") + r(perL, 2) + " mmol/L.", "Safety: limit the rise to no more than 8-10 mmol/L in 24 h in chronic hyponatraemia (osmotic demyelination risk); recheck Na+ frequently - the formula assumes no ongoing losses."] };
      } },
    { id: "corrected-na-glucose", group: "fluids", name: "Corrected Sodium for Glucose", blurb: "Corrected Na+ in hyperglycaemia by the Katz (1.6) and Hillier (2.4) factors.",
      formula: "Corrected Na = measured Na + factor x (glucose mg/dL - 100) / 100, factor 1.6 (Katz) or 2.4 (Hillier)",
      source: "Katz MA. Hyperglycemia-induced hyponatremia: calculation of expected serum sodium depression. Am J Med. 1973;54(2):289-290; Hillier TA et al. Hyponatremia: evaluating the correction factor for hyperglycemia. Am J Med. 1999;106(4):399-403.",
      fields: [
        { id: "na", label: "Measured Na+ (mmol/L)", step: "1" },
        { id: "glucose", label: "Glucose", step: "1" },
        { id: "unit", label: "Glucose unit", type: "select", options: GLU_OPTS, def: "mgdl" }
      ],
      compute: function (v) {
        if (v.na == null || v.glucose == null) return null;
        var g = (v.unit === "mmol") ? v.glucose * 18 : v.glucose;
        var katz = v.na + 1.6 * (g - 100) / 100;
        var hillier = v.na + 2.4 * (g - 100) / 100;
        return { headline: ["Corrected Na+ (Katz 1.6)", r(katz, 1) + " mmol/L"], lines: ["Glucose used: " + r(g, 0) + " mg/dL.", "Corrected Na+ (Hillier 2.4): " + r(hillier, 1) + " mmol/L. Hillier fits severe hyperglycaemia better; Katz is the traditional factor."] };
      } },
    { id: "serum-osmolarity", group: "fluids", name: "Calculated Serum Osmolarity", blurb: "Calculated serum osmolarity from Na+, glucose and BUN/urea.",
      formula: "mg/dL: 2 x Na + glucose/18 + BUN/2.8. mmol/L: 2 x Na + glucose + urea",
      source: "Method note: calculated osmolarity = 2Na + glucose + urea (SI) - definitional sum; comparison of calculated vs measured osmolality: Dorwart WV, Chalmers L. Arch Intern Med. 1975;135(8):1097-1105.",
      fields: [
        { id: "na", label: "Serum Na+ (mmol/L)", step: "1" },
        { id: "glucose", label: "Glucose", step: "1" },
        { id: "bun", label: "BUN (mg/dL mode) / urea (mmol/L mode)", step: "1" },
        { id: "unit", label: "Units for glucose and BUN/urea", type: "select", options: GLU_OPTS, def: "mgdl" }
      ],
      compute: function (v) {
        if (v.na == null || v.glucose == null || v.bun == null) return null;
        var calc = (v.unit === "mmol") ? 2 * v.na + v.glucose + v.bun : 2 * v.na + v.glucose / 18 + v.bun / 2.8;
        return { headline: ["Calculated osmolarity", r(calc, 0) + " mOsm/kg"], lines: ["Normal serum osmolality is roughly 275-295 mOsm/kg."] };
      } },
    { id: "osmolar-gap", group: "fluids", name: "Osmolar Gap", blurb: "Measured osmolality minus calculated osmolarity.",
      formula: "Osmolar gap = measured osmolality - (2 x Na + glucose/18 + BUN/2.8) [mg/dL] or - (2 x Na + glucose + urea) [mmol/L]",
      source: "Dorwart WV, Chalmers L. Comparison of methods for calculating serum osmolality from chemical concentrations, and the prognostic value of such information. Arch Intern Med. 1975;135(8):1097-1105.",
      fields: [
        { id: "measured", label: "Measured osmolality (mOsm/kg)", step: "1" },
        { id: "na", label: "Serum Na+ (mmol/L)", step: "1" },
        { id: "glucose", label: "Glucose", step: "1" },
        { id: "bun", label: "BUN (mg/dL mode) / urea (mmol/L mode)", step: "1" },
        { id: "unit", label: "Units for glucose and BUN/urea", type: "select", options: GLU_OPTS, def: "mgdl" }
      ],
      compute: function (v) {
        if (v.measured == null || v.na == null || v.glucose == null || v.bun == null) return null;
        var calc = (v.unit === "mmol") ? 2 * v.na + v.glucose + v.bun : 2 * v.na + v.glucose / 18 + v.bun / 2.8;
        var gap = v.measured - calc;
        return { headline: ["Osmolar gap", r(gap, 0) + " mOsm/kg"], lines: ["Calculated osmolarity: " + r(calc, 0) + " mOsm/kg.", "A gap above about 10 suggests unmeasured osmoles (e.g. toxic alcohols, mannitol, severe lactic acidosis or ketoacidosis) - interpret with the clinical picture."] };
      } },
    { id: "urine-output-rate", group: "fluids", name: "Urine Output Rate (KDIGO)", blurb: "Urine output in mL/kg/h with KDIGO urine-output staging bands.",
      formula: "Urine output (mL/kg/h) = urine volume (mL) / hours / weight (kg)",
      source: "Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1-138.",
      fields: [
        { id: "volume", label: "Urine volume (mL)", step: "10" },
        { id: "hours", label: "Collection period (hours)", step: "0.5" },
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
      ],
      compute: function (v) {
        if (v.volume == null || v.hours == null || v.weight == null || v.hours === 0) return null;
        var rate = v.volume / v.hours / v.weight;
        return { headline: ["Urine output", r(rate, 2) + " mL/kg/h"], lines: ["KDIGO urine-output criteria: <0.5 mL/kg/h for 6-12 h = stage 1 range.", "<0.5 mL/kg/h for 12 h or more = stage 2 range.", "<0.3 mL/kg/h for 24 h or more, or anuria for 12 h or more = stage 3 range."] };
      } },
    { id: "bolus-volume", group: "fluids", name: "Fluid Bolus Volume", blurb: "Bolus volume in mL for a chosen mL/kg dose.",
      formula: "Bolus volume (mL) = weight (kg) x dose (mL/kg)",
      source: "Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. (bolus 10-20 mL/kg, reassess after each).",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "dose", label: "Bolus dose", type: "select", options: [["5", "5 mL/kg"], ["10", "10 mL/kg"], ["20", "20 mL/kg"]], def: "10" }
      ],
      compute: function (v) {
        if (v.weight == null) return null;
        var dose = Number(v.dose || "10");
        var vol = v.weight * dose;
        return { headline: ["Bolus volume", r(vol, 0) + " mL"], lines: ["Reassess perfusion, breath sounds and liver size after every bolus.", "Caution: use smaller (5 mL/kg) boluses with senior review in cardiogenic shock, severe malnutrition, severe anaemia or neonates, per clinician judgement."] };
      } },
    { id: "tbw", group: "fluids", name: "Total Body Water", blurb: "Total body water in litres by age band, with an extracellular estimate.",
      formula: "TBW (L) = weight (kg) x age-band factor",
      source: "Friis-Hansen B. Body water compartments in children: changes during growth and related changes in body composition. Pediatrics. 1961;28:169-181.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "factor", label: "Age band", type: "select", options: [["0.85", "Preterm neonate (0.85)"], ["0.75", "Term neonate (0.75)"], ["0.7", "Infant (0.7)"], ["0.6", "Child (0.6)"], ["0.6", "Adolescent male (0.6)"], ["0.55", "Adolescent female (0.55)"]], def: "0.6" }
      ],
      compute: function (v) {
        if (v.weight == null) return null;
        var f = Number(v.factor || "0.6");
        var tbw = v.weight * f;
        return { headline: ["Total body water", r(tbw, 1) + " L"], lines: ["Extracellular fluid is roughly one third of TBW: about " + r(tbw / 3, 1) + " L."] };
      } },
    { id: "daily-electrolytes", group: "fluids", name: "Daily Maintenance Electrolytes", blurb: "Maintenance Na+ and K+ requirements per day from weight.",
      formula: "Na+ 2-3 mmol/kg/day and K+ 1-2 mmol/kg/day x weight (kg)",
      source: "Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(4):823-832.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" }
      ],
      compute: function (v) {
        if (v.weight == null) return null;
        return { headline: ["Na+ per day", r(2 * v.weight, 0) + "-" + r(3 * v.weight, 0) + " mmol/day"], lines: ["K+ per day: " + r(1 * v.weight, 0) + "-" + r(2 * v.weight, 0) + " mmol/day.", "Give K+ only once urine output is established; adjust for losses, renal function and serum levels."] };
      } },
    { id: "glucose-converter", group: "fluids", name: "Glucose Unit Converter", blurb: "Convert glucose between mg/dL and mmol/L.",
      formula: "mmol/L = mg/dL / 18; mg/dL = mmol/L x 18",
      source: "Method note: glucose mg/dL to mmol/L divides by 18 (molar mass 180 g/mol, x10 dL-to-L) - unit conversion identity.",
      fields: [
        { id: "value", label: "Glucose value", step: "1" },
        { id: "unit", label: "Entered in", type: "select", options: GLU_OPTS, def: "mgdl" }
      ],
      compute: function (v) {
        if (v.value == null) return null;
        if (v.unit === "mmol") return { headline: ["Glucose", r(v.value * 18, 0) + " mg/dL"], lines: [r(v.value, 2) + " mmol/L = " + r(v.value * 18, 0) + " mg/dL."] };
        return { headline: ["Glucose", r(v.value / 18, 1) + " mmol/L"], lines: [r(v.value, 0) + " mg/dL = " + r(v.value / 18, 1) + " mmol/L."] };
      } },
    { id: "bicarb-deficit", group: "fluids", name: "Bicarbonate Deficit", blurb: "Bicarbonate required to reach a target HCO3- in severe metabolic acidosis.",
      formula: "HCO3- deficit (mEq) = 0.3 x weight (kg) x (target HCO3- - actual HCO3-)",
      source: "Method note: bicarbonate deficit uses an apparent distribution space of approx. 0.3 x body weight - empirical approximation; use only with senior decision-making in severe acidaemia.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "actual", label: "Actual HCO3- (mmol/L)", step: "0.5" },
        { id: "target", label: "Target HCO3- (mmol/L)", type: "select", options: [["12", "12"], ["14", "14"], ["15", "15"], ["18", "18"]], def: "14" }
      ],
      compute: function (v) {
        if (v.weight == null || v.actual == null) return null;
        var target = Number(v.target || "14");
        var deficit = 0.3 * v.weight * (target - v.actual);
        if (deficit <= 0) return { headline: ["HCO3- deficit", "0 mEq"], lines: ["Actual HCO3- is at or above the selected target - no deficit by this formula."] };
        return { headline: ["HCO3- deficit", r(deficit, 0) + " mEq"], lines: ["Give half the calculated amount (" + r(deficit / 2, 0) + " mEq) and recheck the gas; treat the underlying cause and ensure adequate ventilation first."] };
      } },
    { id: "fluid-restriction", group: "fluids", name: "Restricted Maintenance Rate", blurb: "Holliday-Segar hourly (4-2-1) rate at a chosen restriction percentage.",
      formula: "Hourly maintenance (4-2-1): 4 mL/kg/h to 10 kg, +2 mL/kg/h for 10-20 kg, +1 mL/kg/h above 20 kg; restricted rate = full rate x restriction %",
      source: "Holliday MA, Segar WE. Pediatrics. 1957;19(4):823-832 (the 4-2-1 rule is the hourly expression of Holliday-Segar maintenance).",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "pct", label: "Restriction", type: "select", options: [["100", "100% (full maintenance)"], ["80", "80%"], ["70", "70%"], ["60", "60%"], ["50", "50%"]], def: "100" }
      ],
      compute: function (v) {
        if (v.weight == null) return null;
        var pct = Number(v.pct || "100");
        var full = hsHour(v.weight);
        var restricted = full * pct / 100;
        return { headline: ["Restricted rate", r(restricted, 1) + " mL/h"], lines: ["Full maintenance: " + r(full, 1) + " mL/h (" + r(full * 24, 0) + " mL/day).", "At " + pct + "%: " + r(restricted, 1) + " mL/h = " + r(restricted * 24, 0) + " mL/day. Count drug infusions, feeds and flushes within the restricted total."] };
      } },
    /* ================= RENAL ================= */
    { id: "egfr-original-schwartz", group: "renal", name: "eGFR - Original Schwartz", blurb: "Estimated GFR by the original Schwartz formula with age-band k values.",
      formula: "eGFR (mL/min/1.73 m2) = k x height (cm) / serum creatinine (mg/dL)",
      source: "Schwartz GJ et al. A simple estimate of glomerular filtration rate in children derived from body length and plasma creatinine. Pediatrics. 1976;58(2):259-263.",
      fields: [
        { id: "height", label: "Height (cm)", step: "0.5" },
        { id: "scr", label: "Serum creatinine", step: "0.01" },
        { id: "unit", label: "Creatinine unit", type: "select", options: [["mgdl", "mg/dL"], ["umol", "micromol/L"]], def: "mgdl" },
        { id: "k", label: "k value", type: "select", options: [["0.33", "Preterm infant (0.33)"], ["0.45", "Term infant (0.45)"], ["0.55", "Child / adolescent female (0.55)"], ["0.7", "Adolescent male (0.7)"]], def: "0.55" }
      ],
      compute: function (v) {
        if (v.height == null || v.scr == null || v.scr === 0) return null;
        var scrMg = (v.unit === "umol") ? v.scr / 88.4 : v.scr;
        var egfr = Number(v.k || "0.55") * v.height / scrMg;
        return { headline: ["eGFR (original Schwartz)", r(egfr, 0) + " mL/min/1.73 m2"], lines: ["Creatinine used: " + r(scrMg, 2) + " mg/dL. The original Schwartz k values overestimate GFR with modern enzymatic creatinine assays - prefer bedside CKiD where applicable."] };
      } },
    { id: "egfr-ckid", group: "renal", name: "eGFR - Bedside CKiD (Schwartz 2009)", blurb: "Bedside CKiD estimated GFR from height and creatinine.",
      formula: "eGFR (mL/min/1.73 m2) = 0.413 x height (cm) / serum creatinine (mg/dL)",
      source: "Schwartz GJ et al. New equations to estimate GFR in children with CKD. J Am Soc Nephrol. 2009;20(3):629-637.",
      fields: [
        { id: "height", label: "Height (cm)", step: "0.5" },
        { id: "scr", label: "Serum creatinine", step: "0.01" },
        { id: "unit", label: "Creatinine unit", type: "select", options: [["mgdl", "mg/dL"], ["umol", "micromol/L"]], def: "mgdl" }
      ],
      compute: function (v) {
        if (v.height == null || v.scr == null || v.scr === 0) return null;
        var scrMg = (v.unit === "umol") ? v.scr / 88.4 : v.scr;
        var egfr = 0.413 * v.height / scrMg;
        return { headline: ["eGFR (bedside CKiD)", r(egfr, 1) + " mL/min/1.73 m2"], lines: ["Creatinine used: " + r(scrMg, 2) + " mg/dL. Validated in children with CKD using enzymatic creatinine; unreliable when creatinine is changing rapidly (AKI)."] };
      } },
    { id: "crcl-measured", group: "renal", name: "Measured Creatinine Clearance", blurb: "Timed urine collection creatinine clearance, optionally normalised to 1.73 m2.",
      formula: "CrCl (mL/min) = (urine Cr x urine volume mL) / (serum Cr x collection minutes); normalised = CrCl x 1.73 / BSA",
      source: "Method note: measured creatinine clearance = urine Cr x urine flow / plasma Cr - definitional clearance formula (timed collection).",
      fields: [
        { id: "ucr", label: "Urine creatinine", step: "0.1" },
        { id: "volume", label: "Urine volume (mL)", step: "10" },
        { id: "scr", label: "Serum creatinine (same units as urine)", step: "0.01" },
        { id: "minutes", label: "Collection time (minutes)", step: "1" },
        { id: "bsa", label: "BSA (m2) - optional", step: "0.01", hint: "Enter to get the 1.73 m2-normalised value" }
      ],
      compute: function (v) {
        if (v.ucr == null || v.volume == null || v.scr == null || v.minutes == null || v.scr === 0 || v.minutes === 0) return null;
        var crcl = (v.ucr * v.volume) / (v.scr * v.minutes);
        var lines = ["Urine and serum creatinine must be in the same units - the units cancel in the ratio."];
        if (v.bsa != null && v.bsa !== 0) lines.push("Normalised to 1.73 m2: " + r(crcl * 1.73 / v.bsa, 1) + " mL/min/1.73 m2.");
        lines.push("Incomplete collections underestimate clearance - check collection completeness.");
        return { headline: ["Creatinine clearance", r(crcl, 1) + " mL/min"], lines: lines };
      } },
    { id: "fena", group: "renal", name: "Fractional Excretion of Sodium (FENa)", blurb: "FENa to help distinguish pre-renal AKI from acute tubular necrosis.",
      formula: "FENa (%) = (urine Na x serum Cr) / (serum Na x urine Cr) x 100",
      source: "Espinel CH. The FENa test: use in the differential diagnosis of acute renal failure. JAMA. 1976;236(6):579-581.",
      fields: [
        { id: "una", label: "Urine Na+ (mmol/L)", step: "1" },
        { id: "scr", label: "Serum creatinine", step: "0.01" },
        { id: "sna", label: "Serum Na+ (mmol/L)", step: "1" },
        { id: "ucr", label: "Urine creatinine (same units as serum)", step: "0.1" }
      ],
      compute: function (v) {
        if (v.una == null || v.scr == null || v.sna == null || v.ucr == null || v.sna === 0 || v.ucr === 0) return null;
        var fena = (v.una * v.scr) / (v.sna * v.ucr) * 100;
        return { headline: ["FENa", r(fena, 2) + "%"], lines: ["FENa <1% suggests a pre-renal pattern; >2% suggests acute tubular necrosis; 1-2% is indeterminate.", "Caveat in children: thresholds come largely from adult data - neonates and infants normally have higher FENa, and diuretics raise FENa (use FEurea instead)."] };
      } },
    { id: "feurea", group: "renal", name: "Fractional Excretion of Urea (FEurea)", blurb: "FEurea - useful for pre-renal assessment in patients on diuretics.",
      formula: "FEurea (%) = (urine urea x serum Cr) / (serum urea x urine Cr) x 100",
      source: "Carvounis CP, Nisar S, Guro-Razuman S. Significance of the fractional excretion of urea in the differential diagnosis of acute renal failure. Kidney Int. 2002;62(6):2223-2229.",
      fields: [
        { id: "uurea", label: "Urine urea", step: "1" },
        { id: "scr", label: "Serum creatinine", step: "0.01" },
        { id: "surea", label: "Serum urea (same units as urine)", step: "1" },
        { id: "ucr", label: "Urine creatinine (same units as serum)", step: "0.1" }
      ],
      compute: function (v) {
        if (v.uurea == null || v.scr == null || v.surea == null || v.ucr == null || v.surea === 0 || v.ucr === 0) return null;
        var fe = (v.uurea * v.scr) / (v.surea * v.ucr) * 100;
        return { headline: ["FEurea", r(fe, 1) + "%"], lines: ["FEurea <35% suggests a pre-renal pattern; >50% suggests acute tubular necrosis.", "Urea excretion is not blocked by loop diuretics, so FEurea stays useful when the patient has received diuretics (unlike FENa)."] };
      } },
    { id: "upcr", group: "renal", name: "Urine Protein/Creatinine Ratio", blurb: "Spot urine protein/creatinine ratio with normal and nephrotic-range bands.",
      formula: "UPCR (mg/mg) = urine protein (mg/dL) / urine creatinine (mg/dL); mg/mmol = mg/mg x 113",
      source: "Kidney Disease: Improving Global Outcomes (KDIGO). KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314.",
      fields: [
        { id: "uprot", label: "Urine protein (mg/dL)", step: "1" },
        { id: "ucr", label: "Urine creatinine (mg/dL)", step: "1" }
      ],
      compute: function (v) {
        if (v.uprot == null || v.ucr == null || v.ucr === 0) return null;
        var ratio = v.uprot / v.ucr;
        return { headline: ["UPCR", r(ratio, 2) + " mg/mg"], lines: ["Equivalent: " + r(ratio * 113, 0) + " mg/mmol (mg/mg x 113).", "Normal in children over 2 years: <0.2 mg/mg. Nephrotic range: 2 mg/mg or more. Use a first morning sample where possible."] };
      } },
    { id: "ttcg", group: "renal", name: "Transtubular K+ Gradient (TTKG)", blurb: "TTKG for assessing renal K+ handling in hyperkalaemia or hypokalaemia.",
      formula: "TTKG = (urine K / serum K) / (urine osmolality / serum osmolality)",
      source: "Ethier JH et al. The transtubular potassium concentration gradient: a novel method for the evaluation of renal potassium handling. Am J Med. 1990 - citation as originally given; TTKG validity is contested in later literature.",
      fields: [
        { id: "uk", label: "Urine K+ (mmol/L)", step: "1" },
        { id: "sk", label: "Serum K+ (mmol/L)", step: "0.1" },
        { id: "uosm", label: "Urine osmolality (mOsm/kg)", step: "1" },
        { id: "sosm", label: "Serum osmolality (mOsm/kg)", step: "1" },
        { id: "una", label: "Urine Na+ (mmol/L) - optional, for validity", step: "1" }
      ],
      compute: function (v) {
        if (v.uk == null || v.sk == null || v.uosm == null || v.sosm == null || v.sk === 0 || v.sosm === 0) return null;
        var ttkg = (v.uk / v.sk) / (v.uosm / v.sosm);
        var lines = ["Valid only if urine osmolality exceeds serum osmolality and urine Na+ is above 25 mmol/L."];
        if (v.uosm <= v.sosm) lines.push("Validity check: urine osmolality is NOT above serum osmolality - TTKG is not valid here.");
        if (v.una != null && v.una <= 25) lines.push("Validity check: urine Na+ is 25 mmol/L or less - TTKG is not valid here.");
        lines.push("In hyperkalaemia a low TTKG (roughly <7) suggests hypoaldosteronism or aldosterone resistance; a high TTKG suggests appropriate renal K+ excretion.");
        return { headline: ["TTKG", r(ttkg, 1)], lines: lines };
      } },
    { id: "urine-ag", group: "renal", name: "Urine Anion Gap", blurb: "Urine anion gap to help separate renal tubular acidosis from GI bicarbonate loss.",
      formula: "Urine anion gap = (urine Na + urine K) - urine Cl",
      source: "Goldstein MB et al. The urine anion gap: a clinically useful index of ammonium excretion. Am J Med Sci. 1986;292(4):198-202. PMID: 3752165.",
      fields: [
        { id: "una", label: "Urine Na+ (mmol/L)", step: "1" },
        { id: "uk", label: "Urine K+ (mmol/L)", step: "1" },
        { id: "ucl", label: "Urine Cl- (mmol/L)", step: "1" }
      ],
      compute: function (v) {
        if (v.una == null || v.uk == null || v.ucl == null) return null;
        var gap = (v.una + v.uk) - v.ucl;
        return { headline: ["Urine anion gap", r(gap, 0) + " mmol/L"], lines: ["A positive gap in a normal-anion-gap metabolic acidosis suggests renal tubular acidosis (low urinary ammonium).", "A negative gap suggests GI bicarbonate loss (e.g. diarrhoea), where ammonium excretion is appropriately high."] };
      } },
    { id: "cr-converter", group: "renal", name: "Creatinine Unit Converter", blurb: "Convert creatinine between micromol/L and mg/dL.",
      formula: "mg/dL = micromol/L / 88.4; micromol/L = mg/dL x 88.4",
      source: "Method note: creatinine umol/L to mg/dL divides by 88.4 (molar mass 113.12 g/mol) - unit conversion identity.",
      fields: [
        { id: "value", label: "Creatinine value", step: "0.01" },
        { id: "unit", label: "Entered in", type: "select", options: [["umol", "micromol/L"], ["mgdl", "mg/dL"]], def: "umol" }
      ],
      compute: function (v) {
        if (v.value == null) return null;
        if (v.unit === "mgdl") return { headline: ["Creatinine", r(v.value * 88.4, 0) + " micromol/L"], lines: [r(v.value, 2) + " mg/dL = " + r(v.value * 88.4, 0) + " micromol/L."] };
        return { headline: ["Creatinine", r(v.value / 88.4, 2) + " mg/dL"], lines: [r(v.value, 0) + " micromol/L = " + r(v.value / 88.4, 2) + " mg/dL."] };
      } },
    { id: "pd-fill", group: "renal", name: "Peritoneal Dialysis Fill Volume", blurb: "PD fill volume per exchange from weight and a mL/kg dose.",
      formula: "Fill volume (mL) = weight (kg) x fill dose (mL/kg)",
      source: "Method note: paediatric peritoneal dialysis fill volumes are practice-based (start 10-20 mL/kg, increase as tolerated); no single originating paper - follow local PD protocol.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "dose", label: "Fill dose", type: "select", options: [["10", "10 mL/kg"], ["20", "20 mL/kg"], ["30", "30 mL/kg"], ["40", "40 mL/kg"]], def: "20" }
      ],
      compute: function (v) {
        if (v.weight == null) return null;
        var vol = v.weight * Number(v.dose || "20");
        return { headline: ["Fill volume per exchange", r(vol, 0) + " mL"], lines: ["Start low in new catheters, respiratory compromise or recent abdominal surgery, and increase as tolerated; monitor for leaks, pain and respiratory distress."] };
      } },
    { id: "crrt-dose", group: "renal", name: "CRRT Effluent Dose & Blood Flow", blurb: "Total effluent rate for a mL/kg/h dose, with the usual blood flow range.",
      formula: "Effluent (mL/h) = dose (mL/kg/h) x weight (kg); blood flow = 3-5 mL/kg/min x weight",
      source: "Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury guideline. Kidney Int Suppl. 2012;2(1):1-138 (effluent dose 20-25 mL/kg/h); CRRT blood flow is practice-based per local protocol.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "dose", label: "Effluent dose", type: "select", options: [["20", "20 mL/kg/h"], ["25", "25 mL/kg/h"], ["30", "30 mL/kg/h"], ["35", "35 mL/kg/h"]], def: "25" }
      ],
      compute: function (v) {
        if (v.weight == null) return null;
        var eff = Number(v.dose || "25") * v.weight;
        return { headline: ["Total effluent", r(eff, 0) + " mL/h"], lines: ["Blood flow at 3-5 mL/kg/min: " + r(3 * v.weight, 0) + "-" + r(5 * v.weight, 0) + " mL/min.", "Effluent = dialysate + replacement + net ultrafiltration combined. Account for downtime - prescribed dose should exceed the delivered target."] };
      } },
    { id: "urea-converter", group: "renal", name: "Urea / BUN Converter", blurb: "Convert urea (mmol/L) to BUN (mg/dL) and back.",
      formula: "BUN (mg/dL) = urea (mmol/L) x 2.8; urea (mmol/L) = BUN (mg/dL) x 0.357",
      source: "Method note: urea mmol/L to BUN mg/dL multiplies by 2.8 (urea is 60 g/mol, of which nitrogen is 28) - unit conversion identity.",
      fields: [
        { id: "value", label: "Value", step: "0.1" },
        { id: "unit", label: "Entered in", type: "select", options: [["mmol", "Urea (mmol/L)"], ["mgdl", "BUN (mg/dL)"]], def: "mmol" }
      ],
      compute: function (v) {
        if (v.value == null) return null;
        if (v.unit === "mgdl") return { headline: ["Urea", r(v.value * 0.357, 1) + " mmol/L"], lines: [r(v.value, 1) + " mg/dL BUN = " + r(v.value * 0.357, 1) + " mmol/L urea."] };
        return { headline: ["BUN", r(v.value * 2.8, 0) + " mg/dL"], lines: [r(v.value, 1) + " mmol/L urea = " + r(v.value * 2.8, 0) + " mg/dL BUN."] };
      } },
    /* ================= ACID-BASE ================= */
    { id: "anion-gap", group: "acidbase", name: "Anion Gap (+ Albumin Correction)", blurb: "Anion gap, corrected for albumin when albumin is entered.",
      formula: "AG = Na - (Cl + HCO3); corrected AG = AG + 0.25 x (40 - albumin g/L)",
      source: "Figge J, Jabor A, Kazda A, Fencl V. Anion gap and hypoalbuminemia. Crit Care Med. 1998;26(11):1807-1810. PMID: 9824071.",
      fields: [
        { id: "na", label: "Na+ (mmol/L)", step: "1" },
        { id: "cl", label: "Cl- (mmol/L)", step: "1" },
        { id: "hco3", label: "HCO3- (mmol/L)", step: "0.5" },
        { id: "albumin", label: "Albumin (g/L) - optional", step: "1", hint: "Enter to get the albumin-corrected gap" }
      ],
      compute: function (v) {
        if (v.na == null || v.cl == null || v.hco3 == null) return null;
        var ag = v.na - (v.cl + v.hco3);
        var lines = ["Normal anion gap is roughly 8-16 mmol/L (lab-dependent, without K+)."];
        if (v.albumin != null) lines.push("Albumin-corrected AG: " + r(ag + 0.25 * (40 - v.albumin), 1) + " mmol/L. Hypoalbuminaemia lowers the measured gap - always correct in critical illness.");
        return { headline: ["Anion gap", r(ag, 1) + " mmol/L"], lines: lines };
      } },
    { id: "delta-ratio", group: "acidbase", name: "Delta Ratio", blurb: "Delta ratio to detect mixed metabolic disorders behind a high anion gap acidosis.",
      formula: "Delta ratio = (AG - 12) / (24 - HCO3)",
      source: "Wrenn K. The delta (delta) gap: an approach to mixed acid-base disorders. Ann Emerg Med. 1990;19(11):1310-1313.",
      fields: [
        { id: "ag", label: "Anion gap (mmol/L)", step: "0.5" },
        { id: "hco3", label: "HCO3- (mmol/L)", step: "0.5" }
      ],
      compute: function (v) {
        if (v.ag == null || v.hco3 == null || v.hco3 === 24) return null;
        var ratio = (v.ag - 12) / (24 - v.hco3);
        var band = ratio < 0.4 ? "Below 0.4: hyperchloraemic (normal gap) component predominates." : ratio < 0.8 ? "0.4-0.8: combined high-gap and normal-gap metabolic acidosis." : ratio <= 2 ? "0.8-2: pure high anion gap metabolic acidosis pattern." : "Above 2: added metabolic alkalosis (or a compensated chronic respiratory acidosis).";
        return { headline: ["Delta ratio", r(ratio, 2)], lines: [band, "Bands: <0.4 hyperchloraemic component; 0.4-0.8 combined HAGMA + NAGMA; 0.8-2 pure HAGMA; >2 added metabolic alkalosis."] };
      } },
    { id: "winters", group: "acidbase", name: "Winter's Formula", blurb: "Expected respiratory compensation for a metabolic acidosis.",
      formula: "Expected PaCO2 = 1.5 x HCO3 + 8 +/- 2 mmHg",
      source: "Albert MS, Dell RB, Winters RW. Quantitative displacement of acid-base equilibrium in metabolic acidosis. Ann Intern Med. 1967;66(2):312-322 (Winter's formula).",
      fields: [
        { id: "hco3", label: "HCO3- (mmol/L)", step: "0.5" },
        { id: "paco2", label: "Actual PaCO2 (mmHg) - optional", step: "1" }
      ],
      compute: function (v) {
        if (v.hco3 == null) return null;
        var exp = 1.5 * v.hco3 + 8;
        var lines = ["Expected PaCO2 range: " + r(exp - 2, 0) + "-" + r(exp + 2, 0) + " mmHg."];
        if (v.paco2 != null) {
          if (v.paco2 > exp + 2) lines.push("Actual PaCO2 is above the expected range: added respiratory acidosis (inadequate compensation).");
          else if (v.paco2 < exp - 2) lines.push("Actual PaCO2 is below the expected range: added respiratory alkalosis.");
          else lines.push("Actual PaCO2 is within the expected range: appropriate respiratory compensation.");
        }
        return { headline: ["Expected PaCO2", r(exp, 0) + " mmHg (+/- 2)"], lines: lines };
      } },
    { id: "henderson", group: "acidbase", name: "Henderson-Hasselbalch pH", blurb: "pH from HCO3- and PaCO2; with pH entered, the expected HCO3- is also shown.",
      formula: "pH = 6.1 + log10( HCO3 / (0.03 x PaCO2) ); expected HCO3 = 0.03 x PaCO2 x 10^(pH - 6.1)",
      source: "Henderson LJ (1908) and Hasselbalch KA (1916) - the Henderson-Hasselbalch equation; see West JB, Luks AM. West's Respiratory Physiology: The Essentials. 11th ed. Wolters Kluwer; 2021.",
      fields: [
        { id: "hco3", label: "HCO3- (mmol/L)", step: "0.5" },
        { id: "paco2", label: "PaCO2 (mmHg)", step: "1" },
        { id: "ph", label: "Measured pH - optional", step: "0.01", hint: "Enter to cross-check the expected HCO3-" }
      ],
      compute: function (v) {
        if (v.hco3 == null || v.paco2 == null || v.paco2 === 0) return null;
        var ph = 6.1 + Math.log(v.hco3 / (0.03 * v.paco2)) / Math.LN10;
        var lines = ["Calculated from HCO3- " + r(v.hco3, 1) + " mmol/L and PaCO2 " + r(v.paco2, 0) + " mmHg."];
        if (v.ph != null) {
          var expH = 0.03 * v.paco2 * Math.pow(10, v.ph - 6.1);
          lines.push("Expected HCO3- from the entered pH and PaCO2: " + r(expH, 1) + " mmol/L - a large mismatch with the measured HCO3- suggests a lab or transcription error.");
        }
        return { headline: ["Calculated pH", r(ph, 2)], lines: lines };
      } },
    { id: "base-excess", group: "acidbase", name: "Base Excess (Van Slyke)", blurb: "Base excess estimated from pH and HCO3-.",
      formula: "BE = 0.9287 x (HCO3 - 24.4 + 14.83 x (pH - 7.4))",
      source: "Siggaard-Andersen O. The Van Slyke equation. Scand J Clin Lab Invest Suppl. 1977;37(S146):15-20.",
      fields: [
        { id: "ph", label: "pH", step: "0.01" },
        { id: "hco3", label: "HCO3- (mmol/L)", step: "0.5" }
      ],
      compute: function (v) {
        if (v.ph == null || v.hco3 == null) return null;
        var be = 0.9287 * (v.hco3 - 24.4 + 14.83 * (v.ph - 7.4));
        return { headline: ["Base excess", r(be, 1) + " mmol/L"], lines: ["Normal base excess is roughly -2 to +2 mmol/L. A negative value is a base deficit; use the analyser-reported value where available (haemoglobin affects the full equation)."] };
      } },
    { id: "corrected-bicarb", group: "acidbase", name: "Corrected Bicarbonate", blurb: "Bicarbonate corrected for the anion gap, to unmask a hidden metabolic alkalosis.",
      formula: "Corrected HCO3 = measured HCO3 + (AG - 12)",
      source: "Method note: corrected bicarbonate = measured HCO3 + delta anion gap - definitional delta-gap arithmetic; framework: Wrenn K. Ann Emerg Med. 1990;19(11):1310-1313.",
      fields: [
        { id: "hco3", label: "Measured HCO3- (mmol/L)", step: "0.5" },
        { id: "ag", label: "Anion gap (mmol/L)", step: "0.5" }
      ],
      compute: function (v) {
        if (v.hco3 == null || v.ag == null) return null;
        var corr = v.hco3 + (v.ag - 12);
        var lines = [corr > 30 ? "Corrected HCO3- is above 30: an additional metabolic alkalosis is present behind the high-gap acidosis." : "Corrected HCO3- of 30 or less: no hidden metabolic alkalosis by this method.", "If the corrected value were below 24 it would instead suggest an added normal-gap acidosis."];
        return { headline: ["Corrected HCO3-", r(corr, 1) + " mmol/L"], lines: lines };
      } },
    { id: "sid", group: "acidbase", name: "Apparent Strong Ion Difference (SIDa)", blurb: "Stewart apparent strong ion difference from Na+, K+, Cl- and lactate.",
      formula: "SIDa = (Na + K) - (Cl + lactate)",
      source: "Stewart PA. Modern quantitative acid-base chemistry. Can J Physiol Pharmacol. 1983;61(12):1444-1461.",
      fields: [
        { id: "na", label: "Na+ (mmol/L)", step: "1" },
        { id: "k", label: "K+ (mmol/L)", step: "0.1" },
        { id: "cl", label: "Cl- (mmol/L)", step: "1" },
        { id: "lactate", label: "Lactate (mmol/L)", step: "0.1" }
      ],
      compute: function (v) {
        if (v.na == null || v.k == null || v.cl == null || v.lactate == null) return null;
        var sid = (v.na + v.k) - (v.cl + v.lactate);
        return { headline: ["Apparent SID", r(sid, 1) + " mmol/L"], lines: ["Normal apparent SID is roughly 40-42 mmol/L.", sid < 38 ? "A low SID narrows the strong ion difference and produces a metabolic acidosis (Stewart model) - look for hyperchloraemia or unmeasured anions." : "SID is not reduced by this calculation."] };
      } },
    { id: "lactate-clearance", group: "acidbase", name: "Lactate Clearance", blurb: "Percentage lactate clearance between two measurements.",
      formula: "Clearance (%) = (initial lactate - later lactate) / initial lactate x 100",
      source: "Nguyen HB et al. Early lactate clearance is associated with improved outcome in severe sepsis and septic shock. Crit Care Med. 2004;32(8):1637-1642. PMID: 15286537.",
      fields: [
        { id: "initial", label: "Initial lactate (mmol/L)", step: "0.1" },
        { id: "later", label: "Later lactate (mmol/L)", step: "0.1" },
        { id: "hours", label: "Interval (hours)", step: "0.5" }
      ],
      compute: function (v) {
        if (v.initial == null || v.later == null || v.initial === 0) return null;
        var clr = (v.initial - v.later) / v.initial * 100;
        var lines = ["Clearance over " + (v.hours == null ? "the interval" : r(v.hours, 1) + " h") + ": lactate " + r(v.initial, 1) + " to " + r(v.later, 1) + " mmol/L.", clr < 0 ? "Negative clearance: the lactate is rising - escalate assessment of perfusion and source control." : "Falling lactate supports improving perfusion, but interpret with the whole clinical picture."];
        return { headline: ["Lactate clearance", r(clr, 1) + "%"], lines: lines };
      } },
    { id: "na-cl-diff", group: "acidbase", name: "Sodium-Chloride Difference", blurb: "Na - Cl difference as a quick screen for hyperchloraemic acidosis.",
      formula: "Na - Cl difference = serum Na (mmol/L) - serum Cl (mmol/L)",
      source: "Method note: Na-Cl difference is an arithmetic descriptor within the Stewart strong-ion framework: Stewart PA. Can J Physiol Pharmacol. 1983;61(12):1444-1461.",
      fields: [
        { id: "na", label: "Na+ (mmol/L)", step: "1" },
        { id: "cl", label: "Cl- (mmol/L)", step: "1" }
      ],
      compute: function (v) {
        if (v.na == null || v.cl == null) return null;
        var diff = v.na - v.cl;
        return { headline: ["Na - Cl difference", r(diff, 0) + " mmol/L"], lines: ["Normal Na - Cl difference is roughly 32-38 mmol/L.", diff < 32 ? "A low difference fits a hyperchloraemic acidosis pattern - review chloride load from fluids (e.g. 0.9% saline) and renal function." : "Difference is not narrowed by this calculation."] };
      } },
    /* ================= NEURO & SEDATION ================= */
    { id: "cpp-calc", group: "neuro", name: "Cerebral Perfusion Pressure", blurb: "CPP from MAP and ICP, checked against the Brain Trauma Foundation minimum.",
      formula: "CPP = MAP - ICP",
      source: "Kochanek PM et al. Guidelines for the Management of Pediatric Severe Traumatic Brain Injury, Third Edition. Pediatr Crit Care Med. 2019;20(3S Suppl 1):S1-S82 (minimum CPP 40 mmHg).",
      fields: [
        { id: "map", label: "MAP (mmHg)", step: "1" },
        { id: "icp", label: "ICP (mmHg)", step: "1" },
        { id: "age", label: "Age (years)", step: "0.5", prefill: "age" }
      ],
      compute: function (v) {
        if (v.map == null || v.icp == null) return null;
        var cpp = v.map - v.icp;
        var lines = ["Brain Trauma Foundation 2019: treat to a minimum CPP of 40 mmHg in paediatric severe TBI.", "Common targets are 40-50 mmHg, up to about 60 mmHg in adolescents, titrated to age and autoregulation - follow local/neurosurgical guidance."];
        lines.push(cpp < 40 ? "Verdict: CPP is BELOW the 40 mmHg minimum - escalate (raise MAP and/or lower ICP) and inform neurosurgery/senior team." : "Verdict: CPP meets the 40 mmHg minimum.");
        if (v.age != null) lines.push("Age entered: " + r(v.age, 1) + " years - younger children sit at the lower end of the target range.");
        return { headline: ["CPP", r(cpp, 0) + " mmHg"], lines: lines };
      } },
    { id: "gcs-p", group: "neuro", name: "GCS-P (GCS minus Pupil Reactivity)", blurb: "GCS-Pupil score for outcome prediction after head injury.",
      formula: "GCS-P = GCS total - pupil reactivity score (both react 0, one reacts 1, neither reacts 2)",
      source: "Brennan PM, Murray GD, Teasdale GM. Simplifying the use of prognostic information in traumatic brain injury. Part 1: The GCS-Pupils score. J Neurosurg. 2018;128(6):1612-1621.",
      fields: [
        { id: "gcs", label: "GCS total (3-15)", step: "1" },
        { id: "pupils", label: "Pupil reactivity", type: "select", options: [["0", "Both pupils react (0)"], ["1", "One pupil reacts (1)"], ["2", "Neither pupil reacts (2)"]], def: "0" }
      ],
      compute: function (v) {
        if (v.gcs == null) return null;
        var score = v.gcs - Number(v.pupils || "0");
        return { headline: ["GCS-P", r(score, 0)], lines: ["GCS-P runs from 1 to 15; lower is worse and predicts higher mortality and unfavourable outcome (Brennan et al. 2018)."] };
      } },
    { id: "mannitol-volume", group: "neuro", name: "Mannitol Dose Volume (20%)", blurb: "Grams and mL of 20% mannitol for a chosen g/kg dose.",
      formula: "Grams = dose (g/kg) x weight (kg); volume (mL) = grams / 0.2 g/mL (20% mannitol)",
      source: "Method note: mannitol volume = dose (g/kg) x weight / 0.2 g/mL for 20% mannitol - pharmaceutical concentration arithmetic; dosing range per local neurocritical care protocol.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "dose", label: "Dose", type: "select", options: [["0.25", "0.25 g/kg"], ["0.5", "0.5 g/kg"], ["1", "1 g/kg"]], def: "0.5" }
      ],
      compute: function (v) {
        if (v.weight == null) return null;
        var grams = Number(v.dose || "0.5") * v.weight;
        return { headline: ["20% mannitol volume", r(grams / 0.2, 0) + " mL"], lines: ["Dose: " + r(grams, 1) + " g. Give IV over about 15-30 min via a filter; watch serum osmolality/osmolar gap, sodium and renal function with repeated doses."] };
      } },
    { id: "hts-volume", group: "neuro", name: "Hypertonic (3%) Saline Volume", blurb: "Volume of 3% saline for a chosen mL/kg dose, with the predicted Na+ rise.",
      formula: "Volume (mL) = dose (mL/kg) x weight (kg); expected Na rise by Adrogue-Madias with TBW = weight x 0.6",
      source: "Method note: 3% saline contains 513 mmol/L Na+ - pharmaceutical concentration fact; hypertonic saline use in hyponatraemia: Adrogue HJ, Madias NE. N Engl J Med. 2000;342(21):1581-1589.",
      fields: [
        { id: "weight", label: "Weight (kg)", step: "0.1", prefill: "weight" },
        { id: "dose", label: "Dose", type: "select", options: [["2", "2 mL/kg"], ["3", "3 mL/kg"], ["5", "5 mL/kg"]], def: "3" },
        { id: "na", label: "Serum Na+ (mmol/L)", step: "1" }
      ],
      compute: function (v) {
        if (v.weight == null || v.na == null) return null;
        var vol = Number(v.dose || "3") * v.weight;
        var tbw = v.weight * 0.6;
        var rise = (513 - v.na) / (tbw + 1) * (vol / 1000);
        return { headline: ["3% saline volume", r(vol, 0) + " mL"], lines: ["Expected Na+ rise (Adrogue-Madias, TBW = weight x 0.6 = " + r(tbw, 1) + " L): about +" + r(rise, 1) + " mmol/L.", "Recheck Na+ after the bolus; avoid overly rapid correction in chronic hyponatraemia."] };
      } },
    { id: "na-trend-dka", group: "neuro", name: "Corrected Na+ in DKA (Trend)", blurb: "Katz-corrected Na+ in DKA - track its trend as glucose falls.",
      formula: "Corrected Na = measured Na + 1.6 x (glucose mg/dL - 100) / 100 (Katz)",
      source: "Glaser N et al. ISPAD Clinical Practice Consensus Guidelines 2026: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag078. PMID: 43131056; corrected sodium: Katz MA. Am J Med. 1973;54(2):289-290.",
      fields: [
        { id: "na", label: "Measured Na+ (mmol/L)", step: "1" },
        { id: "glucose", label: "Glucose", step: "1" },
        { id: "unit", label: "Glucose unit", type: "select", options: GLU_OPTS, def: "mgdl" }
      ],
      compute: function (v) {
        if (v.na == null || v.glucose == null) return null;
        var g = (v.unit === "mmol") ? v.glucose * 18 : v.glucose;
        var corr = v.na + 1.6 * (g - 100) / 100;
        return { headline: ["Corrected Na+ (Katz)", r(corr, 1) + " mmol/L"], lines: ["During DKA therapy the corrected Na+ should rise as glucose falls.", "A falling corrected Na+ is a cerebral-oedema risk marker (ISPAD) - escalate monitoring and discuss with the senior team."] };
      } },
    { id: "osmolar-gap-neuro", group: "neuro", name: "Osmolar Gap (Mannitol Monitoring)", blurb: "Osmolar gap during mannitol therapy - a rising gap suggests mannitol accumulation.",
      formula: "Gap = measured osmolality - (2 x Na + glucose/18 + BUN/2.8), all in mg/dL-based units",
      source: "Method note: osmolar gap = measured minus calculated osmolality - definitional difference; calculated side per Dorwart WV, Chalmers L. Arch Intern Med. 1975;135(8):1097-1105.",
      fields: [
        { id: "measured", label: "Measured osmolality (mOsm/kg)", step: "1" },
        { id: "na", label: "Serum Na+ (mmol/L)", step: "1" },
        { id: "glucose", label: "Glucose (mg/dL)", step: "1" },
        { id: "bun", label: "BUN (mg/dL)", step: "1" }
      ],
      compute: function (v) {
        if (v.measured == null || v.na == null || v.glucose == null || v.bun == null) return null;
        var calc = 2 * v.na + v.glucose / 18 + v.bun / 2.8;
        var gap = v.measured - calc;
        return { headline: ["Osmolar gap", r(gap, 0) + " mOsm/kg"], lines: ["Calculated osmolarity: " + r(calc, 0) + " mOsm/kg.", "A gap above about 10-20 during mannitol therapy suggests mannitol accumulation (risk of renal failure and rebound oedema) - hold further mannitol and discuss with the senior/neurosurgical team."] };
      } }
  ];

  global.LIB_CALCS = (global.LIB_CALCS || []).concat(ENTRIES);
  if (typeof module !== "undefined" && module.exports) module.exports = ENTRIES;
})(typeof window !== "undefined" ? window : globalThis);
