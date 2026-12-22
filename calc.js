/* PICU Pathways — calculator logic (pure functions, unit-tested)
   Works in the browser (window.PICUCalc) and in Node (module.exports). */
(function (global) {
  "use strict";

  function round(x, dp) {
    var f = Math.pow(10, dp == null ? 1 : dp);
    return Math.round(x * f) / f;
  }

  /* ---------- Pediatric GCS ---------- */
  // Components: eye 1-4, verbal 1-5 (pediatric scale), motor 1-6
  function gcsTotal(eye, verbal, motor) {
    return eye + verbal + motor;
  }
  function gcsBand(total) {
    if (total >= 13) return "Mild (13–15)";
    if (total >= 9) return "Moderate (9–12)";
    return "Severe (≤8) — airway at risk, escalate";
  }

  /* ---------- Holliday–Segar maintenance fluids ---------- */
  // 100 mL/kg for first 10 kg, 50 for next 10, 20 for each kg above 20 (per day)
  function hollidaySegar(weightKg) {
    var w = Math.max(0, weightKg || 0);
    var mlDay;
    if (w <= 10) mlDay = w * 100;
    else if (w <= 20) mlDay = 1000 + (w - 10) * 50;
    else mlDay = 1500 + (w - 20) * 20;
    return { mlDay: Math.round(mlDay), mlHr: round(mlDay / 24, 1) };
  }
  // 4-2-1 hourly rule (cross-check)
  function fourTwoOne(weightKg) {
    var w = Math.max(0, weightKg || 0);
    if (w <= 10) return round(w * 4, 1);
    if (w <= 20) return round(40 + (w - 10) * 2, 1);
    return round(60 + (w - 20) * 1, 1);
  }

  /* ---------- Defibrillation / cardioversion energy (AHA PALS) ---------- */
  function shockEnergy(weightKg) {
    var w = Math.max(0, weightKg || 0);
    return {
      defibFirst: round(2 * w, 0),        // 2 J/kg
      defibSecond: round(4 * w, 0),       // 4 J/kg
      defibMaxPerKg: 10,                  // subsequent up to 10 J/kg, not exceeding adult dose
      cardioLow: round(0.5 * w, 1),       // synchronised cardioversion 0.5 J/kg
      cardioHigh: round(1 * w, 1),        // to 1 J/kg; then 2 J/kg
      cardioSecond: round(2 * w, 0)
    };
  }

  /* ---------- ETT size & depth ---------- */
  // Age-based (children >1 y): uncuffed ID = 4 + age/4 (Cole); cuffed ID = 3.5 + age/4 (Khine)
  // Oral depth (cm) ≈ 12 + age/2  (≈ 3 × ID)
  // Neonatal / infant weight bands (uncuffed): <1 kg 2.5 · 1–2 kg 3.0 · 2–3 kg 3.5 · >3 kg 3.5–4.0
  function ettByAge(ageYears) {
    if (ageYears == null || isNaN(ageYears) || ageYears < 1) return null;
    var uncuffed = 4 + ageYears / 4;
    var cuffed = 3.5 + ageYears / 4;
    var depth = 12 + ageYears / 2;
    return { uncuffed: round(uncuffed * 2, 0) / 2, cuffed: round(cuffed * 2, 0) / 2, depthCm: round(depth, 1) };
  }
  function ettByWeight(weightKg) {
    var w = weightKg || 0;
    if (w <= 0) return null;
    if (w < 1) return { id: "2.5", depthCm: 7 };
    if (w < 2) return { id: "3.0", depthCm: 8 };
    if (w < 3) return { id: "3.5", depthCm: 9 };
    if (w < 4) return { id: "3.5–4.0", depthCm: 10 };
    return null; // older infants/children: use age formula
  }

  /* ---------- Corrected calcium (Payne) ---------- */
  // mmol/L: corrected = measured + 0.02 × (40 − albumin g/L)
  // mg/dL:  corrected = measured + 0.8 × (4.0 − albumin g/dL)
  function correctedCalcium(value, albumin, unit) {
    if (unit === "mgdl") return round(value + 0.8 * (4.0 - albumin), 2);
    return round(value + 0.02 * (40 - albumin), 2);
  }

  /* ---------- ABG interpreter + anion gap ---------- */
  function anionGap(na, cl, hco3) {
    return round(na - (cl + hco3), 1);
  }
  function correctedAG(ag, albuminGL) {
    if (albuminGL == null || isNaN(albuminGL)) return null;
    return round(ag + 0.25 * (40 - albuminGL), 1); // +2.5 per 10 g/L below 40
  }

  function interpretABG(v) {
    var ph = v.ph, pco2 = v.pco2, hco3 = v.hco3;
    var out = { steps: [], primary: "", compensation: "", ag: null, agCorr: null, deltaRatio: null };
    if ([ph, pco2, hco3].some(function (x) { return x == null || isNaN(x); })) {
      out.primary = "Enter pH, PaCO₂ and HCO₃⁻ to interpret.";
      return out;
    }
    // Henderson–Hasselbalch consistency check
    var expectedHco3 = 0.03 * pco2 * Math.pow(10, ph - 6.1);
    if (Math.abs(expectedHco3 - hco3) > 3) {
      out.steps.push("⚠ Values are not fully consistent with Henderson–Hasselbalch (expected HCO₃⁻ ≈ " + round(expectedHco3, 1) + "). Check for a lab or transcription error.");
    }
    var acidemia = ph < 7.35, alkalemia = ph > 7.45;
    out.steps.push("pH " + ph + " → " + (acidemia ? "acidemia" : alkalemia ? "alkalemia" : "normal pH") + ".");

    var disorders = [];
    // Metabolic component
    if (hco3 < 22) disorders.push("metabolic acidosis");
    if (hco3 > 26) disorders.push("metabolic alkalosis");
    // Respiratory component
    if (pco2 > 45) disorders.push("respiratory acidosis");
    if (pco2 < 35) disorders.push("respiratory alkalosis");

    // Primary disorder = the one that explains the pH direction
    var primary = "";
    if (acidemia) primary = (hco3 < 22 && pco2 <= 45) ? "metabolic acidosis" : (pco2 > 45 ? "respiratory acidosis" : disorders[0] || "");
    else if (alkalemia) primary = (hco3 > 26 && pco2 >= 35) ? "metabolic alkalosis" : (pco2 < 35 ? "respiratory alkalosis" : disorders[0] || "");
    else primary = disorders.length ? disorders.join(" + ") + " (compensated / mixed, normal pH)" : "Normal gas";
    out.primary = primary ? ("Primary: " + primary + ".") : "No clear primary disorder.";

    // Compensation checks
    if (primary.indexOf("metabolic acidosis") === 0 || (hco3 < 22 && acidemia)) {
      var winter = 1.5 * hco3 + 8;
      out.compensation = "Winter's formula: expected PaCO₂ " + round(winter - 2, 0) + "–" + round(winter + 2, 0) +
        " mmHg. Actual " + pco2 + " → " + (pco2 > winter + 2 ? "additional respiratory acidosis" : pco2 < winter - 2 ? "additional respiratory alkalosis" : "appropriate respiratory compensation") + ".";
    } else if (primary.indexOf("metabolic alkalosis") === 0) {
      var expA = 0.7 * hco3 + 20;
      out.compensation = "Expected PaCO₂ ≈ " + round(expA, 0) + " ±5 mmHg. Actual " + pco2 + " → " +
        (Math.abs(pco2 - expA) <= 5 ? "appropriate compensation." : pco2 > expA + 5 ? "additional respiratory acidosis." : "additional respiratory alkalosis.");
    } else if (primary.indexOf("respiratory acidosis") === 0) {
      var acute = 24 + (pco2 - 40) / 10 * 1;
      var chronic = 24 + (pco2 - 40) / 10 * 3.5;
      out.compensation = "Expected HCO₃⁻: acute ≈ " + round(acute, 1) + ", chronic ≈ " + round(chronic, 1) +
        " mmol/L. Actual " + hco3 + " → closest to " + (Math.abs(hco3 - acute) <= Math.abs(hco3 - chronic) ? "acute" : "chronic") + " compensation" +
        (hco3 > chronic + 2 ? ", with additional metabolic alkalosis." : hco3 < acute - 2 ? ", with additional metabolic acidosis." : ".");
    } else if (primary.indexOf("respiratory alkalosis") === 0) {
      var acuteR = 24 - (40 - pco2) / 10 * 2;
      var chronicR = 24 - (40 - pco2) / 10 * 5;
      out.compensation = "Expected HCO₃⁻: acute ≈ " + round(acuteR, 1) + ", chronic ≈ " + round(chronicR, 1) +
        " mmol/L. Actual " + hco3 + " → closest to " + (Math.abs(hco3 - acuteR) <= Math.abs(hco3 - chronicR) ? "acute" : "chronic") + " compensation.";
    }

    // Anion gap
    if (v.na != null && !isNaN(v.na) && v.cl != null && !isNaN(v.cl)) {
      out.ag = anionGap(v.na, v.cl, hco3);
      out.agCorr = correctedAG(out.ag, v.albumin);
      var agUsed = out.agCorr != null ? out.agCorr : out.ag;
      var agNote = "Anion gap " + out.ag + (out.agCorr != null ? " (albumin-corrected " + out.agCorr + ")" : "") +
        " → " + (agUsed > 16 ? "high anion gap" : agUsed < 8 ? "low anion gap" : "normal anion gap") + " (ref ≈ 8–16).";
      out.steps.push(agNote);
      if (agUsed > 16 && hco3 < 24) {
        out.deltaRatio = round((agUsed - 12) / (24 - hco3), 2);
        out.steps.push("Delta ratio " + out.deltaRatio + " (<0.4 hyperchloraemic component · 0.4–0.8 combined HAGMA + NAGMA · 0.8–2 pure HAGMA · >2 additional metabolic alkalosis / chronic respiratory acidosis).");
      }
    } else {
      out.steps.push("Add Na⁺ and Cl⁻ to calculate the anion gap.");
    }
    return out;
  }

  var api = {
    round: round,
    gcsTotal: gcsTotal, gcsBand: gcsBand,
    hollidaySegar: hollidaySegar, fourTwoOne: fourTwoOne,
    shockEnergy: shockEnergy,
    ettByAge: ettByAge, ettByWeight: ettByWeight,
    correctedCalcium: correctedCalcium,
    anionGap: anionGap, correctedAG: correctedAG, interpretABG: interpretABG
  };

  global.PICUCalc = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
