/* PICU Pathways — Phase 2 content: Severity scores (Phoenix, pSOFA, PELOD-2, PIM3) */
"use strict";
Object.assign(SCORE_DEFS, {
  "phoenix": {
    formula: `Phoenix Sepsis Score = Respiratory (0-3) + Cardiovascular (0-6) + Coagulation (0-2) + Neurologic (0-2). Sepsis = suspected infection + total ≥2. Septic shock = sepsis + ≥1 cardiovascular point.`,
    note: `Schlapbach et al., JAMA 2024;331(8):665-674 (doi:10.1001/jama.2024.0179; PMID 38245889) (International Consensus Criteria for Pediatric Sepsis and Septic Shock); Sanchez-Pinto et al., JAMA 2024;331(8):675-686 (doi:10.1001/jama.2024.0196; PMID 38245897) (development and validation of the Phoenix Criteria). Use the worst values in the first 24 h. Applies to children <18 years with suspected or confirmed infection (not term newborns / preterm neonates <37 weeks postconceptional age). S/F ratio only valid when SpO2 ≤97%. MAP cut-offs below are the published JAMA 2024 table values. DRAFT — pending clinical review.`,
    max: 13,
    resultLabel: "Phoenix Sepsis Score",
    items: [
      { id: "resp", label: "Respiratory", type: "select",
        options: [[0, "No support, P/F ≥400 or S/F ≥292 (0)"], [1, "Any respiratory support, P/F <400 or S/F <292 (1)"], [2, "Invasive ventilation, P/F 100-200 or S/F 148-220 (2)"], [3, "Invasive ventilation, P/F <100 or S/F <148 (3)"]] },
      { id: "vaso", label: "Cardiovascular — vasoactive agents", type: "select",
        options: [[0, "None (0)"], [1, "One vasoactive agent (1)"], [2, "Two or more vasoactive agents (2)"]] },
      { id: "lactate", label: "Cardiovascular — lactate (mmol/L)", type: "select",
        options: [[0, "<5 (0)"], [1, "5-10.9 (1)"], [2, "≥11 (2)"]] },
      { id: "age", label: "Age band (for MAP)", type: "select",
        options: [[0, "<1 month"], [1, "1-11 months"], [2, "12-23 months (1 to <2 years)"], [3, "24-59 months (2 to <5 years)"], [4, "60-143 months (5 to <12 years)"], [5, "144-216 months (12-17 years)"]] },
      { id: "map", label: "Mean arterial pressure (mmHg)", type: "number",
        hint: "Scored against the age band above using the JAMA 2024 thresholds: 0 points if MAP >30 / >38 / >43 / >44 / >48 / >51 by ascending age band; 2 points if MAP <17 / <25 / <31 / <32 / <36 / <38." },
      { id: "pltLow", label: "Coagulation — platelets <100 x10^9/L", type: "check" },
      { id: "inrHigh", label: "Coagulation — INR >1.3", type: "check" },
      { id: "ddimerHigh", label: "Coagulation — D-dimer >2 mg/L FEU", type: "check" },
      { id: "fibLow", label: "Coagulation — fibrinogen <100 mg/dL", type: "check" },
      { id: "gcs", label: "Neurologic — Glasgow Coma Scale", type: "select",
        options: [[0, "GCS ≥11 (0)"], [1, "GCS ≤10 (1)"]] },
      { id: "pupils", label: "Neurologic — both pupils fixed", type: "check" }
    ],
    compute: function (v) {
      // Published JAMA 2024 MAP thresholds per age band: [0-point lower bound (exclusive), 2-point upper bound (exclusive)]
      var mapBands = [
        [30, 17], [38, 25], [43, 31], [44, 32], [48, 36], [51, 38]
      ];
      var band = mapBands[v.age] || mapBands[0];
      var lines = [];
      var mapPts = 0;
      if (v.map === null || v.map === undefined) {
        lines.push("MAP not entered — cardiovascular MAP component scored 0; enter MAP for a complete score.");
      } else if (v.map > band[0]) {
        mapPts = 0;
      } else if (v.map >= band[1]) {
        mapPts = 1;
      } else {
        mapPts = 2;
      }
      var cv = v.vaso + v.lactate + mapPts;
      var coagCount = (v.pltLow ? 1 : 0) + (v.inrHigh ? 1 : 0) + (v.ddimerHigh ? 1 : 0) + (v.fibLow ? 1 : 0);
      var coag = Math.min(2, coagCount);
      var neuro = v.pupils ? 2 : v.gcs;
      var total = v.resp + cv + coag + neuro;
      lines.push("Respiratory: " + v.resp + " / 3");
      lines.push("Cardiovascular: " + cv + " / 6 (vasoactive " + v.vaso + " + lactate " + v.lactate + " + MAP " + mapPts + ")");
      lines.push("Coagulation: " + coag + " / 2 (" + coagCount + " of 4 criteria present, capped at 2)");
      lines.push("Neurologic: " + neuro + " / 2" + (v.pupils ? " (both pupils fixed)" : " (by GCS)"));
      var verdict;
      if (total >= 2 && cv >= 1) {
        verdict = "SEPTIC SHOCK by Phoenix criteria — total ≥2 with ≥1 cardiovascular point. This applies only if infection is suspected or confirmed clinically; the score alone does not diagnose sepsis.";
      } else if (total >= 2) {
        verdict = "SEPSIS by Phoenix criteria — total ≥2. This applies only if infection is suspected or confirmed clinically; the score alone does not diagnose sepsis.";
      } else {
        verdict = "Total <2 — Phoenix sepsis threshold not met. Sepsis requires suspected/confirmed infection plus a score of ≥2; a low score does not exclude serious infection clinically.";
      }
      return { total: total, max: 13, lines: lines, verdict: verdict };
    }
  },
  "psofa": {
    formula: `pSOFA = sum of 6 organ subscores (each 0-4): respiratory + cardiovascular + coagulation + hepatic + renal + neurologic. Total 0-24.`,
    note: `Matics & Sanchez-Pinto, JAMA Pediatr 2017;171(10):e172352 (doi:10.1001/jamapediatrics.2017.2352; PMID 28783810) (pediatric adaptation and validation of SOFA). Use the worst value for each variable in the 24 h period. MAP and creatinine are scored against the selected age band. A rising pSOFA over time indicates worsening organ dysfunction and is associated with higher mortality. DRAFT — pending clinical review.`,
    max: 24,
    resultLabel: "pSOFA score",
    items: [
      { id: "age", label: "Age band", type: "select",
        options: [[0, "<1 month"], [1, "1-11 months"], [2, "12-23 months"], [3, "24-59 months"], [4, "60-143 months"], [5, "144-216 months"], [6, ">216 months"]] },
      { id: "resp", label: "Respiratory — P/F or S/F ratio", type: "select",
        options: [[0, "P/F ≥400 or S/F ≥292 (0)"], [1, "P/F 300-399 or S/F 264-291 (1)"], [2, "P/F 200-299 or S/F 221-263 (2)"], [3, "P/F 100-199 or S/F 148-220, with respiratory support (3)"], [4, "P/F <100 or S/F <148, with respiratory support (4)"]] },
      { id: "map", label: "Cardiovascular — mean arterial pressure (mmHg)", type: "number",
        hint: "1 point if MAP is below the age threshold: 46 (<1 mo), 55 (1-11 mo), 60 (12-23 mo), 62 (24-59 mo), 65 (60-143 mo), 67 (144-216 mo), 70 (>216 mo). The cardiovascular subscore is the higher of the MAP points and the vasoactive points." },
      { id: "vaso", label: "Cardiovascular — vasoactive support", type: "select",
        options: [[0, "None (0)"], [2, "Dopamine ≤5 mcg/kg/min, or dobutamine any dose (2)"], [3, "Dopamine >5, or epinephrine / norepinephrine ≤0.1 mcg/kg/min (3)"], [4, "Dopamine >15, or epinephrine / norepinephrine >0.1 mcg/kg/min (4)"]] },
      { id: "plt", label: "Coagulation — platelets (x10^9/L)", type: "select",
        options: [[0, "≥150 (0)"], [1, "100-149 (1)"], [2, "50-99 (2)"], [3, "20-49 (3)"], [4, "<20 (4)"]] },
      { id: "bili", label: "Hepatic — bilirubin (mg/dL)", type: "select",
        options: [[0, "<1.2 (0)"], [1, "1.2-1.9 (1)"], [2, "2.0-5.9 (2)"], [3, "6.0-11.9 (3)"], [4, "≥12 (4)"]] },
      { id: "creat", label: "Renal — creatinine (mg/dL)", type: "number",
        hint: "Scored against the selected age band using the published pSOFA creatinine bands." },
      { id: "gcs", label: "Neurologic — Glasgow Coma Scale", type: "select",
        options: [[0, "15 (0)"], [1, "13-14 (1)"], [2, "10-12 (2)"], [3, "6-9 (3)"], [4, "<6 (4)"]] }
    ],
    compute: function (v) {
      var mapThr = [46, 55, 60, 62, 65, 67, 70];
      // Creatinine lower bounds for 1 / 2 / 3 / 4 points, by age band
      var creatBands = [
        [0.8, 1.0, 1.2, 1.6],
        [0.3, 0.5, 0.8, 1.2],
        [0.4, 0.6, 1.0, 1.5],
        [0.5, 0.8, 1.2, 1.8],
        [0.7, 1.1, 1.7, 2.6],
        [1.0, 1.7, 2.9, 4.2],
        [1.2, 2.0, 3.5, 5.0]
      ];
      var age = (v.age === null || v.age === undefined) ? 0 : v.age;
      var lines = [];
      var mapPts = 0;
      if (v.map === null || v.map === undefined) {
        lines.push("MAP not entered — MAP component scored 0; enter MAP for a complete cardiovascular subscore.");
      } else {
        mapPts = v.map >= mapThr[age] ? 0 : 1;
      }
      var cv = Math.max(mapPts, v.vaso);
      var renal = 0;
      if (v.creat === null || v.creat === undefined) {
        lines.push("Creatinine not entered — renal subscore scored 0; enter creatinine for a complete score.");
      } else {
        var b = creatBands[age];
        if (v.creat >= b[3]) renal = 4;
        else if (v.creat >= b[2]) renal = 3;
        else if (v.creat >= b[1]) renal = 2;
        else if (v.creat >= b[0]) renal = 1;
        else renal = 0;
      }
      var total = v.resp + cv + v.plt + v.bili + renal + v.gcs;
      lines.push("Respiratory: " + v.resp + " / 4");
      lines.push("Cardiovascular: " + cv + " / 4 (MAP " + mapPts + ", vasoactive " + v.vaso + " — higher taken)");
      lines.push("Coagulation (platelets): " + v.plt + " / 4");
      lines.push("Hepatic (bilirubin): " + v.bili + " / 4");
      lines.push("Renal (creatinine): " + renal + " / 4");
      lines.push("Neurologic (GCS): " + v.gcs + " / 4");
      var verdict = "pSOFA uses the worst values of each 24 h period. A rising score indicates worsening organ dysfunction; higher scores are associated with higher PICU mortality. pSOFA is a severity / organ-dysfunction descriptor, not a diagnostic test and not a stand-alone treatment threshold.";
      return { total: total, max: 24, lines: lines, verdict: verdict };
    }
  },
  "pelod2": {
    formula: `PELOD-2 = Neurologic (GCS + pupils, 0-9) + Cardiovascular (lactate + age-banded MAP, 0-10) + Renal (creatinine, 0-2) + Respiratory (P/F + PaCO2 + invasive ventilation, 0-8) + Hematologic (WBC + platelets, 0-4). Total 0-33.`,
    note: `Leteurtre et al., Crit Care Med 2013;41(7):1761-1773 (doi:10.1097/CCM.0b013e31828a2bbd; PMID 23685639). Use the most deranged value of each variable in the assessment period. MAP and creatinine points use the published age-band tables (creatinine thresholds: ≥70 / ≥23 / ≥35 / ≥51 / ≥59 / ≥93 micromol/L by ascending age band; entered here in mg/dL and converted). P/F threshold 458 mmHg corresponds to the published 61 kPa. Predicted mortality uses the published logistic relation logit = 0.47 x PELOD-2 − 6.61. DRAFT — pending clinical review.`,
    max: 33,
    resultLabel: "PELOD-2 score",
    items: [
      { id: "age", label: "Age band", type: "select",
        options: [[0, "<1 month"], [1, "1-11 months"], [2, "12-23 months"], [3, "24-59 months"], [4, "60-143 months"], [5, "≥144 months"]] },
      { id: "gcs", label: "Neurologic — Glasgow Coma Scale", type: "select",
        options: [[0, "≥11 (0)"], [1, "5-10 (1)"], [4, "3-4 (4)"]] },
      { id: "pupils", label: "Neurologic — pupillary reaction", type: "select",
        options: [[0, "Both reactive (0)"], [5, "Both fixed (5)"]] },
      { id: "lactate", label: "Cardiovascular — lactate (mmol/L)", type: "select",
        options: [[0, "<5 (0)"], [1, "5-10.9 (1)"], [4, "≥11 (4)"]] },
      { id: "map", label: "Cardiovascular — mean arterial pressure (mmHg)", type: "number",
        hint: "Scored 0 / 2 / 3 / 6 points against the published age-band table for the selected age band." },
      { id: "creat", label: "Renal — creatinine (mg/dL)", type: "number",
        hint: "2 points if at or above the age-band threshold (micromol/L): 70 (<1 mo), 23 (1-11 mo), 35 (12-23 mo), 51 (24-59 mo), 59 (60-143 mo), 93 (≥144 mo). Converted at 1 mg/dL = 88.4 micromol/L." },
      { id: "pf", label: "Respiratory — PaO2/FiO2 ratio (mmHg)", type: "number",
        hint: "0 points if P/F ≥458 mmHg (61 kPa); 2 points if below." },
      { id: "paco2", label: "Respiratory — PaCO2 (mmHg)", type: "select",
        options: [[0, "≤58 (0)"], [1, "59-94 (1)"], [3, "≥95 (3)"]] },
      { id: "mv", label: "Respiratory — invasive mechanical ventilation", type: "check" },
      { id: "wbc", label: "Hematologic — white cell count (x10^9/L)", type: "number",
        hint: "2 points if WBC ≤2 x10^9/L; otherwise 0." },
      { id: "plt", label: "Hematologic — platelets (x10^9/L)", type: "select",
        options: [[0, "≥142 (0)"], [1, "77-141 (1)"], [2, "≤76 (2)"]] }
    ],
    compute: function (v) {
      // Published PELOD-2 MAP lower bounds for 0 / 2 / 3 points by age band (below the 3-point bound = 6 points)
      var mapBands = [
        [46, 31, 17],
        [55, 39, 25],
        [60, 44, 31],
        [62, 46, 32],
        [65, 49, 36],
        [67, 52, 38]
      ];
      var creatThrUmol = [70, 23, 35, 51, 59, 93];
      var age = (v.age === null || v.age === undefined) ? 0 : v.age;
      var lines = [];
      var mapPts = 0;
      if (v.map === null || v.map === undefined) {
        lines.push("MAP not entered — MAP component scored 0; enter MAP for a complete score.");
      } else {
        var mb = mapBands[age];
        if (v.map >= mb[0]) mapPts = 0;
        else if (v.map >= mb[1]) mapPts = 2;
        else if (v.map >= mb[2]) mapPts = 3;
        else mapPts = 6;
      }
      var renal = 0;
      if (v.creat === null || v.creat === undefined) {
        lines.push("Creatinine not entered — renal component scored 0; enter creatinine for a complete score.");
      } else {
        renal = (v.creat * 88.4) >= creatThrUmol[age] ? 2 : 0;
      }
      var pfPts = 0;
      if (v.pf === null || v.pf === undefined) {
        lines.push("P/F ratio not entered — P/F component scored 0; enter the ratio for a complete score.");
      } else {
        pfPts = v.pf >= 458 ? 0 : 2;
      }
      var wbcPts = 0;
      if (v.wbc === null || v.wbc === undefined) {
        lines.push("WBC not entered — WBC component scored 0; enter WBC for a complete score.");
      } else {
        wbcPts = v.wbc <= 2 ? 2 : 0;
      }
      var neuro = v.gcs + v.pupils;
      var cv = v.lactate + mapPts;
      var resp = pfPts + v.paco2 + (v.mv ? 3 : 0);
      var heme = wbcPts + v.plt;
      var total = neuro + cv + renal + resp + heme;
      lines.push("Neurologic: " + neuro + " / 9 (GCS " + v.gcs + " + pupils " + v.pupils + ")");
      lines.push("Cardiovascular: " + cv + " / 10 (lactate " + v.lactate + " + MAP " + mapPts + ")");
      lines.push("Renal: " + renal + " / 2");
      lines.push("Respiratory: " + resp + " / 8 (P/F " + pfPts + " + PaCO2 " + v.paco2 + " + invasive ventilation " + (v.mv ? 3 : 0) + ")");
      lines.push("Hematologic: " + heme + " / 4 (WBC " + wbcPts + " + platelets " + v.plt + ")");
      var logit = 0.47 * total - 6.61;
      var prob = 1 / (1 + Math.exp(-logit));
      var pct = Math.round(prob * 1000) / 10;
      lines.push("Predicted mortality (Leteurtre 2013 logistic model): " + pct + "%");
      var verdict = "Higher PELOD-2 = more severe multiple organ dysfunction. The predicted mortality is the derivation-population model estimate (logit = 0.47 x PELOD-2 − 6.61); calibration varies by population and era — do not use it as an individual prognosis or a treatment-limitation threshold.";
      return { total: total, max: 33, lines: lines, verdict: verdict };
    }
  },
  "pim3": {
    formula: `PIM3 logit = −1.7928 + 3.8233 x pupils fixed − 0.5378 x elective + 0.9763 x ventilated + 0.0671 x |base excess| − 0.0431 x SBP + 0.1716 x SBP²/1000 + 0.4214 x [(100 x FiO2) / PaO2] + recovery and diagnosis terms. Probability = e^logit / (1 + e^logit).`,
    note: `Straney et al., Pediatr Crit Care Med 2013;14(7):673-681 (doi:10.1097/PCC.0b013e31829760cf; PMID 23863821). Variables are collected at first contact / within the first hour of PICU admission. Pupils score only if BOTH are fixed and dilated (>3 mm). PIM3 is a population benchmarking model (risk-adjusted mortality / SMR), not an individual prognostic tool. Missing values are default-imputed to normal in the published model — enter all values for a valid estimate. DRAFT — pending clinical review.`,
    resultLabel: "Predicted mortality (%)",
    items: [
      { id: "sbp", label: "Systolic blood pressure at first contact (mmHg)", type: "number",
        hint: "First recorded SBP on admission. Record 0 only if there is no blood pressure / cardiac arrest per PIM3 instructions." },
      { id: "pupils", label: "Pupillary reaction", type: "select",
        options: [[0, "Both reactive / other (0)"], [1, "Both fixed and dilated >3 mm (1)"]] },
      { id: "pao2", label: "PaO2 (mmHg)", type: "number",
        hint: "From the first arterial blood gas, with the FiO2 at the time of that gas." },
      { id: "fio2", label: "FiO2 at the time of the PaO2 (%)", type: "number",
        hint: "Enter as a percentage, e.g. 40 for FiO2 0.40. The model term is (100 x FiO2 fraction) / PaO2." },
      { id: "be", label: "Base excess (mmol/L)", type: "number",
        hint: "Arterial or capillary. The absolute value is used in the equation — enter with or without the sign." },
      { id: "mv", label: "Mechanical ventilation at any time in the first hour", type: "check" },
      { id: "elective", label: "Elective admission", type: "check" },
      { id: "recovery", label: "Recovery from surgery / procedure", type: "select",
        options: [[0, "None"], [1, "Recovery after a non-cardiac procedure"], [2, "Recovery after cardiac surgery without bypass"], [3, "Recovery after cardiac surgery with bypass"]] },
      { id: "diag", label: "Diagnosis group", type: "select",
        hint: "Low-risk: asthma, bronchiolitis, croup, obstructive sleep apnoea, diabetic ketoacidosis, seizure disorder. High-risk: spontaneous cerebral haemorrhage, cardiomyopathy / myocarditis, hypoplastic left heart syndrome, neurodegenerative disorder, necrotising enterocolitis. Very-high-risk: cardiac arrest before admission, severe combined immunodeficiency, leukaemia / lymphoma after first induction, bone marrow transplant recipient, liver failure.",
        options: [[0, "None of the listed diagnoses"], [1, "Low-risk diagnosis"], [2, "High-risk diagnosis"], [3, "Very-high-risk diagnosis"]] }
    ],
    compute: function (v) {
      var recoveryCoef = [0, -1.5164, -0.8762, -1.2246];
      var diagCoef = [0, -2.1766, 1.0725, 1.6225];
      var lines = [];
      var missing = [];
      var logit = -1.7928;
      logit += 3.8233 * v.pupils;
      logit += -0.5378 * (v.elective ? 1 : 0);
      logit += 0.9763 * (v.mv ? 1 : 0);
      if (v.be === null || v.be === undefined) {
        missing.push("base excess");
      } else {
        logit += 0.0671 * Math.abs(v.be);
      }
      if (v.sbp === null || v.sbp === undefined) {
        missing.push("SBP");
      } else {
        logit += -0.0431 * v.sbp + 0.1716 * (v.sbp * v.sbp / 1000);
      }
      if (v.pao2 === null || v.pao2 === undefined || v.fio2 === null || v.fio2 === undefined || v.pao2 === 0) {
        missing.push("PaO2 / FiO2");
      } else {
        logit += 0.4214 * (v.fio2 / v.pao2);
      }
      logit += recoveryCoef[v.recovery] || 0;
      logit += diagCoef[v.diag] || 0;
      var prob = Math.exp(logit) / (1 + Math.exp(logit));
      var pct = Math.round(prob * 1000) / 10;
      lines.push("PIM3 logit: " + (Math.round(logit * 10000) / 10000));
      lines.push("Predicted mortality: " + pct + "%");
      if (missing.length) {
        lines.push("Not entered: " + missing.join(", ") + " — those terms were omitted. PIM3 default-imputes missing values to normal, so enter all values for a valid estimate.");
      }
      var verdict = "PIM3 predicted mortality (Straney 2013 coefficients, verified against the published model). Use for population benchmarking and risk adjustment (e.g. SMR), not for individual prognostication or treatment decisions.";
      return { total: pct, lines: lines, verdict: verdict };
    }
  }
});
