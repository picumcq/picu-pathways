/* PICU Pathways — Phase 2 content: Miscellaneous drugs (anticonvulsants, osmotherapy, electrolytes, endocrine, antimicrobials) */
"use strict";
Object.assign(DRUG_CONTENT, {
  "levetiracetam": {
    dosePerKg: 60,
    infusion: `• Status epilepticus load: **60 mg/kg IV** (range **40–60 mg/kg**), max **4500 mg**, infused over 15 min.
• Maintenance: **10–30 mg/kg/day** divided q12h IV or PO (start at 10 mg/kg/dose q12h and titrate).
• No continuous infusion; convert IV to PO 1:1 when enteral route is available.`,
    preparation: `• Supplied as 100 mg/mL concentrate; dilute in 100 mL compatible fluid (0.9% saline, LR or D5W) and infuse over 15 min.
• Stable and widely compatible; do not mix with other drugs in the same syringe or bag.
• Oral solution and tablets are bioequivalent — use the enteral route as soon as feasible.`,
    renal: `• Renal dose adjustment IS required — levetiracetam is renally cleared.
• Reduce total daily dose by ~50% in moderate–severe renal impairment and extend the interval (e.g. q24h in severe impairment / ESRD).
• Give a supplemental dose after haemodialysis (~50% is removed by a 4 h session).`,
    contraindications: `• Hypersensitivity to levetiracetam (rare).
• No absolute contraindications in status epilepticus — do not delay the load.
• Use caution with a history of behavioural or psychiatric reactions to levetiracetam.`,
    sideEffects: `• Somnolence, dizziness, irritability and behavioural change (aggression, agitation) — most common in children.
• Asthenia, headache, decreased appetite.
• Rare: Stevens–Johnson syndrome, cytopenias, hepatic failure.`,
    source: `American Epilepsy Society (AES) guideline, Treatment of Convulsive Status Epilepticus (Glauser et al., Epilepsia 2016): levetiracetam 60 mg/kg IV (max 4500 mg) as a second-line agent — the dosing used in the ESETT trial (NEJM 2019). Status epilepticus loading is not a labelled KEPPRA indication; the 15-minute infusion follows the KEPPRA (levetiracetam) injection product label (DailyMed, UCB, Inc.).`
  },
  "fosphenytoin": {
    dosePerKg: 20,
    infusion: `• Status epilepticus load: **20 mg PE/kg IV** (PE = phenytoin equivalents), max **1500 mg PE**.
• Rate: ≤ **2 mg PE/kg/min**, and never faster than **150 mg PE/min** — slow or stop if hypotension or arrhythmia occurs.
• Continuous ECG and blood pressure monitoring during and for 10–20 min after the infusion.
• Maintenance phenytoin/fosphenytoin: ~5 mg/kg/day divided q12h, guided by phenytoin levels.`,
    preparation: `• Supplied as 75 mg/mL (50 mg PE/mL); dilute in 0.9% saline or D5W to 1.5–25 mg PE/mL.
• Refrigerate; do not use if particulate matter is present.
• Always prescribe and dispense in phenytoin equivalents (PE) to avoid dosing errors.
• IM route is acceptable for non-status dosing when IV access is unavailable.`,
    renal: `• No renal dose adjustment for the loading dose.
• In renal failure, hypoalbuminaemia and critical illness the free (unbound) phenytoin fraction rises — monitor FREE phenytoin levels, not just total levels, and reduce maintenance doses as guided.`,
    contraindications: `• Sinus bradycardia, sino-atrial block, second/third-degree AV block, Adams–Stokes syndrome.
• Hypersensitivity to phenytoin or other hydantoins.
• Prior phenytoin-induced hepatotoxicity or serious rash.
• Caution: hypotension, severe cardiac disease, porphyria.`,
    sideEffects: `• Hypotension and arrhythmias (bradycardia, AV block) with rapid infusion — the main acute risk.
• Pruritus and paraesthesia (transient, rate-related), nystagmus, ataxia, dizziness.
• With ongoing phenytoin therapy: gingival hyperplasia, coarsened facies, Stevens–Johnson syndrome (risk higher with HLA-B*1502).`,
    source: `DailyMed: CEREBYX (fosphenytoin sodium) injection — US FDA product label, Pfizer Inc., label updated 2025 (paediatric status epilepticus loading dose 15-20 mg PE/kg at up to 2 mg PE/kg/min, max 150 mg PE/min).`
  },
  "mannitol": {
    dosePerKg: 1,
    infusion: `• Impending herniation / acute raised ICP: **1 g/kg IV** (range **0.25–1 g/kg**) of 20% mannitol over 15–20 min.
• Effect begins within 15–30 min and lasts ~2–6 h; repeat only with neurosurgical / PICU senior guidance and osmolar monitoring.
• Give via a large vein; central access preferred for repeated doses.`,
    preparation: `• Use 20% solution (200 mg/mL); check for crystals — warm the vial and use an in-line filter if crystals were present.
• Give with a filter needle/administration set per local policy.
• Monitor serum osmolality and osmolar gap, sodium, potassium and urine output with repeated dosing.`,
    renal: `• NO adjustment makes mannitol safe in established renal failure — it is contraindicated in anuric / severe renal failure because it cannot be excreted and causes volume overload.
• In renal impairment use hypertonic saline instead and seek senior advice.`,
    contraindications: `• Anuria / severe renal failure, severe dehydration.
• Active intracranial haemorrhage (except during craniotomy), severe pulmonary oedema or cardiac failure.
• Caution with a disrupted blood–brain barrier — rebound cerebral oedema can occur with repeated doses.`,
    sideEffects: `• Osmotic diuresis → hypovolaemia, hypotension and electrolyte loss (hypokalaemia, hyponatraemia or hypernatraemia).
• Acute kidney injury with high cumulative doses / high osmolar gap (keep osmolar gap < 20 mOsm/kg).
• Rebound rise in ICP, pulmonary oedema during the initial volume expansion phase.`,
    source: `DailyMed: MANNITOL injection — US FDA product label, Hospira, Inc., label updated 2026.`
  },
  "hypertonic-saline": {
    dosePerKg: 3,
    infusion: `• Raised ICP / impending herniation: **3 mL/kg of 3% saline** (range **2–5 mL/kg**, max **250 mL**) IV over 10–20 min.
• May be repeated with senior guidance while serum sodium remains < 160 mmol/L.
• Continuous 3% infusion (typically 0.1–1 mL/kg/h) may be used in neurocritical care with frequent sodium monitoring.`,
    preparation: `• 3% saline = 0.5 mEq/mL sodium. Bolus may be given peripherally in an emergency via a large vein; a central line is preferred for repeated boluses and is required for continuous infusion.
• Check serum sodium before and 1–2 h after boluses, then at least q4–6h during therapy.
• Compatible with most resuscitation drugs via a separate lumen; do not mix in the same syringe.`,
    renal: `• No renal dose adjustment for bolus therapy.
• Use caution in renal impairment and fluid overload — monitor sodium, chloride and volume status closely; hyperchloraemic metabolic acidosis may limit continued use.`,
    contraindications: `• No absolute contraindication in impending herniation — do not delay the bolus.
• Caution: pre-existing hypernatraemia (Na > 160 mmol/L), severe hyperchloraemia / acidosis, pulmonary oedema or cardiac failure.`,
    sideEffects: `• Hypernatraemia and hyperchloraemic metabolic acidosis.
• Volume overload / pulmonary oedema, phlebitis and tissue necrosis with peripheral extravasation.
• Rapid sodium shifts: avoid abrupt falls in sodium after prolonged therapy (rebound cerebral oedema).`,
    source: `DailyMed: SODIUM CHLORIDE 3% injection — US FDA product label, Fresenius Kabi USA, LLC, revised 2020.`
  },
  "calcium-gluconate": {
    dosePerKg: 60,
    infusion: `• Dose: **60 mg/kg IV** (range **50–100 mg/kg**) = **0.6 mL/kg of 10% calcium gluconate**, max **3 g per dose**.
• Give SLOWLY IV over 30–60 min for hypocalcaemia; over 10–20 min in symptomatic / emergency situations, with continuous ECG monitoring.
• Stop or slow the infusion if bradycardia develops.`,
    preparation: `• 10% calcium gluconate = 100 mg/mL (0.465 mEq/mL elemental calcium). Dilute in 0.9% saline or D5W.
• NEVER give IM or SC — severe tissue necrosis. IV only; central line preferred, large peripheral vein acceptable with care.
• Incompatible with sodium bicarbonate and phosphate-containing solutions (precipitation) — flush the line between drugs.`,
    renal: `• No renal dose adjustment for acute correction of symptomatic hypocalcaemia.
• In chronic renal failure use with caution and monitor ionised calcium — risk of hypercalcaemia and metastatic calcification with repeated dosing and concurrent vitamin D therapy.`,
    contraindications: `• Caution with digoxin therapy — calcium potentiates digoxin toxicity and arrhythmias; give slowly with ECG monitoring, or correct by other means first if possible.
• Hypercalcaemia.
• Avoid rapid IV push in neonates (bradycardia / arrest risk).`,
    sideEffects: `• Bradycardia, hypotension and arrhythmias with rapid administration; cardiac arrest if pushed fast.
• Extravasation → tissue necrosis and calcinosis cutis.
• Hypercalcaemia with over-correction; chalky taste, flushing and a feeling of warmth during infusion.`,
    source: `DailyMed: CALCIUM GLUCONATE injection — US FDA product label, Fresenius Kabi USA, LLC, label updated 2026.`
  },
  "sodium-bicarbonate": {
    dosePerKg: 1,
    infusion: `• Dose: **1 mEq/kg IV** (in neonates and small infants **0.5 mEq/kg** is often used).
• Give over 30–60 min for metabolic acidosis; faster only in arrest / life-threatening hyperkalaemia per resuscitation guidance.
• Use only with adequate ventilation — bicarbonate generates CO₂ that must be exhaled. Recheck blood gas and potassium after the dose.`,
    preparation: `• 8.4% solution = 1 mEq/mL; dilute 1:1 with sterile water or D5W in neonates to give 4.2% (0.5 mEq/mL) and to reduce osmolarity.
• Incompatible with calcium salts (precipitation) and many catecholamines — use a separate line or flush thoroughly.
• Indications are narrow: severe metabolic acidosis with haemodynamic compromise, life-threatening hyperkalaemia, sodium-channel blocker toxicity, urine alkalinisation.`,
    renal: `• No renal dose adjustment — but bicarbonate IS the treatment often used for acidosis of renal failure; in oliguric renal failure watch for sodium and volume overload, and involve nephrology early regarding dialysis.`,
    contraindications: `• Inadequate ventilation / respiratory acidosis that is not being corrected — CO₂ retention will worsen intracellular acidosis.
• Hypochloraemic alkalosis, hypernatraemia, hypocalcaemia (correct calcium first or concurrently).
• Not a routine arrest drug — reserve for specific indications.`,
    sideEffects: `• Hypernatraemia and hyperosmolality (especially undiluted 8.4% in neonates — intraventricular haemorrhage risk).
• Hypokalaemia, decreased ionised calcium, volume overload.
• Paradoxical intracellular / CSF acidosis from generated CO₂; extravasation causes tissue necrosis.`,
    source: `DailyMed: SODIUM BICARBONATE injection — US FDA product label, Hospira, Inc., revised 2025.`
  },
  "dextrose": {
    dosePerKg: 5,
    infusion: `• Hypoglycaemia: **5 mL/kg of D10** = **0.5 g/kg** IV/IO bolus.
• Recheck blood glucose **15 min** after the bolus and repeat the bolus if still low.
• Follow with a maintenance glucose infusion (D10-containing fluids, GIR 5–8 mg/kg/min) to prevent recurrence while the cause is treated.`,
    preparation: `• Use D10 (10% dextrose, 100 mg/mL) in children — avoid D25/D50, which are hyperosmolar and cause rebound hypoglycaemia and tissue injury.
• In neonates D10 is also the standard concentration; do not use concentrated dextrose peripherally.
• Concentrations > D12.5 require central access for ongoing infusion.`,
    renal: `• No renal dose adjustment.
• In renal failure be alert to fluid volume from repeated boluses and infusions, and monitor sodium and potassium alongside glucose.`,
    contraindications: `• No contraindication in documented hypoglycaemia — treat promptly.
• Caution: hyperglycaemia, and known/suspected intracranial haemorrhage where hyperosmolar solutions are a concern (a further reason to use D10, not D50).
• Do not delay the bolus for a confirmatory laboratory glucose if the bedside value is low and the child is symptomatic.`,
    sideEffects: `• Rebound hypoglycaemia if no maintenance glucose follows the bolus.
• Hyperglycaemia and osmotic diuresis with repeated or concentrated doses.
• Extravasation of concentrated solutions → tissue necrosis; hyponatraemia if large volumes of hypotonic dextrose are given.`,
    source: `DailyMed: DEXTROSE injection (5% and 10%) — US FDA product label, Baxter Healthcare Corporation, label updated 2026.`
  },
  "insulin": {
    dosePerKg: 0.05,
    infusion: `• DKA (ISPAD): start soluble insulin infusion at **0.05 units/kg/h** (range **0.05–0.1 units/kg/h**) AFTER initial fluid resuscitation has begun (typically after the first hour of fluids).
• **NO insulin bolus in DKA** — boluses increase the risk of cerebral oedema and hypokalaemia.
• Hyperkalaemia (separate indication): **0.1 units/kg/h** insulin infusion given WITH a dextrose infusion to prevent hypoglycaemia, alongside other potassium-lowering measures.
• Check glucose hourly and potassium at least q2–4h during infusion; add dextrose to fluids when glucose falls to ~14–17 mmol/L in DKA rather than stopping insulin.`,
    preparation: `• Standard concentration: 1 unit/mL soluble (regular) insulin in 0.9% saline (e.g. 50 units in 50 mL).
• Prime the giving set with the insulin solution (insulin adsorbs to plastic) and use a dedicated line/lumen.
• High-alert drug — independent double-check of dose, concentration and pump programming.`,
    renal: `• No dose adjustment for starting DKA therapy.
• In renal failure insulin clearance falls — requirements may be lower and hypoglycaemia risk higher; monitor glucose more frequently and involve endocrinology / nephrology.`,
    contraindications: `• Hypoglycaemia — stop the infusion and treat.
• Uncorrected hypokalaemia in DKA: delay starting insulin until potassium is ≥ 3.3 mmol/L (arrhythmia risk) while fluids continue.
• Known insulin allergy (rare).`,
    sideEffects: `• Hypoglycaemia — the most common harm; hourly glucose monitoring is mandatory.
• Hypokalaemia (insulin drives potassium intracellularly) — monitor and replace.
• In DKA, overly rapid falls in glucose / osmolality are associated with cerebral oedema — follow ISPAD fluid and monitoring guidance.`,
    source: `ISPAD Clinical Practice Consensus Guidelines 2026: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State (Horm Res Paediatr. 2026; DOI 10.1159/hrp/adaag078; PMID 43131056): soluble insulin infusion 0.05-0.1 units/kg/h started after initial fluid resuscitation, with no insulin bolus.`
  },
  "hydrocortisone": {
    dosePerKg: 2,
    infusion: `• Stress / adrenal crisis bolus: **2 mg/kg IV**, max **100 mg**.
• Then **1 mg/kg q6h** IV, or **50–75 mg/m²/day** divided q6h, weaned as the child recovers.
• Indications: adrenal crisis / known adrenal insufficiency under stress, and catecholamine-resistant septic shock (the Surviving Sepsis Campaign Children 2026 update found insufficient evidence to recommend for or against hydrocortisone in catecholamine-resistant shock; it remains widely used in this setting).`,
    preparation: `• Reconstitute the powder vial with the supplied diluent or water for injection; may be given IV push over a few minutes or as a short infusion diluted in 0.9% saline or D5W.
• Do not delay the bolus in suspected adrenal crisis to wait for a cortisol level — draw blood first only if it causes no delay.
• Compatible with most PICU infusions; give via a separate syringe/lumen where possible.`,
    renal: `• No renal dose adjustment.
• Monitor sodium, potassium, glucose and blood pressure — mineralocorticoid activity causes sodium retention and may worsen fluid overload in renal failure.`,
    contraindications: `• No absolute contraindication in adrenal crisis or refractory septic shock — do not withhold.
• Caution: uncontrolled systemic fungal infection, live vaccines during immunosuppressive dosing.
• Relative cautions: hyperglycaemia, hypertension, active GI bleeding.`,
    sideEffects: `• Hyperglycaemia, hypertension, sodium and fluid retention, hypokalaemia.
• Increased infection risk and masking of fever; GI irritation / bleeding.
• With prolonged use: growth suppression, adrenal suppression on withdrawal (wean, do not stop abruptly after prolonged courses).`,
    source: `DailyMed: SOLU-CORTEF (hydrocortisone sodium succinate) injection — US FDA product label, Pharmacia & Upjohn Company LLC, revised 2024.`
  },
  "magnesium": {
    dosePerKg: 50,
    infusion: `• Dose: **50 mg/kg IV** (range **25–75 mg/kg**) of magnesium sulfate, max **2 g per dose**.
• Infuse over **20–30 min** (status asthmaticus, torsades de pointes maintenance, hypomagnesaemia). In pulseless torsades arrest, give faster per resuscitation guidance.
• Monitor blood pressure, respiratory rate, deep tendon reflexes and serum magnesium with repeated doses.`,
    preparation: `• Dilute in 0.9% saline or D5W to a concentration ≤ 60 mg/mL for peripheral infusion; central access preferred for repeated doses.
• Keep IV calcium gluconate available as the antidote for magnesium toxicity.
• Check renal function and magnesium level before repeat doses.`,
    renal: `• Renal adjustment IS required — magnesium is renally excreted.
• In renal impairment reduce the dose (e.g. by ~50%), extend monitoring, and check levels before any repeat dose; accumulation causes respiratory depression and heart block.`,
    contraindications: `• Heart block or significant bradycardia without pacing support.
• Severe renal failure (relative — use reduced dose only with senior advice and level monitoring).
• Caution in myasthenia gravis (potentiates neuromuscular weakness) and with neuromuscular blockers.`,
    sideEffects: `• Hypotension and flushing — especially with rapid push; slow the infusion.
• Respiratory depression, CNS depression, loss of deep tendon reflexes with high levels.
• Bradycardia and heart block in toxicity — treat with IV calcium gluconate and stop the infusion.`,
    source: `DailyMed: MAGNESIUM SULFATE injection — US FDA product label, Fresenius Kabi USA, LLC, revised 2017.`
  },
  "salbutamol": {
    dosePerKg: 15,
    infusion: `• IV loading dose: **15 mcg/kg over 10 min**.
• IV infusion: **1–5 mcg/kg/min**, titrated to response with continuous ECG, blood pressure and potassium monitoring (PICU only).
• Nebulised: **0.15 mg/kg per dose** (min **2.5 mg**, max **5 mg**), or continuous nebulisation at **0.5 mg/kg/h** in severe asthma.
• Wean the IV infusion as air entry improves and switch to intermittent nebulisers / MDI with spacer.`,
    preparation: `• IV: dilute in 0.9% saline or D5W to a standard PICU concentration and infuse via pump on a dedicated lumen; never IV push except the timed 10 min loading dose.
• Nebulised: drive with oxygen at 6–8 L/min; may be combined with ipratropium in acute severe asthma.
• Check potassium, glucose and lactate at baseline and during infusion — interpret a rising lactate in context (often drug effect, not worsening shock).`,
    renal: `• No renal dose adjustment.
• In renal impairment the main concern is potassium handling — salbutamol lowers serum potassium transiently, which can mask total-body potassium status; monitor closely.`,
    contraindications: `• No absolute contraindication in life-threatening asthma.
• Caution: tachyarrhythmias, hypertrophic cardiomyopathy, hyperthyroidism, diabetes (hyperglycaemia).
• Hypersensitivity to salbutamol (rare).`,
    sideEffects: `• Tachycardia and arrhythmias, tremor, agitation.
• Hypokalaemia, hyperglycaemia.
• Lactic acidosis (type B, drug-related) — a common cause of a rising lactate on infusion; myocardial strain / troponin rise with prolonged high-dose therapy.`,
    source: `British National Formulary for Children (BNFc), current online edition (via NICE): salbutamol for acute severe asthma — IV loading dose 15 micrograms/kg (child 2-17 years, max 250 micrograms) and continuous IV infusion 1-5 micrograms/kg/minute; nebulised dosing as stated.`
  },
  "ceftriaxone": {
    dosePerKg: 50,
    infusion: `• Standard dose: **50 mg/kg/dose** IV.
• Meningitis / CNS infection: **50 mg/kg q12h** (= 100 mg/kg/day).
• Other serious infections: **50–75 mg/kg once daily**.
• Max **2 g per dose** (max **4 g/day** for CNS infection). Give IV over 30 min, or IM if no IV access.`,
    preparation: `• Reconstitute and dilute in 0.9% saline or D5W; infuse over 30 min.
• Do NOT mix or co-infuse with calcium-containing solutions (including calcium-containing TPN and Ringer's) — precipitation risk; flush lines between drugs, especially in neonates.
• Once-daily dosing suits step-down planning; review IV-to-oral switch daily.`,
    renal: `• No renal dose adjustment for ceftriaxone alone in most children (dual hepatic/renal excretion).
• In combined severe renal AND hepatic failure, cap the total daily dose at 2 g and monitor levels/clinical response; no adjustment needed on dialysis for standard dosing — seek pharmacy advice.`,
    contraindications: `• Neonates ≤ 28 days: do NOT give with calcium-containing IV solutions (fatal ceftriaxone–calcium precipitation) — contraindicated in this combination.
• Avoid in hyperbilirubinaemic / premature neonates (displaces bilirubin — kernicterus risk).
• Severe immediate hypersensitivity to cephalosporins or prior serious beta-lactam allergy.`,
    sideEffects: `• Biliary sludge / pseudolithiasis (often reversible), diarrhoea, raised liver enzymes.
• Rash, eosinophilia; rarely C. difficile colitis, haemolysis, Stevens–Johnson syndrome.
• Pain at IM site; phlebitis with IV use.`,
    source: `DailyMed: CEFTRIAXONE for injection — US FDA product label, Hikma Pharmaceuticals USA Inc.`
  },
  "vancomycin": {
    dosePerKg: 15,
    infusion: `• Serious MRSA / CNS infection: **15 mg/kg/dose q6h** (= **60 mg/kg/day**) IV.
• Infuse over **at least 1 h** (max rate ~10 mg/min) — faster infusion causes red man syndrome.
• **AUC-guided monitoring** is the standard: target AUC24/MIC 400–600; check levels and renal function, and involve pharmacy for dose individualisation.`,
    preparation: `• Dilute in 0.9% saline or D5W to ≤ 5 mg/mL peripherally (up to 10 mg/mL centrally if fluid-restricted).
• Give through a pump-controlled infusion; never IV push.
• Incompatible with many beta-lactams in the same line — flush between drugs or use separate lumens.`,
    renal: `• Renal dose adjustment is ESSENTIAL — vancomycin is nephrotoxic and renally cleared.
• Extend the dosing interval and individualise with levels/AUC and pharmacy input in any renal impairment; monitor creatinine daily and review concomitant nephrotoxins (aminoglycosides, loop diuretics, aciclovir).`,
    contraindications: `• Prior serious vancomycin hypersensitivity / DRESS / Stevens–Johnson syndrome.
• Caution (not absolute): pre-existing renal impairment, hearing loss, concurrent nephrotoxic or ototoxic drugs.
• Red man syndrome is rate-related, not a true allergy — slow the infusion and give an antihistamine rather than abandoning therapy.`,
    sideEffects: `• Red man syndrome (flushing of face/neck/torso) with rapid infusion.
• Nephrotoxicity (risk rises with high AUC, prolonged course and other nephrotoxins) and ototoxicity.
• Neutropenia and eosinophilia with prolonged courses; rare DRESS / linear IgA disease.`,
    source: `Therapeutic monitoring of vancomycin for serious MRSA infections: revised consensus guideline of ASHP, IDSA, PIDS and SIDP (Rybak et al., 2020): AUC24/MIC target 400-600; children 60-80 mg/kg/day divided every 6-8 hours for serious MRSA infection.`
  },
  "meropenem": {
    dosePerKg: 20,
    infusion: `• Standard dose: **20 mg/kg/dose q8h** IV, max **1 g per dose**.
• CNS infection or severe sepsis: **40 mg/kg/dose q8h**, max **2 g per dose**.
• Give as an IV infusion over 15–30 min; extended infusion (over 3 h) is used for less-susceptible organisms per local antimicrobial policy.`,
    preparation: `• Reconstitute and dilute in 0.9% saline or D5W; use promptly after preparation (limited stability, especially in dextrose).
• Do not mix with other drugs in the same syringe or bag.
• Review need daily — meropenem is a restricted broad-spectrum agent; de-escalate on culture results.`,
    renal: `• Renal dose adjustment IS required.
• In renal impairment reduce the dose and/or extend the interval stepwise with falling creatinine clearance (e.g. give the standard unit dose q12h at CrCl 26–50, half dose q12h at CrCl 10–25, half dose q24h at CrCl < 10 — confirm with pharmacy / local formulary).
• Dose after haemodialysis on dialysis days.`,
    contraindications: `• Severe immediate hypersensitivity to carbapenems; caution with prior anaphylaxis to penicillins/cephalosporins (cross-reactivity is low but real).
• Caution in seizure disorders and CNS lesions (dose-related seizure risk, higher in renal failure).
• Interaction: meropenem markedly lowers valproate levels — avoid the combination where possible (loss of seizure control).`,
    sideEffects: `• Diarrhoea, nausea, rash, raised liver enzymes.
• Seizures (uncommon; risk with CNS disease, high dose and renal failure).
• C. difficile colitis; superinfection with resistant organisms or fungi on prolonged courses.`,
    source: `DailyMed: MEROPENEM for injection — US FDA product label, Sagent Pharmaceuticals, revised 2025.`
  }
});
