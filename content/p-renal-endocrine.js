/* PICU Pathways — Phase 2 content: Renal, fluids, electrolytes, endocrine & metabolic */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "aki-crrt": {
    presentation: `Acute kidney injury: rising creatinine, oliguria or anuria, fluid overload, acidosis and electrolyte disturbance — often secondary to sepsis, hypoperfusion, nephrotoxins or post-cardiac surgery.
Severity markers: fluid overload **>10%**, refractory hyperkalemia or acidosis, uraemic symptoms, and oliguria **<0.5 mL/kg/h for 6–12 h**.
Stage with KDIGO: stage 1 creatinine 1.5–1.9× baseline, stage 2 2–2.9×, stage 3 ≥3×, ≥354 micromol/L, dialysis, or urine output <0.3 mL/kg/h for 24 h.
ABCDE first — treat shock and hypoxaemia; oliguria in a shocked child is usually pre-renal until perfusion is restored.`,
    differentials: `• Pre-renal: hypovolaemia, sepsis, low cardiac output, capillary leak
• Intrinsic: acute tubular necrosis, haemolytic uraemic syndrome, glomerulonephritis, interstitial nephritis
• Nephrotoxic drugs: aminoglycosides, vancomycin, NSAIDs, ACE inhibitors, contrast
• Rhabdomyolysis and tumour lysis syndrome
• Post-renal: obstruction, blocked or malpositioned urinary catheter — exclude first
• Cardiorenal syndrome and hepatorenal physiology in multi-organ failure`,
    investigations: `Bedside: strict fluid balance, hourly urine output, daily weights, cumulative fluid overload %.
Urea, creatinine, electrolytes, bicarbonate, calcium, phosphate, magnesium, FBC, blood gas; urinalysis and urine microscopy.
Creatine kinase, urate and LDH if pigment injury or tumour lysis is suspected.
Renal tract ultrasound with Doppler — size, echogenicity, obstruction, perfusion.
Drug levels (vancomycin, aminoglycoside) and a full nephrotoxin medication review.
Fluid responsiveness and cardiac function: clinical perfusion ± echocardiography before further boluses.`,
    treatment: `1. Restore perfusion: **0.9% sodium chloride or balanced crystalloid 10–20 mL/kg** bolus for hypoperfusion; reassess — stop bolusing once fluid-unresponsive or overloaded.
2. Stop or dose-adjust all nephrotoxins; adjust renally cleared drug doses.
3. Catheterise, treat obstruction, and give nothing nephrotoxic by default.
4. Fluid-restrict to insensible losses plus urine output once euvolaemic; concentrate feeds and infusions, remove maintenance fluid creep.
5. Treat complications: hyperkalemia, acidosis, hyperphosphataemia per their pathways; avoid bicarbonate purely for a number.
6. Diuretics only for fluid overload with residual renal function: **furosemide 1 mg/kg IV (max 40 mg)**, then infusion if responsive — never to "convert" oliguria.
7. Optimise nutrition early with dietetics; avoid protein restriction.
8. Plan renal replacement early if indications are emerging — do not wait for a crisis.`,
    escalation: `Escalate to PICU and nephrology for KDIGO stage 3, fluid overload **>10–20%**, or any refractory complication.
CRRT indications — AEIOU: severe refractory Acidosis, Electrolyte disturbance (hyperkalemia), Ingestions dialysable, fluid Overload unresponsive to diuretics, Uraemic complications (encephalopathy, pericarditis).
Also start for hyperammonaemia, severe tumour lysis, and to permit nutrition/fluids in established oliguric failure.
Modality: CVVHDF is usual in haemodynamically unstable children; peritoneal dialysis is an option in small infants and post-cardiac surgery.
Transfer to a centre with paediatric nephrology/CRRT if not available on site.`,
    pitfalls: `• Repeated fluid boluses into established fluid overload — reassess responsiveness every time
• Continuing nephrotoxins or unadjusted drug doses "until the level comes back"
• Furosemide used to postpone inevitable CRRT while overload climbs
• Missing a blocked catheter or urinary obstruction — the reversible cause
• Creatinine lagging behind real GFR loss; a "normal" creatinine in a low-muscle-mass child can still be AKI
• Contrast or imaging delayed unnecessarily — treat the child, protect the kidney in parallel`,
    sources: `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844..`
  },
  "severe-dehydration": {
    presentation: `Severe dehydration, usually from gastroenteritis: ≥10% fluid loss with lethargy, sunken eyes and fontanelle, absent tears, dry mucous membranes, prolonged capillary refill, weak pulse, hypotension and oliguria.
Hypovolaemic shock: tachycardia, cold peripheries, mottling, altered consciousness — hypotension is a late, pre-arrest sign.
Watch for hypernatraemic dehydration, where signs understate the deficit and the child looks deceptively well perfused.
ABCDE and vascular access immediately; weigh the child — weight is the basis of every calculation.`,
    differentials: `• Gastroenteritis — viral, bacterial, toxin-mediated
• Sepsis presenting with poor perfusion and GI losses
• Diabetic ketoacidosis — dehydration with acidosis and polyuria
• Surgical abdomen: obstruction, intussusception, appendicitis, malrotation/volvulus
• Burns, diabetes insipidus, adrenal crisis — non-GI fluid losses
• Dengue and other capillary-leak states are covered in their own pathway`,
    investigations: `Bedside: weight, capillary glucose, blood gas with lactate and electrolytes — do not delay resuscitation for results.
Sodium, potassium, urea, creatinine, calcium; hypernatraemia changes the correction speed.
FBC, CRP, cultures and stool studies if febrile, bloody stool or sepsis is suspected.
Urine output and urinalysis once catheterised or passing urine.
Reassess deficit clinically after each bolus — capillary refill, heart rate, mental state, urine output.`,
    treatment: `1. Shock: **balanced crystalloid or 0.9% sodium chloride 20 mL/kg IV/IO** rapidly; reassess and repeat **20 mL/kg** if shock persists.
2. After **40–60 mL/kg** without response, treat as refractory shock — look for sepsis, blood loss or another cause, and involve PICU.
3. Replace the remaining deficit over **24 h** (48 h if hypernatraemic) plus maintenance and ongoing losses, usually with 0.9% sodium chloride with potassium once urine is passed.
4. Start oral/NG rehydration as soon as tolerated: oral rehydration solution **75 mL/kg over 4 h** for moderate dehydration, small frequent volumes.
5. Replace ongoing losses mL-for-mL with oral rehydration solution where possible.
6. Correct hypoglycaemia and potassium deficits; add potassium only after urine output is confirmed.
7. Recheck electrolytes and gas at 4–6 h and after any rapid sodium shift.`,
    escalation: `Escalate to PICU for shock needing >40–60 mL/kg, altered consciousness, severe electrolyte disturbance, hypernatraemia, AKI, or age <3 months with severe dehydration.
Surgical review urgently for bilious vomiting, abdominal distension, blood per rectum or peritonism.
Refeeding-style caution and slower correction if severe malnutrition coexists — follow WHO malnourished-child rehydration principles.`,
    pitfalls: `• Under-resuscitating shock while waiting for blood results
• Rapid correction of hypernatraemic dehydration — seizures and cerebral oedema; aim sodium fall ≤0.5 mmol/L/h
• Adding potassium before urine output is established
• Using hypotonic fluids for deficit replacement
• Missing DKA, sepsis or a surgical abdomen behind "gastroenteritis"
• Estimating weight instead of weighing — every dose and volume depends on it`,
    sources: `World Health Organization. Pocket Book of Hospital Care for Children. 2nd ed. WHO, 2013 — dehydration, Plan C and oral rehydration.
National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE Guideline NG29. 2015.`
  },
  "hyperkalemia": {
    presentation: `Hyperkalemia is a membrane emergency: potassium **>5.5 mmol/L** is abnormal, **>6.5 mmol/L** or any ECG change demands immediate treatment.
ECG progression: peaked T waves → flattened P waves and prolonged PR → wide QRS → sine wave → VF/asystole.
Causes cluster in AKI, haemolysis, tumour lysis, rhabdomyolysis, DKA, acidosis and potassium-raising drugs.
Confirm it is real (haemolysed sample) but never delay treatment if the ECG is abnormal. ABCDE, continuous ECG monitoring, IV access.`,
    differentials: `• Haemolysed or fist-clenched sample — pseudohyperkalemia; repeat on a free-flowing sample
• Acute kidney injury and chronic kidney disease
• Tumour lysis syndrome and rhabdomyolysis
• Haemolysis, transfusion of old blood, massive tissue injury
• Acidosis of any cause, including DKA
• Drugs: ACE inhibitors, potassium-sparing diuretics, trimethoprim, potassium supplements, suxamethonium in at-risk children
• Adrenal insufficiency`,
    investigations: `Continuous ECG — the tracing grades urgency better than the number alone.
Repeat potassium on blood gas (non-haemolysed) plus sodium, calcium, magnesium, phosphate, urea, creatinine.
Glucose before and after insulin therapy; acid–base status.
Creatine kinase, urate, LDH if tumour lysis or rhabdomyolysis is possible.
Review every potassium source: fluids, feeds, TPN, drugs, transfusions.
Urine output and renal function to plan definitive potassium removal.`,
    treatment: `1. Stop all potassium intake; continuous ECG monitoring; treat the underlying cause in parallel.
2. Membrane stabilisation if ECG changes or K **>6.5 mmol/L**: **calcium gluconate 10% 60 mg/kg IV (0.6 mL/kg, max 3 g)** over 5–10 min; may repeat once.
3. Shift potassium intracellularly: **insulin (soluble) 0.1 unit/kg IV (max 10 units)** with **glucose 0.5 g/kg (D10% 5 mL/kg, max 25 g)** over 30 min; monitor glucose hourly for at least 6 h.
4. **Salbutamol nebulised 2.5 mg (<25 kg) or 5 mg (≥25 kg)**; IV salbutamol is an alternative in PICU with monitoring.
5. **Sodium bicarbonate 1–2 mmol/kg IV (max 50 mmol)** only if significant metabolic acidosis coexists.
6. Remove potassium: a potassium binder (patiromer or sodium/calcium polystyrene sulfonate per local formulary), loop diuretic if urine output is preserved.
7. Recheck potassium and glucose 1–2 h after treatment and after any rebound.`,
    escalation: `Escalate to PICU for K >6.5 mmol/L, ECG changes, AKI, or need for IV salbutamol/insulin infusion.
Urgent nephrology: dialysis or CRRT for refractory hyperkalemia, anuria, tumour lysis or fluid overload preventing medical therapy.
Cardiac arrest with suspected hyperkalemia: prolonged CPR, repeated calcium, and emergent dialysis discussion — do not stop early.`,
    pitfalls: `• Treating a haemolysed number — or dismissing a real one as haemolysis without a repeat
• Calcium given but no shifting or removal therapy — the effect lasts 30–60 min only
• Hypoglycaemia after insulin–dextrose, especially in small children — monitor for hours
• Rapid IV calcium push, or calcium and bicarbonate through the same line (precipitation)
• Forgetting hidden potassium in fluids, feeds and drugs
• Rebound hyperkalemia once shifting agents wear off — schedule the recheck`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..
Kidney Disease: Improving Global Outcomes (KDIGO). KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012.`
  },
  "hyponatremia-siadh": {
    presentation: `Hyponatremia (<135 mmol/L) is usually dilutional or depletional; symptoms track speed of fall more than the number — headache, vomiting, irritability, then seizures and coma, typically <125 mmol/L or with a rapid drop.
SIADH: euvolaemic, concentrated urine, high urine sodium, driven by CNS/pulmonary disease, pain, nausea and drugs.
Diabetes insipidus is the mirror image: polyuria, polydipsia and rising sodium — central (ADH deficiency) or nephrogenic (ADH resistance).
Assess volume status first; it determines whether the treatment is restriction or replacement. ABCDE for any symptomatic child.`,
    differentials: `• SIADH: meningitis/encephalitis, pneumonia, head injury, post-operative state, carbamazepine, SSRIs
• Hypovolaemic losses: gastroenteritis, diuretics, salt-wasting, adrenal insufficiency, cerebral salt wasting
• Fluid overload states: cardiac, hepatic, nephrotic, AKI
• Pseudohyponatremia: hyperglycaemia (correct sodium for glucose), hyperlipidaemia, hyperproteinaemia
• Central DI: pituitary surgery, trauma, tumours, hypoxic injury, meningitis
• Nephrogenic DI: lithium, hypercalcaemia, inherited forms; also psychogenic polydipsia (low sodium, dilute urine)`,
    investigations: `Paired serum and urine osmolality and urine sodium — the single most discriminating test set.
Sodium, potassium, urea, creatinine, glucose, calcium; corrected sodium in hyperglycaemia.
TSH and morning cortisol if SIADH is unexplained — exclude hypothyroidism and adrenal insufficiency.
Fluid balance, daily weights, and urine output rate (DI: >4 mL/kg/h of dilute urine).
In DI: serum sodium and osmolality rising with urine osmolality <300 mOsm/kg supports the diagnosis; MRI pituitary for central DI.
Recheck sodium every 2–4 h during active correction.
Cerebral salt wasting (CSW) vs SIADH — both give hyponatremia with high urine sodium and concentrated urine; they differ in volume: CSW follows CNS injury/surgery with polyuria, negative fluid balance, weight loss and hypovolaemia; SIADH is euvolaemic. Serum urate is low in both during the episode but stays low after correction only in SIADH; a rising fractional urate excretion after sodium normalises points to CSW. When in doubt, volume status and fluid balance decide.`,
    treatment: `1. Symptomatic hyponatremia (seizures, coma): **3% sodium chloride 2–3 mL/kg IV over 10–20 min**; repeat once or twice until symptoms settle — aim for an acute rise of 4–6 mmol/L, no more.
2. Limit total correction to **≤8–10 mmol/L in 24 h** to avoid osmotic demyelination.
3. SIADH: fluid restrict to **50–70% of maintenance**, treat the cause, stop offending drugs; oral salt ± loop diuretic only with specialist advice.
4. Hypovolaemic hyponatremia: replace with **0.9% sodium chloride 10–20 mL/kg**, then isotonic maintenance — watch for over-rapid correction once ADH switches off.
5. Central DI: replace the free-water deficit — deficit (L) = 0.6 × weight (kg) × (Na/140 − 1) — given as enteral water or D5W over 24–48 h.
6. Central DI: **vasopressin infusion starting 0.5 milliunits/kg/h IV**, titrated to urine output 1–2 mL/kg/h, or desmopressin by the route and dose advised by endocrinology.
7. Recheck sodium 2–4 hourly and adjust water/ADH therapy to keep the fall ≤0.5 mmol/L/h in hypernatraemia.
8. Cerebral salt wasting: replace volume and salt — isotonic saline to restore euvolaemia plus ongoing urinary salt losses, with enteral salt supplements as advised by nephrology; mineralocorticoid therapy is specialist-guided. Do NOT fluid-restrict.`,
    escalation: `Escalate to PICU for symptomatic hyponatremia, sodium <125 mmol/L, seizures, DI with sodium >150 mmol/L, or any need for 3% saline or a vasopressin infusion.
Nephrology and endocrinology involvement for SIADH refractory to restriction, cerebral salt wasting, and all new central DI.
Neurosurgical/endocrine work-up for a pituitary or hypothalamic cause of DI.`,
    pitfalls: `• Correcting chronic hyponatremia faster than 8–10 mmol/L/day — osmotic demyelination
• Giving hypotonic maintenance fluids to a child with SIADH or post-operative ADH excess
• Treating the sodium number in an asymptomatic child with hypertonic saline
• Missing adrenal insufficiency or hypothyroidism behind "SIADH"
• In DI, replacing urine losses with isotonic fluid — sodium climbs further; losses are free water
• Stopping desmopressin/vasopressin without a plan — rebound polyuria and hypernatraemia
• Fluid-restricting cerebral salt wasting as if it were SIADH — CSW needs salt and volume replacement; restriction deepens hypovolaemia and cerebral risk`,
    sources: `Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (European Society of Endocrinology / ERA-EDTA / ESICM). Nephrol Dial Transplant. 2014;29 Suppl 2:i1-i39. DOI: 10.1093/ndt/gfu040. PMID: 24569496.
National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE Guideline NG29. 2015.`
  },
  "rhabdomyolysis": {
    presentation: `Muscle breakdown releasing myoglobin, potassium, phosphate and urate: muscle pain and weakness, dark tea- or cola-coloured urine, and a creatine kinase typically >5× upper limit, often >5,000 units/L.
Complications: AKI from myoglobin and hypovolaemia, hyperkalemia, hypocalcaemia early then hypercalcaemia in recovery, compartment syndrome, DIC.
Causes in PICU: prolonged seizures, viral myositis, trauma/crush, extreme exertion, malignant hyperthermia, neuroleptic malignant syndrome, metabolic myopathies.
ABCDE, large-bore access, and start fluids early — urine output is the treatment target.`,
    differentials: `• Viral myositis (influenza) and benign acute childhood myositis
• Trauma, crush injury, prolonged immobilisation or seizures/status epilepticus
• Malignant hyperthermia and neuroleptic malignant syndrome — hyperthermia, rigidity
• Inherited metabolic disease: fatty-acid oxidation defects, glycogen storage disease, mitochondrial disease
• Drugs and toxins: statins, antipsychotics, recreational drugs, envenomation
• Severe electrolyte disturbance (hypokalemia, hypophosphataemia) causing muscle injury
• Haemolysis or glomerulonephritis mimicking pigmenturia — dipstick blood positive with no red cells suggests myoglobin`,
    investigations: `Creatine kinase trend — peak and fall guide duration of therapy.
Electrolytes including potassium, calcium, phosphate, magnesium; urea, creatinine, bicarbonate/blood gas.
Urinalysis: dipstick blood positive with few red cells on microscopy; urine pH and output.
FBC, coagulation, LFTs (AST from muscle), urate, LDH.
ECG if potassium is abnormal; compartment pressures if a limb is tense or painful.
Consider metabolic work-up and toxicology in recurrent or unexplained cases.`,
    treatment: `1. Aggressive isotonic fluids immediately: **0.9% sodium chloride or balanced crystalloid 20 mL/kg** bolus, then a high-rate infusion titrated to urine output.
2. Target urine output **2–3 mL/kg/h** until creatine kinase is clearly falling and urine clears; this usually means 1.5–2× maintenance — recalculate as CK falls.
3. Catheterise for accurate hourly urine output; monitor for fluid overload, especially if AKI develops.
4. Treat hyperkalemia and other electrolyte emergencies per their pathways; correct symptomatic hypocalcaemia only — calcium deposits in injured muscle.
5. Do NOT give routine bicarbonate or mannitol — no proven benefit over fluids; reserve bicarbonate for severe acidosis or as part of hyperkalemia therapy.
6. Stop causative drugs, treat seizures/infection/hyperthermia, and give analgesia.
7. Fasciotomy assessment for compartment syndrome — fluids do not treat a closed compartment.`,
    escalation: `Escalate to PICU for CK rising despite fluids, AKI, hyperkalemia, oliguria, compartment syndrome or an underlying hyperthermic syndrome.
Nephrology early for established AKI; CRRT for standard indications — CRRT does not meaningfully clear myoglobin, so it is not started for CK alone.
Surgical review for compartment syndrome; metabolic team for recurrent episodes.`,
    pitfalls: `• Waiting for the CK result before starting fluids — start on clinical suspicion
• A fixed maintenance rate instead of titrating to a urine output target
• Routine bicarbonate/mannitol adding sodium load and harm without benefit
• Treating early hypocalcaemia reflexively — it rebounds as hypercalcaemia in recovery
• Missing compartment syndrome in a sedated or non-communicative child
• Missing the trigger: ongoing seizures, a causative drug, or an undiagnosed metabolic myopathy`,
    sources: `Kidney Disease: Improving Global Outcomes (KDIGO). KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012 — pigment-associated AKI principles.`
  },
  "dka": {
    presentation: `Diabetic ketoacidosis: hyperglycaemia >11 mmol/L, pH <7.3 or bicarbonate <18 mmol/L, with ketonaemia/ketonuria — in known or new type 1 diabetes.
Severity (ISPAD): mild pH <7.3, moderate pH <7.2, severe pH <7.1.
Signs: dehydration, Kussmaul breathing, abdominal pain, vomiting, drowsiness; beware the child who looks like gastroenteritis or an acute abdomen.
Cerebral oedema is the killer: headache, falling GCS, bradycardia with hypertension, pupillary change — usually 4–12 h into treatment. ABCDE, weigh, capillary ketones.`,
    differentials: `• Hyperosmolar hyperglycaemic state — extreme hyperglycaemia, minimal ketosis, more common in type 2 diabetes
• Sepsis or pneumonia driving decompensation of known diabetes
• Gastroenteritis or surgical abdomen mimicking DKA pain and vomiting
• Salicylate poisoning, lactic acidosis, uraemic acidosis — acidosis without ketones
• Starvation or alcoholic ketosis (adolescents) with normal/low glucose
• Euglycaemic DKA — SGLT2 inhibitors, pregnancy, prolonged fasting`,
    investigations: `Bedside: capillary glucose and blood ketones (beta-hydroxybutyrate), blood gas, GCS and neurology chart.
Sodium (corrected for glucose), potassium, urea, creatinine, osmolality, phosphate, calcium, magnesium.
FBC, CRP, cultures, urinalysis — find the precipitant; infection screen in every new presentation.
ECG if potassium is abnormal; continuous monitoring in severe DKA.
Hourly glucose, 2–4 hourly gases/electrolytes and ketones until resolution (pH >7.3, ketones <0.6 mmol/L).
HbA1c and diabetes autoantibodies in new diagnoses, before insulin if possible.`,
    treatment: `1. Resuscitate: **0.9% sodium chloride 10–20 mL/kg over 30–60 min** for poor perfusion (20 mL/kg rapidly if shocked); repeat only for persistent shock.
2. Replace deficit plus maintenance evenly over **24–48 h** with 0.9% sodium chloride initially; change tonicity per protocol and sodium trend.
3. Start insulin only after fluids have begun (≥1 h): **insulin (soluble) infusion 0.05–0.1 unit/kg/h** — 0.05 for younger children and milder DKA. **No insulin bolus.**
4. Potassium by level (serum K in mmol/L): if **<3.5**, hold insulin and add **potassium chloride 40 mmol/L** to fluids; if **3.5–5.5**, add **40 mmol/L** once urine passes; if **>5.5** or anuric, withhold potassium and recheck in 2 h.
5. Add dextrose (5%, up to 10–12.5%) when glucose falls to **14–17 mmol/L** or falls faster than 5 mmol/L/h — keep insulin running to clear ketones.
6. Cerebral oedema: raise head, cut fluid rate by one third, give **mannitol 20% 0.5–1 g/kg IV (max 100 g)** or **3% sodium chloride 2.5–5 mL/kg**, and call PICU/neurosurgery.
7. No bicarbonate — even in severe acidosis — unless life-threatening hyperkalemia or compromised cardiac contractility, and only with PICU/endocrine agreement.
8. ISPAD 2026 additions: continuous glucose monitoring (CGM) may complement blood glucose checks during treatment; once DKA is resolving, give early basal (long-acting) insulin alongside the infusion to smooth the transition to subcutaneous insulin. The 2026 chapter also expands treatment options by biochemical presentation — including mild DKA and hyperosmolar DKA — see the chapter for the stratified pathways.`,
    escalation: `Escalate to PICU/HDU for severe DKA (pH <7.1), GCS <12 or falling, age <2 years, potassium <3.5 or >5.5 mmol/L, oxygen saturation low, or failure to improve.
Any sign of cerebral oedema: immediate treatment on the spot, PICU, urgent CT head after stabilisation, neurosurgical awareness.
Endocrinology involved from diagnosis in every case; follow the local ISPAD-based protocol.`,
    pitfalls: `• Insulin bolus or insulin before fluids and potassium are known
• Too-rapid fluid or sodium shifts and failure to watch corrected sodium — cerebral oedema risk
• Stopping insulin when glucose normalises while ketones persist — add dextrose instead
• Missing cerebral oedema because headache and drowsiness are attributed to "just DKA"
• Potassium omitted once urine flows — total body potassium is depleted however normal the level looks
• Treating abdominal pain surgically before correcting DKA — and missing true appendicitis once DKA resolves`,
    sources: `Glaser N, Novoa-Medina Y, Alonso GT, et al. ISPAD Clinical Practice Consensus Guidelines 2026: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag078. PMID: 43131056.
National Institute for Health and Care Excellence. Diabetes (type 1 and type 2) in children and young people. NICE Guideline NG18. 2015 (updated).`
  },
  "hypoglycemia": {
    presentation: `Hypoglycaemia: glucose <3.0 mmol/L, or any low value with symptoms — in PICU think sepsis, liver failure, adrenal crisis, hyperinsulinism and inborn errors, not just missed feeds.
Signs: jitteriness, poor feeding and apnoea in infants; sweating, pallor, irritability, then seizures and coma at any age.
Neonates and infants have minimal glycogen stores and decompensate fast.
Treat first if symptomatic — but take the critical sample in the same minute if it does not delay glucose. ABCDE, bedside glucose on any encephalopathic or seizing child.`,
    differentials: `• Hyperinsulinism: congenital, insulin overdose, sulfonylurea ingestion, post-fundoplication dumping
• Adrenal crisis / hypopituitarism — cortisol and growth hormone deficiency
• Sepsis, liver failure, severe malnutrition
• Inborn errors: glycogen storage disease, fatty-acid oxidation defects, galactosaemia
• Ketotic hypoglycaemia of childhood — morning, intercurrent illness, ketones present
• Drugs and toxins: beta-blockers, ethanol, salicylates; factitious insulin administration in adolescents`,
    investigations: `Critical sample BEFORE treatment if safe: glucose, insulin, C-peptide, cortisol, growth hormone, lactate, ammonia, blood gas, ketones (beta-hydroxybutyrate), free fatty acids.
Urine ketones and toxicology; save serum and urine for metabolic studies.
Detectable insulin with low ketones and low free fatty acids = hyperinsulinism until proven otherwise.
Liver function, coagulation if liver failure is possible.
Glucose requirement: a glucose infusion rate >8 mg/kg/min to hold normoglycaemia strongly suggests hyperinsulinism.
Rebound/recurrence pattern and timing relative to feeds, fasting and illness.`,
    treatment: `1. Conscious and safe to swallow: fast-acting oral carbohydrate; recheck in 15 min.
2. IV treatment: **D10% 5 mL/kg IV (0.5 g/kg, max 250 mL)**; recheck glucose in 15 min and repeat once if still low.
3. No IV access: **glucagon 0.03 mg/kg IM (max 1 mg)** — ineffective if glycogen stores are empty (starvation, liver failure, glycogen storage disease).
4. Follow with a maintenance glucose infusion, typically D10% at maintenance rate; calculate and chart the glucose infusion rate.
5. Persistent or recurrent hypoglycaemia: escalate the infusion rate/concentration (central access for >12.5% dextrose) and treat the cause — **hydrocortisone 2 mg/kg IV (max 100 mg)** if adrenal insufficiency is possible.
6. Confirmed hyperinsulinism: diazoxide and octreotide only with endocrinology/metabolic guidance; frequent feeds and uncooked cornstarch are ward measures, not rescue therapy.
7. Recheck glucose every 15 min until stable, then hourly — one bolus is never the whole treatment.`,
    escalation: `Escalate to PICU for coma or seizures from hypoglycaemia, need for high-concentration dextrose or a glucose infusion rate >8 mg/kg/min, or an undiagnosed cause.
Endocrinology and metabolic teams for hyperinsulinism, suspected inborn errors and recurrent episodes.
Any hypoglycaemic seizure: neuroprotective care, EEG/neuroimaging per course, and safeguarding review if insulin administration is unexplained.`,
    pitfalls: `• Using D25% or D50% in children — rebound hypoglycaemia and vein injury; D10% is the standard
• Treating without taking the critical sample — the diagnostic window closes with the bolus
• Relying on glucagon when glycogen stores are depleted
• A single bolus with no follow-on infusion — recurrence within the hour
• Missing adrenal crisis or sepsis behind recurrent hypoglycaemia
• Attributing every low glucose in a diabetic child to insulin and missing a second cause`,
    sources: `Karges B et al. ISPAD Clinical Practice Consensus Guidelines 2026: Assessment and management of hypoglycemia in children and adolescents with diabetes. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag077. PMID: 43094204.`
  },
  "adrenal-crisis": {
    presentation: `Adrenal crisis: acute cortisol deficiency causing refractory hypotensive shock, hypoglycaemia, hyponatraemia, hyperkalemia and acidosis — the shock does not respond to fluids and catecholamines until steroid is given.
At risk: known adrenal insufficiency or steroid dependence, congenital adrenal hyperplasia, pituitary disease, Waterhouse–Friderichsen syndrome in meningococcal sepsis, and abrupt steroid withdrawal.
Clues: hyperpigmentation, vitiligo, salt craving, vomiting and abdominal pain, unexplained hypoglycaemia.
Do not wait for a cortisol result — treat on suspicion. ABCDE, glucose check, steroids early.`,
    differentials: `• Septic shock of any cause — crisis and sepsis often coexist; treat both
• Hypovolaemic and cardiogenic shock unresponsive to standard resuscitation
• DKA and other metabolic crises with shock and acidosis
• Anaphylaxis refractory to adrenaline
• Hypopituitarism from pituitary apoplexy, surgery or trauma
• Salt-wasting congenital adrenal hyperplasia presenting in the first weeks of life`,
    investigations: `Take blood BEFORE steroids if it costs no time: cortisol, ACTH, glucose, electrolytes, renin and aldosterone, 17-hydroxyprogesterone in infants.
Blood gas, lactate, FBC, CRP, cultures — screen hard for the precipitating infection.
ECG if hyperkalemia is present.
A low or "normal" cortisol in a shocked child is inappropriate — interpret against the stress, not the reference range.
Short Synacthen test is a later, planned investigation — never a reason to delay treatment doses.
Imaging only after stabilisation, directed at the precipitant.`,
    treatment: `1. **Hydrocortisone 2 mg/kg IV (max 100 mg)** immediately — do not delay for testing.
2. Resuscitate: **0.9% sodium chloride 20 mL/kg** bolus, repeated as needed for shock.
3. Correct hypoglycaemia: **D10% 5 mL/kg IV (0.5 g/kg, max 250 mL)**, then a dextrose-containing maintenance infusion.
4. Continue hydrocortisone at stress dosing: **50–100 mg/m²/day divided every 6 h** (or per endocrinology), tapering as the child recovers.
5. Treat hyperkalemia and acidosis by their pathways; most electrolyte disturbance settles with steroid, salt and water.
6. Start broad-spectrum antibiotics and full septic shock therapy if infection is possible — assume both diagnoses.
7. High-dose hydrocortisone provides mineralocorticoid activity; add fludrocortisone only on endocrine advice once doses fall.`,
    escalation: `Escalate to PICU for any adrenal crisis: refractory shock, hypoglycaemia, or need for vasoactive support alongside steroids.
Endocrinology involved in every case for ongoing dosing, sick-day planning and diagnostic work-up.
If meningococcaemia is possible, follow the sepsis pathway in full, including public-health notification and contacts prophylaxis per local policy.`,
    pitfalls: `• Waiting for a cortisol level or Synacthen test before giving hydrocortisone
• Fluid- and catecholamine-refractory shock worked up for hours before anyone thinks of steroids
• Dexamethasone substituted casually — it lacks mineralocorticoid effect; if used to allow later testing, agree it with endocrinology
• Hypoglycaemia missed or under-treated — check glucose in every shocked child
• Steroids stopped abruptly after the crisis — taper and give the family a sick-day/emergency plan
• Missing the infant with salt-wasting CAH labelled as gastroenteritis or sepsis`,
    sources: `Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101:364-389. DOI: 10.1210/jc.2015-1710. PMID: 26760044.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844. — hydrocortisone in catecholamine-refractory shock.`
  },
  "hyperammonemia": {
    presentation: `Hyperammonaemia is a neurotoxic emergency: ammonia >100 micromol/L in a sick neonate or >150 micromol/L in an older child needs same-hour action; level plus encephalopathy grade the urgency.
Signs: poor feeding, vomiting, lethargy, hyperventilation (respiratory alkalosis), irritability, then seizures, coma and cerebral oedema.
Triggers: urea cycle defects, organic acidaemias, fatty-acid oxidation defects, liver failure, valproate, and catabolic stress (infection, surgery, GI bleed, steroids).
Time is brain — outcomes track duration of coma and peak ammonia. ABCDE, stop feeds, call metabolic team immediately.`,
    differentials: `• Urea cycle defects — ornithine transcarbamylase deficiency is the commonest; family history of neonatal deaths
• Organic acidaemias: propionic, methylmalonic, isovaleric — acidosis and ketosis alongside ammonia
• Fatty-acid oxidation defects — hypoketotic hypoglycaemia, liver dysfunction
• Acute liver failure of any cause
• Transient hyperammonaemia of the newborn; portosystemic shunts
• Drugs: valproate (can occur with normal LFTs), asparaginase, chemotherapy
• Sepsis or raised intracranial pressure mimicking the encephalopathy — ammonia separates them`,
    investigations: `Free-flowing venous ammonia, handled on ice and analysed immediately — a tourniquet sample lies.
Blood gas (respiratory alkalosis is classic), glucose, lactate, electrolytes, LFTs, coagulation, FBC.
Plasma amino acids, acylcarnitine profile, urine organic acids and orotic acid, ketones — take and store samples before treatment where possible.
Blood ketones and glucose pattern help separate organic acidaemia and fatty-acid oxidation defects.
CT/MRI head if coma or focal signs, after stabilisation; EEG for subclinical seizures.
Repeat ammonia every 4 h during therapy to judge trajectory, not just the peak.`,
    treatment: `1. Stop protein intake and all feeds — but for **24–48 h maximum**; prolonged protein starvation drives catabolism and worsens ammonia.
2. Stop catabolism with calories: **D10% (or higher centrally) IV at 1.5× maintenance**, targeting a glucose infusion rate of **8–10 mg/kg/min**; add intralipid for calories on metabolic advice. Add insulin if hyperglycaemia limits delivery.
3. Nitrogen scavengers IV: **sodium benzoate 250 mg/kg (max 12 g)** and **sodium phenylacetate 250 mg/kg (max 12 g)**, each as a loading dose over 90–120 min, then the same dose of each over 24 h — with metabolic team direction.
4. **Arginine hydrochloride 200 mg/kg IV (max 12 g)** loading, then 200 mg/kg over 24 h, for urea cycle defects (not in arginase deficiency).
5. Give **carglumic acid** promptly if NAGS deficiency is known or suspected, per metabolic advice.
6. Treat cerebral oedema (head up, avoid hypotonic fluids, hypertonic therapy as needed), seizures without valproate, and any precipitating infection.
7. Reintroduce protein/essential amino acids by 24–48 h with dietetics and the metabolic team, even if by NG essential amino acid mixture.`,
    escalation: `Escalate to PICU and the regional metabolic centre immediately for any encephalopathic child or ammonia >250 micromol/L.
Dialysis/CVVHD thresholds: ammonia **>500 micromol/L**, or **>250 micromol/L** with encephalopathy, coma, or failure to fall within 4–6 h of medical therapy — arrange transfer and vascular access early, do not wait for the number to force it.
Continuous modalities (CVVHD/high-dose CVVHDF) are preferred to prevent rebound; intermittent haemodialysis clears fastest in larger children — centre decision.
Neuroprotective PICU care for coma: avoid hyperthermia, treat seizures, monitor for cerebral oedema.`,
    pitfalls: `• Valproate given for seizures — it raises ammonia and can be lethal in urea cycle defects; use levetiracetam or benzodiazepines
• Protein stopped for days — endogenous catabolism then exceeds dietary protein as an ammonia source
• Hypotonic or low-calorie fluids that fail to reverse catabolism
• A delayed or mishandled ammonia sample causing false reassurance or false alarm
• Waiting for confirmatory metabolic results before starting scavengers and dextrose
• Late dialysis referral — ammonia exposure time, not the peak alone, drives brain injury`,
    sources: `Häberle J et al. Suggested guidelines for the diagnosis and management of urea cycle disorders: first revision. J Inherit Metab Dis. 2019;42:1192-1230. DOI: 10.1002/jimd.12100. PMID: 30982989.`
  }
});
