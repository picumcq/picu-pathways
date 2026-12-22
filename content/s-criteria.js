/* PICU Pathways — Phase 2 content: Diagnostic criteria (batch S) */
"use strict";
Object.assign(SCORE_DEFS, {
  "kawasaki": {
    formula: `Fever ≥ 5 days + principal clinical features (complete ≥ 4 of 5; incomplete 2–3 of 5 + supplemental criteria) — AHA criteria.`,
    note: `American Heart Association Kawasaki disease criteria: Jone et al., Circulation 2024;150(23):e481-e500 (doi:10.1161/CIR.0000000000001295; PMID 39534969), updating McCrindle et al., Circulation 2017;135(17):e927-e999 (doi:10.1161/CIR.0000000000000484; PMID 28356445). Fever is typically high-spiking and unremitting. If ≥ 4 principal features are present, the diagnosis can be made on day 4 of fever (occasionally earlier by experienced clinicians). Children with 2–3 features, and infants with prolonged unexplained fever, should be worked through the AHA incomplete Kawasaki algorithm, including echocardiography. DRAFT — pending clinical review.`,
    items: [
      { id: "fever5", label: "Fever ≥ 5 days", type: "check" },
      { id: "conjunctivitis", label: "Bilateral non-exudative conjunctival injection", type: "check" },
      { id: "rash", label: "Polymorphous rash", type: "check" },
      { id: "oral", label: "Oral mucosal changes (red / cracked lips, strawberry tongue, oropharyngeal erythema)", type: "check" },
      { id: "extremity", label: "Extremity changes (erythema / oedema of hands and feet, later periungual desquamation)", type: "check" },
      { id: "lymph", label: "Cervical lymphadenopathy ≥ 1.5 cm (usually unilateral)", type: "check" },
      { id: "anaemia", label: "Supplemental lab: anaemia for age", type: "check" },
      { id: "leukocytosis", label: "Supplemental lab: leukocytosis (WBC ≥ 15 × 10⁹/L)", type: "check" },
      { id: "thrombocytosis", label: "Supplemental lab: thrombocytosis after day 7 (platelets ≥ 450 × 10⁹/L)", type: "check" },
      { id: "alt", label: "Supplemental lab: raised ALT", type: "check" },
      { id: "albumin_low", label: "Supplemental lab: albumin ≤ 3.0 g/dL", type: "check" },
      { id: "pyuria", label: "Supplemental lab: sterile pyuria (≥ 10 WBC / high-power field)", type: "check" },
      { id: "echo_z", label: "Echocardiography positive: coronary artery z-score ≥ 2.5 (LAD or RCA), aneurysm, or ≥ 3 other suggestive features", type: "check" }
    ],
    compute: function (v) {
      var features = (v.conjunctivitis ? 1 : 0) + (v.rash ? 1 : 0) + (v.oral ? 1 : 0) + (v.extremity ? 1 : 0) + (v.lymph ? 1 : 0);
      var labs = (v.anaemia ? 1 : 0) + (v.leukocytosis ? 1 : 0) + (v.thrombocytosis ? 1 : 0) + (v.alt ? 1 : 0) + (v.albumin_low ? 1 : 0) + (v.pyuria ? 1 : 0);
      var lines = ["Principal features present: " + features + " of 5.", "Supplemental laboratory criteria present: " + labs + " of 6."];
      var verdict;
      if (!v.fever5) {
        verdict = "Fever ≥ 5 days not documented — Kawasaki criteria cannot be applied yet; reassess as the fever course evolves (diagnosis may still be made earlier if ≥ 4 features are present).";
      } else if (features >= 4) {
        verdict = "Complete Kawasaki disease — fever ≥ 5 days with ≥ 4 principal features. Criteria met.";
        lines.push("Proceed to echocardiography, baseline labs and treatment (IVIG / aspirin per pathway) without waiting for supplemental criteria.");
      } else if (features >= 2) {
        lines.push(v.echo_z ? "Echocardiogram is positive by AHA supplemental criteria." : "Echocardiogram not recorded as positive — obtain / review coronary z-scores.");
        if (labs >= 3 || v.echo_z) {
          verdict = "Incomplete Kawasaki disease — fever with 2–3 principal features, supported by supplemental laboratory criteria and / or a positive echocardiogram, per the AHA incomplete Kawasaki algorithm. Treat as Kawasaki disease.";
        } else {
          verdict = "Possible incomplete Kawasaki disease — fever with 2–3 principal features but fewer than 3 supplemental laboratory criteria and no positive echocardiogram yet. Follow the AHA algorithm: check CRP / ESR and supplemental labs, obtain echocardiography, and reassess daily.";
        }
        lines.push("AHA supplemental threshold: ≥ 3 of the 6 laboratory criteria, or a positive echocardiogram, supports treatment in incomplete disease.");
      } else {
        verdict = "Criteria not met — fever with fewer than 2 principal features. Consider alternative diagnoses; if fever persists, re-examine daily for evolving features and consider the incomplete Kawasaki algorithm, especially in infants.";
      }
      return { total: features, max: 5, lines: lines, verdict: verdict };
    }
  },
  "misc-crit": {
    formula: `Age < 21 y + fever + severe illness requiring hospitalisation + ≥ 2 organ systems + laboratory inflammation + SARS-CoV-2 link + no alternative diagnosis — CDC MIS-C case definition (2023).`,
    note: `CSTE/CDC MIS-C surveillance case definition, effective 1 Jan 2023 (CDC, cdc.gov/mis/hcp/case-definition-reporting). All core elements must be present together with involvement of at least 2 organ systems. CRP ≥ 3.0 mg/dL (30 mg/L) is the laboratory inflammation threshold in the 2023 definition. SARS-CoV-2 link: positive PCR, antigen or serology, or exposure within 60 days before hospitalisation. DRAFT — pending clinical review.`,
    items: [
      { id: "age_lt21", label: "Age < 21 years", type: "check" },
      { id: "fever", label: "Fever ≥ 38.0 °C (documented or subjective)", type: "check" },
      { id: "hospitalised", label: "Illness severe enough to require hospitalisation", type: "check" },
      { id: "sys_cardiac", label: "Organ system: cardiac (e.g. raised troponin / BNP, ventricular dysfunction, coronary changes, arrhythmia)", type: "check" },
      { id: "sys_mucocut", label: "Organ system: mucocutaneous (rash, conjunctivitis, mucosal changes, extremity changes)", type: "check" },
      { id: "sys_shock", label: "Organ system: shock / hypotension", type: "check" },
      { id: "sys_coag", label: "Organ system: coagulopathy (e.g. raised D-dimer, prolonged PT / aPTT, low fibrinogen)", type: "check" },
      { id: "sys_gi", label: "Organ system: gastrointestinal (abdominal pain, vomiting, diarrhoea, hepatitis, ileus)", type: "check" },
      { id: "sys_haem", label: "Organ system: haematologic (cytopenias, e.g. lymphopenia, thrombocytopenia, anaemia)", type: "check" },
      { id: "sys_neuro", label: "Organ system: neurologic (encephalopathy, headache, meningism, focal signs)", type: "check" },
      { id: "sys_resp", label: "Organ system: respiratory (hypoxaemia, respiratory distress, infiltrates)", type: "check" },
      { id: "sys_renal", label: "Organ system: renal (acute kidney injury, raised creatinine)", type: "check" },
      { id: "crp_high", label: "Laboratory evidence of inflammation: CRP ≥ 3.0 mg/dL (30 mg/L)", type: "check" },
      { id: "sars_link", label: "SARS-CoV-2 link: positive PCR / antigen / serology, or exposure within 60 days", type: "check" },
      { id: "no_alt_dx", label: "No alternative plausible diagnosis", type: "check" }
    ],
    compute: function (v) {
      var systems = (v.sys_cardiac ? 1 : 0) + (v.sys_mucocut ? 1 : 0) + (v.sys_shock ? 1 : 0) + (v.sys_coag ? 1 : 0) + (v.sys_gi ? 1 : 0) + (v.sys_haem ? 1 : 0) + (v.sys_neuro ? 1 : 0) + (v.sys_resp ? 1 : 0) + (v.sys_renal ? 1 : 0);
      var missing = [];
      if (!v.age_lt21) missing.push("age < 21 years");
      if (!v.fever) missing.push("fever ≥ 38.0 °C");
      if (!v.hospitalised) missing.push("illness severe enough for hospitalisation");
      if (!v.crp_high) missing.push("CRP ≥ 3.0 mg/dL");
      if (!v.sars_link) missing.push("SARS-CoV-2 link");
      if (!v.no_alt_dx) missing.push("exclusion of an alternative plausible diagnosis");
      var lines = ["Organ systems involved: " + systems + " (≥ 2 required)."];
      var verdict;
      if (missing.length === 0 && systems >= 2) {
        verdict = "Meets the CDC MIS-C case definition (2023) — all core elements present with ≥ 2 organ systems involved.";
      } else {
        verdict = "Does NOT meet the CDC MIS-C case definition (2023) as documented.";
        if (systems < 2) lines.push("Fewer than 2 organ systems involved.");
        if (missing.length) lines.push("Missing core element(s): " + missing.join("; ") + ".");
        lines.push("A case that does not meet the definition may still need treatment on clinical grounds — discuss with rheumatology / infectious diseases and consider mimics (Kawasaki disease, sepsis, toxic shock, HLH).");
      }
      return { total: systems, lines: lines, verdict: verdict };
    }
  },
  "hlh2004": {
    formula: `HLH-2004: ≥ 5 of 8 criteria — or a molecular diagnosis consistent with HLH.`,
    note: `HLH-2004 diagnostic criteria (Histiocyte Society): Henter et al., Pediatr Blood Cancer 2007;48(2):124-131 (doi:10.1002/pbc.21039; PMID 16937360). A molecular diagnosis consistent with HLH (e.g. PRF1, UNC13D, STX11, STXBP2 defects) establishes the diagnosis on its own, without needing 5 of 8. Do not delay treatment in a deteriorating child while awaiting NK-cell activity or sCD25 results. DRAFT — pending clinical review.`,
    items: [
      { id: "fever", label: "Fever", type: "check" },
      { id: "splenomegaly", label: "Splenomegaly", type: "check" },
      { id: "cytopenias", label: "Cytopenias affecting ≥ 2 lineages (haemoglobin < 90 g/L, platelets < 100 × 10⁹/L, neutrophils < 1.0 × 10⁹/L; haemoglobin < 100 g/L in infants < 4 weeks)", type: "check" },
      { id: "trig_fibrinogen", label: "Hypertriglyceridemia (fasting ≥ 3.0 mmol/L) and / or hypofibrinogenemia (≤ 1.5 g/L)", type: "check" },
      { id: "haemophagocytosis", label: "Haemophagocytosis in bone marrow, spleen or lymph nodes (no evidence of malignancy)", type: "check" },
      { id: "nk_low", label: "Low or absent NK-cell activity", type: "check" },
      { id: "ferritin", label: "Ferritin ≥ 500 µg/L", type: "check" },
      { id: "scd25", label: "Soluble CD25 (soluble IL-2 receptor) raised (≥ 2400 U/mL)", type: "check" }
    ],
    compute: function (v) {
      var ids = ["fever", "splenomegaly", "cytopenias", "trig_fibrinogen", "haemophagocytosis", "nk_low", "ferritin", "scd25"];
      var n = 0;
      for (var i = 0; i < ids.length; i++) { if (v[ids[i]]) n++; }
      var lines = ["Criteria present: " + n + " of 8 (≥ 5 required)."];
      var verdict;
      if (n >= 5) {
        verdict = "HLH-2004 criteria MET — ≥ 5 of 8 criteria. Urgent haematology involvement; look for the trigger (infection, malignancy, rheumatologic disease, primary HLH) in parallel with treatment.";
      } else {
        verdict = "HLH-2004 criteria NOT yet met — fewer than 5 of 8 criteria documented.";
        lines.push("HLH can evolve: repeat ferritin, blood counts, fibrinogen and triglycerides, and pursue pending NK activity / sCD25 and marrow examination if suspicion remains high.");
        lines.push("A molecular diagnosis consistent with HLH establishes the diagnosis independently of the 5-of-8 count.");
      }
      return { total: n, max: 8, lines: lines, verdict: verdict };
    }
  },
  "jones": {
    formula: `Evidence of preceding GAS infection + 2 major, or 1 major + 2 minor criteria — Revised Jones criteria (AHA 2015).`,
    note: `Revised Jones criteria, AHA 2015: Gewitz et al., Circulation 2015;131(20):1806-1818 (doi:10.1161/CIR.0000000000000205; PMID 25908771), for acute rheumatic fever (ARF). Population risk matters: in moderate / high-risk populations, monoarthritis counts as a major criterion and monoarthralgia as a minor criterion, and the fever and inflammatory-marker thresholds are lower (fever ≥ 38.0 °C, ESR ≥ 30 mm/h). In low-risk populations polyarthralgia is a minor criterion only and ESR ≥ 60 mm/h / CRP ≥ 3.0 mg/dL apply. Echocardiographic subclinical carditis counts as a major criterion in all populations. DRAFT — pending clinical review.`,
    items: [
      { id: "gas", label: "Evidence of preceding group A streptococcal infection (raised / rising ASO or anti-DNase B, positive throat culture or rapid antigen test, or recent scarlet fever)", type: "check" },
      { id: "recurrent", label: "Recurrent episode (previous ARF or established rheumatic heart disease)", type: "check" },
      { id: "carditis", label: "MAJOR: carditis — clinical and / or subclinical (echocardiographic)", type: "check" },
      { id: "polyarthritis", label: "MAJOR: polyarthritis (monoarthritis in moderate / high-risk populations)", type: "check" },
      { id: "chorea", label: "MAJOR: Sydenham chorea", type: "check" },
      { id: "erythema_marginatum", label: "MAJOR: erythema marginatum", type: "check" },
      { id: "nodules", label: "MAJOR: subcutaneous nodules", type: "check" },
      { id: "polyarthralgia", label: "MINOR: polyarthralgia (monoarthralgia in moderate / high-risk populations)", type: "check" },
      { id: "fever", label: "MINOR: fever ≥ 38.5 °C (≥ 38.0 °C in moderate / high-risk populations)", type: "check" },
      { id: "inflammatory", label: "MINOR: ESR ≥ 60 mm/h and / or CRP ≥ 3.0 mg/dL (ESR ≥ 30 mm/h in moderate / high-risk populations)", type: "check" },
      { id: "pr_prolonged", label: "MINOR: prolonged PR interval for age (unless carditis is counted as a major criterion)", type: "check" }
    ],
    compute: function (v) {
      var major = (v.carditis ? 1 : 0) + (v.polyarthritis ? 1 : 0) + (v.chorea ? 1 : 0) + (v.erythema_marginatum ? 1 : 0) + (v.nodules ? 1 : 0);
      var minor = (v.polyarthralgia ? 1 : 0) + (v.fever ? 1 : 0) + (v.inflammatory ? 1 : 0) + (v.pr_prolonged ? 1 : 0);
      var lines = ["Major criteria: " + major + ". Minor criteria: " + minor + "."];
      lines.push("Recurrent ARF: with evidence of preceding GAS infection, 2 major, or 1 major + 2 minor, or 3 minor criteria are acceptable for the diagnosis.");
      lines.push("Chorea and indolent carditis may present months after the GAS infection and can be diagnosed without other criteria or proven GAS evidence — seek specialist advice.");
      var verdict;
      if (!v.gas) {
        verdict = "Cannot diagnose ARF — evidence of a preceding group A streptococcal infection is required (except for chorea / indolent carditis presentations). Obtain ASO / anti-DNase B titres and throat culture if not already done.";
      } else if (major >= 2 || (major >= 1 && minor >= 2)) {
        verdict = "Revised Jones criteria MET for an initial episode of acute rheumatic fever — GAS evidence plus 2 major, or 1 major + 2 minor criteria.";
      } else if (v.recurrent && minor >= 3) {
        verdict = "Revised Jones criteria MET for recurrent acute rheumatic fever — GAS evidence plus 3 minor criteria in a patient with previous ARF / rheumatic heart disease.";
      } else {
        verdict = "Revised Jones criteria NOT met as documented — GAS evidence is present but the major / minor combination is insufficient (need 2 major, or 1 major + 2 minor; recurrent episodes: 3 minor also acceptable).";
      }
      return { total: major + minor, lines: lines, verdict: verdict };
    }
  },
  "kdigo": {
    formula: `AKI stage = the higher of the creatinine stage and the urine-output stage — KDIGO, with pRIFLE equivalents.`,
    note: `KDIGO AKI Work Group, Kidney Int Suppl 2012;2(1):1-138 (doi:10.1038/kisup.2012.1); pRIFLE: Akcan-Arikan et al., Kidney Int 2007;71(10):1028-1035 (doi:10.1038/sj.ki.5002231; PMID 17396113). KDIGO AKI staging as adapted for children, shown alongside the pRIFLE categories (Risk / Injury / Failure, based on estimated creatinine clearance change and urine output). Stage by whichever criterion — creatinine or urine output — gives the higher stage. A creatinine rise ≥ 0.3 mg/dL (26.5 µmol/L) within 48 h is Stage 1 even if the ratio to baseline is < 1.5×. DRAFT — pending clinical review.`,
    items: [
      { id: "creat_stage", label: "Serum creatinine criterion", type: "select",
        options: [[0, "No rise / < 1.5× baseline (Stage 0)"], [1, "Rise ≥ 0.3 mg/dL within 48 h (Stage 1)"], [1, "1.5–1.9× baseline (Stage 1)"], [2, "2.0–2.9× baseline (Stage 2)"], [3, "≥ 3× baseline, or ≥ 4.0 mg/dL, or dialysis started (Stage 3)"]] },
      { id: "uo_stage", label: "Urine output criterion", type: "select",
        options: [[0, "≥ 0.5 mL/kg/h throughout (Stage 0)"], [1, "< 0.5 mL/kg/h for 6–12 h (Stage 1)"], [2, "< 0.5 mL/kg/h for ≥ 12 h (Stage 2)"], [3, "< 0.3 mL/kg/h for ≥ 24 h, or anuria for ≥ 12 h (Stage 3)"]] }
    ],
    compute: function (v) {
      var creat = (v.creat_stage == null ? 0 : v.creat_stage);
      var uo = (v.uo_stage == null ? 0 : v.uo_stage);
      var stage = Math.max(creat, uo);
      var prifle = ["—", "Risk", "Injury", "Failure"];
      var lines = ["Creatinine stage: " + creat + ". Urine-output stage: " + uo + ".", "pRIFLE equivalent: " + prifle[stage] + (stage === 1 ? " (estimated CrCl decrease > 25%)" : stage === 2 ? " (estimated CrCl decrease > 50%)" : stage === 3 ? " (estimated CrCl decrease > 75%, or < 35 mL/min/1.73 m²)" : "") + "."];
      var verdict;
      if (stage === 0) {
        verdict = "No AKI by KDIGO criteria as documented — neither the creatinine nor the urine-output criterion is met.";
      } else {
        verdict = "AKI Stage " + stage + " (KDIGO) — staged by the higher of the creatinine and urine-output criteria.";
        if (stage === 3) lines.push("Stage 3: involve nephrology early; review nephrotoxins, fluid status and indications for kidney replacement therapy.");
        else lines.push("Review nephrotoxic drugs and perfusion, monitor creatinine and urine output, and re-stage at least daily.");
      }
      return { total: stage, max: 3, lines: lines, verdict: verdict };
    }
  },
  "isth-dic": {
    formula: `ISTH overt DIC score: platelets + fibrin-related marker + PT prolongation + fibrinogen. Score ≥ 5 = overt DIC.`,
    note: `ISTH scoring system for overt DIC: Taylor et al., Thromb Haemost 2001;86(5):1327-1330 (PMID 11816725). Use only in a patient with an underlying disorder known to be associated with DIC. If the score is < 5, repeat the score in 1–2 days — non-overt DIC may evolve. The fibrin-related marker is D-dimer or fibrin degradation products, graded by the local assay ranges. DRAFT — pending clinical review.`,
    resultLabel: "ISTH DIC score",
    max: 8,
    items: [
      { id: "platelets", label: "Platelet count (× 10⁹/L)", type: "select",
        options: [[0, "> 100 (0)"], [1, "50–100 (1)"], [2, "< 50 (2)"]] },
      { id: "ddimer", label: "Fibrin-related marker (D-dimer / FDPs)", type: "select",
        options: [[0, "No increase (0)"], [2, "Moderate increase (2)"], [3, "Strong increase (3)"]] },
      { id: "pt", label: "PT prolongation above the upper reference limit", type: "select",
        options: [[0, "< 3 s (0)"], [1, "3–6 s (1)"], [2, "> 6 s (2)"]] },
      { id: "fibrinogen", label: "Fibrinogen level", type: "select",
        options: [[0, "> 1.0 g/L (0)"], [1, "≤ 1.0 g/L (1)"]] }
    ],
    compute: function (v) {
      var total = (v.platelets || 0) + (v.ddimer || 0) + (v.pt || 0) + (v.fibrinogen || 0);
      var lines = ["Total ISTH score: " + total + " of 8."];
      var verdict;
      if (total >= 5) {
        verdict = "Score ≥ 5 — compatible with OVERT DIC. Repeat the score daily and treat the underlying cause; involve haematology.";
      } else {
        verdict = "Score < 5 — not overt DIC at present (suggestive of non-overt DIC if the clinical picture fits). Repeat the score in 1–2 days.";
        lines.push("A rising trend matters more than a single value — trend platelets, PT, fibrinogen and D-dimer.");
      }
      return { total: total, max: 8, lines: lines, verdict: verdict };
    }
  },
  "cairo-bishop": {
    formula: `Laboratory TLS: ≥ 2 metabolic abnormalities within 3 days before to 7 days after starting chemotherapy. Clinical TLS: laboratory TLS + ≥ 1 clinical feature — Cairo–Bishop.`,
    note: `Cairo–Bishop definition of tumour lysis syndrome: Cairo & Bishop, Br J Haematol 2004;127(1):3-11 (doi:10.1111/j.1365-2141.2004.05094.x; PMID 15384972). Each laboratory abnormality counts either at the stated absolute threshold or as a 25% change from baseline. Clinical TLS is graded 1–5 by the most severe clinical feature (creatinine rise, arrhythmia, seizure). Phosphate threshold shown is the paediatric value (≥ 6.5 mg/dL / 2.1 mmol/L); the adult phosphate threshold is ≥ 4.5 mg/dL. DRAFT — pending clinical review.`,
    items: [
      { id: "uric_acid", label: "LAB: uric acid ≥ 8 mg/dL (476 µmol/L) or 25% increase from baseline", type: "check" },
      { id: "potassium", label: "LAB: potassium ≥ 6.0 mmol/L or 25% increase from baseline", type: "check" },
      { id: "phosphate", label: "LAB: phosphate ≥ 6.5 mg/dL (2.1 mmol/L, children) or 25% increase from baseline", type: "check" },
      { id: "calcium", label: "LAB: corrected calcium ≤ 7 mg/dL (1.75 mmol/L) or 25% decrease from baseline", type: "check" },
      { id: "creatinine", label: "CLINICAL: creatinine ≥ 1.5× the upper limit of normal for age", type: "check" },
      { id: "arrhythmia", label: "CLINICAL: cardiac arrhythmia or sudden death", type: "check" },
      { id: "seizure", label: "CLINICAL: seizure", type: "check" }
    ],
    compute: function (v) {
      var lab = (v.uric_acid ? 1 : 0) + (v.potassium ? 1 : 0) + (v.phosphate ? 1 : 0) + (v.calcium ? 1 : 0);
      var clinical = (v.creatinine ? 1 : 0) + (v.arrhythmia ? 1 : 0) + (v.seizure ? 1 : 0);
      var lines = ["Laboratory abnormalities: " + lab + " of 4 (≥ 2 required). Clinical features: " + clinical + " of 3."];
      var verdict;
      if (lab >= 2 && clinical >= 1) {
        verdict = "CLINICAL tumour lysis syndrome — laboratory TLS plus ≥ 1 clinical feature (Cairo–Bishop).";
        lines.push("Grade clinical TLS 1–5 by the worst feature: creatinine 1.5× ULN = grade 1, rising multiples grade higher; non-life-threatening arrhythmia / single brief seizure grade 2–3, life-threatening arrhythmia or prolonged / repeated seizures grade 4, death grade 5.");
        lines.push("Escalate: aggressive hydration, rasburicase / allopurinol per pathway, continuous cardiac monitoring, and early nephrology involvement for kidney replacement therapy thresholds.");
      } else if (lab >= 2) {
        verdict = "LABORATORY tumour lysis syndrome — ≥ 2 metabolic abnormalities in the Cairo–Bishop window, without a clinical feature yet.";
        lines.push("Maximise prevention / treatment now (hydration, urate-lowering therapy, electrolyte correction) and monitor closely for a clinical feature, which would upgrade this to clinical TLS.");
      } else {
        verdict = "Tumour lysis syndrome NOT met — fewer than 2 laboratory abnormalities documented in the window from 3 days before to 7 days after chemotherapy.";
        lines.push("Continue TLS prophylaxis and scheduled electrolyte monitoring in at-risk patients; a single abnormality still needs correction in its own right (especially potassium).");
      }
      return { total: lab, max: 4, lines: lines, verdict: verdict };
    }
  },
  "brain-death-crit": {
    formula: `Prerequisites all met + complete brainstem examination + apnoea test + two examinations by different attending physicians — paediatric brain death (death by neurologic criteria).`,
    note: `Based on Nakagawa et al., Pediatrics 2011;128(3):e720-e740 (doi:10.1542/peds.2011-1511; PMID 21873704), updated by Greer et al., Neurology 2023;101(24):1112-1132 (doi:10.1212/WNL.0000000000207740; PMID 37821233) (AAN/AAP/CNS/SCCM consensus guideline on brain death / death by neurologic criteria). Observation periods between examinations (2011): 24 h for term neonates to 30 days of age, and 12 h for infants and children > 30 days to 18 years. The 2023 consensus standardises prerequisites, examination and apnoea testing across ages — follow your institution's current policy and local law. Ancillary testing is used only when parts of the examination or apnoea test cannot be completed safely. This checklist supports, and never replaces, the formal institutional declaration process. DRAFT — pending clinical review.`,
    items: [
      { id: "normothermia", label: "PREREQUISITE: normothermia — core temperature ≥ 36 °C", type: "check" },
      { id: "normotension", label: "PREREQUISITE: normotension — systolic / mean arterial pressure appropriate for age (no untreated hypotension)", type: "check" },
      { id: "drugs_excluded", label: "PREREQUISITE: sedative, anaesthetic and neuromuscular-blocking drug effects excluded or cleared (adequate time / levels, train-of-four if a paralytic was used)", type: "check" },
      { id: "metabolic_corrected", label: "PREREQUISITE: severe electrolyte, acid–base, endocrine and metabolic derangements corrected", type: "check" },
      { id: "irreversible_cause", label: "PREREQUISITE: irreversible cause of coma established, with neuroimaging / history consistent with the examination", type: "check" },
      { id: "coma", label: "EXAMINATION: coma — no response to central painful stimulation (no motor response other than spinal reflexes)", type: "check" },
      { id: "pupils", label: "EXAMINATION: absent pupillary light reflex (pupils mid-position to dilated)", type: "check" },
      { id: "corneal", label: "EXAMINATION: absent corneal reflexes", type: "check" },
      { id: "oculo", label: "EXAMINATION: absent oculocephalic and oculovestibular (cold caloric) reflexes", type: "check" },
      { id: "gag_cough", label: "EXAMINATION: absent gag and cough reflexes", type: "check" },
      { id: "no_spont_resp", label: "EXAMINATION: no spontaneous respiratory effort", type: "check" },
      { id: "apnoea", label: "APNOEA TEST: performed with no respirations observed, and PaCO2 ≥ 60 mmHg and ≥ 20 mmHg above the pre-test baseline (with normal pH strategy per institutional policy)", type: "check" },
      { id: "two_exams", label: "Two examinations by two different attending physicians, separated by the required observation period (24 h: term neonates to 30 days; 12 h: > 30 days to 18 years)", type: "check" }
    ],
    compute: function (v) {
      var labels = {
        normothermia: "normothermia (core temperature ≥ 36 °C)",
        normotension: "normotension for age",
        drugs_excluded: "drug effects excluded / cleared",
        metabolic_corrected: "severe metabolic derangement corrected",
        irreversible_cause: "irreversible cause established",
        coma: "coma with no response to central pain",
        pupils: "absent pupillary light reflex",
        corneal: "absent corneal reflex",
        oculo: "absent oculocephalic / oculovestibular reflexes",
        gag_cough: "absent gag / cough reflexes",
        no_spont_resp: "no spontaneous respiratory effort",
        apnoea: "apnoea test meeting the PaCO2 criteria",
        two_exams: "two examinations by different attending physicians with the required observation period"
      };
      var ids = Object.keys(labels);
      var missing = [];
      for (var i = 0; i < ids.length; i++) { if (!v[ids[i]]) missing.push(labels[ids[i]]); }
      var lines = ["Checklist items complete: " + (ids.length - missing.length) + " of " + ids.length + "."];
      var verdict;
      if (missing.length === 0) {
        verdict = "Criteria FULFILLED — all prerequisites, the complete brainstem examination, the apnoea test and the two-examiner requirement are documented. Brain death may be declared following the institutional process; the time of death is the time the apnoea-test blood gas result was obtained (or the second examination, per local policy).";
      } else {
        verdict = "Criteria NOT fulfilled — brain death cannot be declared on this checklist.";
        lines.push("Missing / incomplete: " + missing.join("; ") + ".");
        lines.push("Do not proceed to declaration until every prerequisite is corrected and the full examination and apnoea test are complete; if a component cannot be completed safely, use ancillary testing per institutional policy.");
      }
      return { total: ids.length - missing.length, max: ids.length, lines: lines, verdict: verdict };
    }
  }
});
