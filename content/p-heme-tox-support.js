/* PICU Pathways — Phase 2 content: Haematology, toxicology, support & transport */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "sickle-cell": {
    presentation: `Child with sickle cell disease with new pulmonary infiltrate plus fever, cough, chest pain, tachypnoea or hypoxaemia = acute chest syndrome (ACS).
Stroke presents with focal weakness, aphasia, seizure, severe headache or reduced consciousness.
Severity markers: SpO₂ <92% in air, rising work of breathing, Hb fall ≥20 g/L, multilobar disease, altered neurology.
Assess ABCDE immediately — ACS and stroke can progress within hours.`,
    differentials: `• Pneumonia — bacterial, viral or atypical; often coexists with ACS
• Pulmonary vaso-occlusive crisis / fat embolism after long-bone pain crisis
• Asthma / reactive airways disease
• Pulmonary oedema from over-transfusion or fluid overload
• Ischaemic stroke vs haemorrhagic stroke vs transient ischaemic attack
• Meningitis / sepsis in functionally asplenic child
• Subarachnoid haemorrhage — thunderclap headache, vomiting, reduced GCS`,
    investigations: `Bedside: continuous SpO₂, cardiorespiratory monitoring, neuro observations / GCS, pain score.
Labs: FBC and reticulocytes, HbS percentage, group and crossmatch, U&E, LFT, CRP, blood culture, blood gas with lactate.
Imaging: chest X-ray in all suspected ACS; urgent non-contrast CT head then MRI/MRA for focal neurology.
Microbiology: respiratory viral panel, sputum / blood cultures; consider atypical serology.
Compare Hb and platelets with steady-state values — a falling Hb or platelets suggests severe ACS.
Transcranial Doppler velocities guide chronic stroke-prevention programme, not acute management.`,
    treatment: `1. ABCDE, high-flow O₂ to keep SpO₂ ≥95% or at child's baseline; sit upright, continuous monitoring.
2. Incentive spirometry — 10 maximal inspirations every 2 h while awake; encourage mobilisation and oral fluids.
3. Analgesia: **paracetamol 15 mg/kg (max 1 g) q6h** plus **morphine 0.1 mg/kg (max 10 mg) IV** titrated for severe pain; avoid oversedation.
4. Antibiotics: **ceftriaxone 50 mg/kg (max 2 g) IV once daily** plus **azithromycin 10 mg/kg (max 500 mg) PO/IV once daily**.
5. Maintenance fluids only if unable to drink — avoid overload; correct dehydration cautiously.
6. Simple transfusion **10 mL/kg packed red cells** if Hb has fallen >10–20 g/L, Hb <60 g/L, or worsening hypoxaemia — target Hb ~100 g/L, do not exceed 110 g/L.
7. Exchange transfusion (urgent, haematology-led) for severe ACS: SpO₂ <90% despite O₂, multilobar disease, rapid progression, or any acute stroke — aim HbS <30%.
8. Bronchodilator only if wheeze / known asthma; involve haematology and PICU early.
9. Severity-stratify ACS: mild (SpO₂ ≥92% in air, single lobe) — ward/HDU care with the measures above; moderate–severe (SpO₂ <92%, multilobar, rising O₂ need) — PICU, high-flow nasal cannula or CPAP early rather than late, and discuss exchange transfusion before exhaustion.
10. If ventilated: lung-protective settings, treat coexisting asthma physiology (bronchospasm prolongs ACS), and transfuse to keep Hb ~100 g/L while avoiding overload — involve haematology in all ventilated ACS.`,
    escalation: `Escalate to PICU / haematology centre for SpO₂ <90% on O₂, rising respiratory rate or PaCO₂, multilobar ACS, or need for exchange transfusion.
Non-invasive ventilation for hypoxaemia despite O₂; intubation for exhaustion, apnoea or falling GCS.
Acute stroke: immediate exchange transfusion and transfer to a centre with paediatric neurology / neurosurgery.
Refractory hypoxaemia despite ventilation and exchange transfusion: discuss inhaled nitric oxide and ECMO referral with the haematology / ECMO centre early — outcomes fall once multi-organ failure is established.
After stroke, enrol in chronic transfusion programme (regular transfusion to keep HbS <30%) and stroke surveillance.`,
    pitfalls: `• Treating ACS as simple pneumonia without incentive spirometry, transfusion thresholds or haematology input
• Over-transfusing — Hb >110 g/L raises viscosity and can worsen vaso-occlusion
• Excess IV fluids precipitating pulmonary oedema
• Missing stroke because headache / weakness is attributed to pain crisis or morphine
• Delaying exchange transfusion while awaiting MRI in a child with clear focal neurology`,
    sources: `Chou ST et al. American Society of Hematology 2020 guidelines for sickle cell disease: transfusion support. Blood Adv. 2020;4:327-355. DOI: 10.1182/bloodadvances.2019001143. PMID: 31985807.
DeBaun MR, Jordan LC et al. American Society of Hematology 2020 guidelines for sickle cell disease: prevention, diagnosis, and treatment of cerebrovascular disease. Blood Adv. 2020.`
  },
  "tumor-lysis": {
    presentation: `Metabolic emergency from rapid tumour cell breakdown, usually 12–72 h after chemotherapy for high-burden leukaemia / lymphoma (also spontaneous).
Cairo–Bishop: ≥2 of raised uric acid, potassium, phosphate, or low calcium, plus renal injury, arrhythmia or seizure.
Signs are often silent — hyperkalaemia arrhythmia, oliguria, tetany, seizures.
Risk stratify before chemotherapy: tumour burden, LDH, baseline renal function and uric acid.`,
    differentials: `• Acute kidney injury from sepsis, nephrotoxins or dehydration
• Hyperkalaemia from haemolysed sample, renal failure or acidosis
• Tumour infiltration of kidneys / obstructive uropathy
• Sepsis / septic shock in neutropenic child
• Hyperleukocytosis / leukostasis in presenting leukaemia
• Adrenal insufficiency / other cause of refractory hyperkalaemia`,
    investigations: `Labs every 4–6 h in high-risk / established TLS: U&E, creatinine, calcium (ionised), phosphate, magnesium, uric acid, LDH.
FBC, coagulation, blood gas; strict fluid balance, daily weights, urine output target.
ECG / continuous cardiac monitoring for hyperkalaemia — peaked T waves, wide QRS.
Renal ultrasound if oliguria persists — exclude obstruction.
G6PD screen before rasburicase if result can be obtained without delaying treatment.
Define Cairo–Bishop grade to guide dialysis discussion with nephrology.`,
    treatment: `1. Stop nephrotoxins, continuous ECG monitoring, strict input/output; involve oncology and nephrology early.
2. Hyperhydration: **0.9% saline / balanced crystalloid 2–3 L/m²/day** (no added potassium), aim urine output >2 mL/kg/h; no routine urinary alkalinisation.
3. Uric acid control — low / intermediate risk: **allopurinol 10 mg/kg/day (max 800 mg/day) PO divided q8h**.
4. High risk or established TLS: **rasburicase 0.15–0.2 mg/kg IV once** (repeat per uric acid) — avoid in G6PD deficiency (haemolysis / methaemoglobinaemia); blood for uric acid must go on ice after rasburicase.
5. Hyperkalaemia: **calcium gluconate 10% 0.5 mL/kg (max 20 mL) IV** if ECG changes, **insulin 0.1 units/kg IV with dextrose 0.5 g/kg**, nebulised salbutamol and potassium binders per local protocol.
6. Hyperphosphataemia: phosphate restriction, oral phosphate binders; avoid IV calcium unless symptomatic hypocalcaemia (calcium × phosphate precipitation).
7. Furosemide only for fluid overload with adequate filling — not to force diuresis in hypovolaemia.
8. Dialysis for refractory hyperkalaemia, hyperphosphataemia with symptomatic hypocalcaemia, volume overload, uraemia or oliguria despite above.`,
    escalation: `PICU for cardiac monitoring if K⁺ >6 mmol/L, arrhythmia, seizures, or oliguric renal failure.
Early nephrology referral — do not wait for classic dialysis thresholds in rapidly rising TLS labs.
Continuous renal replacement therapy preferred if haemodynamically unstable; intermittent haemodialysis clears phosphate / potassium faster if tolerated.
Escalate chemotherapy / cytoreduction decisions only with oncology.`,
    pitfalls: `• Adding potassium to hydration fluids or giving routine bicarbonate urinary alkalinisation
• Giving IV calcium for asymptomatic hypocalcaemia in hyperphosphataemia — worsens metastatic calcification
• Using rasburicase without considering G6PD deficiency, or sending uric acid samples not on ice (falsely low)
• Treating a haemolysed potassium result aggressively without a repeat / blood gas sample
• Delaying dialysis while repeating ineffective medical therapy for refractory hyperkalaemia`,
    sources: `Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. Br J Haematol. 2004;127:3-11. DOI: 10.1111/j.1365-2141.2004.05094.x.
Cairo MS et al. Recommendations for the evaluation of risk and prophylaxis of tumour lysis syndrome in adults and children with malignant diseases. Br J Haematol. 2010.`
  },
  "leukostasis": {
    presentation: `Symptomatic hyperleukocytosis — usually WCC >100 × 10⁹/L in AML (lower in ALL) with end-organ dysfunction from leukocyte plugging.
Respiratory: hypoxaemia, tachypnoea, diffuse infiltrates. Neurological: headache, confusion, visual change, focal signs, reduced GCS.
Also priapism, renal failure, myocardial ischaemia and DIC / bleeding.
Count alone does not define it — symptoms make it an emergency.`,
    differentials: `• Acute chest syndrome / pneumonia / ARDS
• Intracranial haemorrhage (thrombocytopenia and DIC coexist)
• Tumour lysis syndrome with renal failure
• Sepsis / septic shock at presentation
• Leukemic CNS infiltration / chloroma
• Pulmonary haemorrhage`,
    investigations: `Labs: FBC with differential and blast count, blood film, U&E, calcium, phosphate, uric acid, LDH, coagulation / DIC screen.
Blood gas — note: very high WCC can cause spurious hypoxaemia (leukocyte larceny) on delayed samples; analyse immediately and correlate with SpO₂.
Chest X-ray, ECG; CT head if focal neurology or reduced GCS (exclude bleed before leukapheresis).
Group and save serum; HLA typing and baseline labs before cytoreduction if this does not delay treatment.
Lumbar puncture deferred until count controlled and coagulopathy corrected.`,
    treatment: `1. ABCDE, high-flow O₂, PICU admission; involve haematology / oncology immediately.
2. Hyperhydration: **crystalloid 2–3 L/m²/day** (no added potassium), monitor for fluid overload and TLS.
3. Start TLS prophylaxis — **allopurinol 10 mg/kg/day (max 800 mg/day)** or rasburicase if high TLS risk (see TLS pathway).
4. Cytoreduction: **hydroxyurea 20–30 mg/kg PO once daily** as a bridge, and urgent disease-directed chemotherapy as directed by oncology — definitive count reduction.
5. Avoid red cell transfusion if possible — it raises whole-blood viscosity; if essential for symptomatic anaemia, transfuse slowly in small aliquots after discussion with haematology.
6. Correct coagulopathy / thrombocytopenia for bleeding or procedures: platelets and cryoprecipitate as guided by haematology.
7. Leukapheresis only for symptomatic leukostasis (severe respiratory / neurological dysfunction) as a temporising measure while chemotherapy is arranged — requires central access and specialist centre.
8. Treat DIC, TLS and infection concurrently; broad-spectrum antibiotics if febrile neutropenic / septic.`,
    escalation: `Immediate transfer to tertiary haematology / PICU centre with leukapheresis capability if symptomatic.
Intubation for hypoxaemic respiratory failure or airway protection — anticipate difficult post-intubation course and pulmonary haemorrhage.
Renal replacement therapy for TLS / renal failure indications.
Reassess neurology frequently — intracranial bleed may need neurosurgical input and platelet support.`,
    pitfalls: `• Transfusing red cells to a normal Hb and precipitating worsening leukostasis
• Delaying chemotherapy while arranging leukapheresis — apheresis is temporary and does not treat the leukaemia
• Performing lumbar puncture or central line insertion with uncorrected DIC / severe thrombocytopenia
• Trusting a low PaO₂ from a delayed gas sample without checking SpO₂ (leukocyte larceny)
• Missing concurrent TLS and DIC while focusing only on the white cell count`,
    sources: `American Society for Apheresis. Guidelines on the Use of Therapeutic Apheresis in Clinical Practice — leukocytapheresis in hyperleukocytosis / leukostasis. J Clin Apher. (ASFA, updated editions).`
  },
  "dic": {
    presentation: `Disseminated intravascular coagulation in sepsis: simultaneous microvascular thrombosis and bleeding from consumption of platelets and clotting factors.
Signs: oozing from lines / wounds, purpura fulminans, digital ischaemia, organ dysfunction, or occult bleeding.
ISTH overt DIC score ≥5 is compatible with overt DIC (platelets, fibrinogen, PT prolongation, D-dimer).
Always driven by an underlying cause — sepsis, trauma, malignancy, liver failure.`,
    differentials: `• Thrombotic thrombocytopenic purpura / haemolytic uraemic syndrome
• Acute liver failure with coagulopathy (factor deficiency without consumption)
• Vitamin K deficiency bleeding
• Massive transfusion dilutional coagulopathy
• Heparin-induced thrombocytopenia (rare in children)
• Primary fibrinolysis / congenital bleeding disorder unmasked by illness`,
    investigations: `Labs: FBC and film (schistocytes), PT/APTT, fibrinogen, D-dimer / FDPs, repeat 6–12 hourly to trend.
Calculate ISTH DIC score: platelets, fibrin-related marker, PT prolongation, fibrinogen.
Blood gas, lactate, LFT, renal function, ionised calcium (citrate / consumption).
Blood cultures and septic screen; imaging for occult bleeding source if indicated.
Viscoelastic testing (TEG / ROTEM) where available to guide component therapy during bleeding.
Do not delay treating the underlying cause while confirming the score.`,
    treatment: `1. Treat the cause — source control, **early antibiotics per sepsis pathway**, and organ support; this is the definitive DIC therapy.
2. Do NOT give blood components for abnormal numbers alone if not bleeding and no procedure planned.
3. Active bleeding or high-risk procedure with low platelets: **platelets 10–15 mL/kg (max 1 adult dose)** — aim >50 × 10⁹/L, >100 × 10⁹/L for CNS bleeding / neurosurgery.
4. Bleeding with prolonged PT/APTT: **FFP 10–15 mL/kg IV**.
5. Bleeding with fibrinogen <1.5 g/L: **cryoprecipitate 5–10 mL/kg IV** (or fibrinogen concentrate per haematology).
6. **Vitamin K 1 mg IV slowly** (age / weight per local policy) if deficiency possible; correct ionised hypocalcaemia and acidosis.
7. Red cells for Hb / haemodynamics per transfusion thresholds, given slowly with reassessment.
8. Avoid routine heparin — reserve therapeutic anticoagulation for thrombosis-predominant DIC (e.g. purpura fulminans, large-vessel thrombosis) only on haematology advice.`,
    escalation: `PICU for bleeding with haemodynamic compromise, purpura fulminans, or multiorgan failure.
Haematology input for refractory bleeding, thrombosis-predominant disease, or suspected TTP/HUS (plasma exchange pathway).
Surgical / interventional source control for bleeding or necrotic tissue.
Protein C concentrate may be considered in meningococcal purpura fulminans only in specialist centres per local policy.`,
    pitfalls: `• Chasing laboratory values with components in a non-bleeding child — transfusion has its own harms
• Giving heparin routinely in bleeding DIC
• Missing purpura fulminans / limb ischaemia while focused on oozing
• Forgetting ionised calcium, temperature and acidosis, which worsen coagulopathy
• Assuming DIC when the picture is TTP/HUS or liver failure — management differs`,
    sources: `Taylor FB Jr et al. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation (ISTH). Thromb Haemost. 2001;86:1327-1330. PMID: 11816725.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844..`
  },
  "poisoned-child": {
    presentation: `Any child with unexplained reduced consciousness, seizures, arrhythmia, metabolic acidosis, or unusual behaviour — consider poisoning.
History: substance, amount, time, co-ingestants, intent (adolescent deliberate self-harm), access to household medicines / chemicals.
Toxidromes: anticholinergic, sympathomimetic, opioid, sedative-hypnotic, cholinergic, serotonin syndrome.
ABCDE first — most deaths are from airway, breathing or circulatory failure, not the toxin itself.`,
    differentials: `• Sepsis / meningoencephalitis
• Hypoglycaemia and other metabolic causes (DKA, inborn error)
• Head injury / non-accidental injury
• Post-ictal state / primary seizure disorder
• Carbon monoxide exposure affecting whole household
• Intussusception / surgical abdomen mimicking lethargy in toddlers`,
    investigations: `Bedside: glucose in every encephalopathic child, ECG and continuous monitoring, SpO₂, temperature, pupils and GCS.
Labs: blood gas with lactate, U&E, LFT, osmolality and osmolar gap, anion gap, paracetamol and salicylate levels in all deliberate ingestions.
ECG for QRS / QTc in cardiotoxic ingestions; CK if prolonged immobility / agitation.
Targeted drug levels only where they change management (paracetamol, salicylate, iron, lithium, theophylline, digoxin, carboxyhaemoglobin).
Imaging / endoscopy for caustic or foreign body (button battery) ingestion as indicated.
Save samples; involve safeguarding in toddler ingestions and psychiatry in deliberate self-harm.`,
    treatment: `1. ABCDE: protect airway (intubate if GCS ≤8 or airway at risk), high-flow O₂, treat hypoglycaemia **dextrose 10% 2 mL/kg IV**, correct hypotension with **0.9% saline 10 mL/kg** boluses.
2. Treat seizures with **lorazepam 0.1 mg/kg (max 4 mg) IV**; avoid phenytoin in most toxic seizures.
3. Call the national poison centre early for every significant ingestion — advice changes decontamination, antidote and observation decisions.
4. Decontamination: single-dose **activated charcoal 1 g/kg (max 50 g) PO/NG within 1 h** of a potentially toxic ingestion ONLY if airway is protected / child is alert and cooperative.
5. No syrup of ipecac. Gastric lavage and whole-bowel irrigation only on poison centre advice for specific indications.
6. Give specific antidote promptly where indicated (see High-Risk Poisonings) — e.g. **naloxone 0.1 mg/kg (max 2 mg) IV/IM** for opioid toxidrome with respiratory depression.
7. Enhanced elimination (urinary alkalinisation, multiple-dose charcoal, haemodialysis) only for specific toxins on poison centre / nephrology advice.
8. Observe for the toxin-specific risk period; continuous ECG monitoring for cardiotoxic agents.`,
    escalation: `PICU for reduced GCS, recurrent seizures, arrhythmia, hypotension, or need for antidote infusion / enhanced elimination.
Early discussion with regional toxicology and, for dialysable toxins, nephrology.
ECMO referral for refractory cardiogenic shock from cardiotoxic poisoning (e.g. calcium channel blocker) unresponsive to medical therapy.
All deliberate self-harm: medical clearance, then CAMHS / psychiatry and safeguarding assessment before discharge.`,
    pitfalls: `• Giving activated charcoal to a drowsy child with an unprotected airway — aspiration
• Using flumazenil routinely in benzodiazepine ingestion — precipitates seizures in mixed / chronic use
• Discharging before the peak toxicity window (e.g. modified-release preparations, paracetamol)
• Missing co-ingested paracetamol / salicylate in deliberate overdose because the stated drug was different
• Delaying antidotes or poison centre contact while awaiting drug levels that do not change immediate care`,
    sources: `Lavonas EJ et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148:e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023.
UK National Poisons Information Service / TOXBASE — consult the national poison centre for every case.`
  },
  "high-risk-poisonings": {
    presentation: `Paracetamol: initially asymptomatic — hepatotoxicity is delayed; take level ≥4 h post-ingestion and plot on nomogram.
Salicylate: tinnitus, hyperventilation, vomiting, mixed respiratory alkalosis and metabolic acidosis.
TCA: anticholinergic signs, wide QRS, arrhythmia, seizures, coma. Iron: GI phase, latent phase, then shock and hepatic failure. CO: headache, confusion, cherry-red skin is rare and late.
Treat the physiology and give the antidote early — do not wait for deterioration.`,
    differentials: `• Sepsis with metabolic acidosis mimicking salicylate toxicity
• DKA mimicking salicylate hyperventilation
• Other cardiotoxic drugs causing wide QRS (flecainide, cocaine, diphenhydramine)
• Viral hepatitis / other cause of acute liver failure after paracetamol
• Methaemoglobinaemia causing refractory low SpO₂ readings`,
    investigations: `Paracetamol level ≥4 h from ingestion (staggered overdose: start treatment, do not rely on a single level); ALT, INR, creatinine, glucose.
Salicylate: serial levels, blood gas, U&E (hypokalaemia blocks urinary alkalinisation), glucose.
TCA: continuous ECG — QRS duration, terminal R wave in aVR; electrolytes and gas.
Iron: serum iron at 4–6 h, abdominal X-ray for radio-opaque tablets, LFT, coagulation, glucose.
CO: carboxyhaemoglobin on blood gas (pulse oximetry reads falsely normal), lactate, troponin, ECG.
Poison centre advice for all five — thresholds and dialysis indications are toxin-specific.`,
    treatment: `1. ABCDE and poison centre contact for all; continuous ECG monitoring for TCA, salicylate and CO.
2. Paracetamol — **N-acetylcysteine IV: 150 mg/kg (max 15 g) over 1 h, then 50 mg/kg (max 5 g) over 4 h, then 100 mg/kg (max 10 g) over 16 h**; start immediately if above nomogram line or staggered / high-risk ingestion.
3. TCA cardiotoxicity (wide QRS / arrhythmia / hypotension): **sodium bicarbonate 8.4% 1–2 mmol/kg (1–2 mL/kg) IV bolus**, repeat to narrow QRS, target pH 7.45–7.55; avoid class Ia/Ic antiarrhythmics and physostigmine.
4. Salicylate: correct dehydration and hypokalaemia, **sodium bicarbonate infusion for urinary alkalinisation — urine pH 7.5–8.5**; haemodialysis for altered consciousness, renal failure, refractory acidosis or very high levels per poison centre.
5. Iron (severe GI symptoms, shock, or high levels): **deferoxamine 15 mg/kg/h IV infusion** (max 6 g/day), titrated with toxicology advice.
6. CO: **100% oxygen via non-rebreather** until carboxyhaemoglobin normal and asymptomatic; discuss hyperbaric oxygen with poison centre for coma, pregnancy, cardiac ischaemia or severe neurology.
7. Calcium channel blocker / beta-blocker shock (related high-risk group): high-dose insulin euglycaemia — **insulin 1 unit/kg IV bolus then 1 unit/kg/h infusion (titrate up to 10 units/kg/h)** with dextrose and potassium monitoring, on toxicology advice.
8. Local anaesthetic systemic toxicity: stop injection, **intralipid 20% 1.5 mL/kg IV bolus, then 0.25 mL/kg/min infusion**. **Naloxone** for opioids; avoid routine **flumazenil**.`,
    escalation: `PICU for all symptomatic TCA, salicylate, iron and CO cases and any child on NAC with evolving liver failure (discuss with liver transplant centre early if INR rises).
Nephrology for haemodialysis in salicylate, lithium, metformin or other dialysable toxins.
ECMO discussion for refractory cardiotoxic shock.
Hyperbaric centre referral for selected CO cases as advised by poison centre.`,
    pitfalls: `• Plotting a paracetamol level taken before 4 h, or withholding NAC in staggered overdose pending levels
• Giving bicarbonate for TCA without monitoring potassium and ionised calcium
• Attempting urinary alkalinisation for salicylate while hypokalaemic — it will fail
• Using flumazenil in mixed overdose with TCA / proconvulsant co-ingestants
• Reassurance from a normal SpO₂ in CO poisoning — pulse oximetry cannot distinguish carboxyhaemoglobin`,
    sources: `Lavonas EJ et al. 2023 American Heart Association Focused Update on Poisoning-Related Cardiac Arrest and Life-Threatening Toxicity. Circulation. 2023. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023.
UK National Poisons Information Service / TOXBASE monographs: paracetamol, salicylate, tricyclic antidepressants, iron, carbon monoxide.
Rumack BH, Matthew H. Acetaminophen poisoning and toxicity. Pediatrics. 1975 — Rumack-Matthew nomogram.`
  },
  "ecmo": {
    presentation: `Consider ECMO when potentially reversible respiratory or cardiac failure is refractory to maximal conventional therapy.
Respiratory (VV): severe PARDS / pneumonia / aspiration with refractory hypoxaemia or hypercapnic acidosis.
Cardiac (VA): septic or cardiogenic shock, myocarditis, post-cardiotomy failure, refractory arrhythmia, cardiac arrest (E-CPR).
Neonatal-style trigger adapted for children: oxygenation index persistently >40, or OI >20 with rapid deterioration despite optimisation.`,
    differentials: `• Reversible causes not yet optimised — pneumothorax, tube displacement, pulmonary haemorrhage
• Congenital heart disease / shunt physiology needing surgery, not ECMO alone
• Irreversible lung disease without transplant option
• Severe neurological injury where ECMO would not change outcome
• Sepsis with uncontrolled source requiring surgery first`,
    investigations: `Blood gas and oxygenation index: OI = (mean airway pressure × FiO₂ × 100) / PaO₂.
Echo — ventricular function, structural disease, pericardial effusion; essential before VA cannulation planning.
FBC, coagulation, crossmatch, U&E, lactate trend, blood cultures; cranial ultrasound / CT head if arrest or neurology.
Document contraindication screen: irreversible organ failure, severe brain injury, uncontrolled bleeding, prolonged CPR without ROSC (relative).
Confirm weight / vessel size for cannula selection with the ECMO centre — call early, before the child is in extremis.`,
    treatment: `1. Call the regional ECMO centre early — referral is a discussion, not a commitment; do not wait for arrest.
2. Optimise conventional therapy while awaiting decision: lung-protective ventilation, prone positioning, neuromuscular blockade, inhaled nitric oxide where indicated.
3. VA ECMO for cardiac failure / combined cardiorespiratory failure and E-CPR; VV ECMO for isolated respiratory failure with preserved cardiac function.
4. Cannulation essentials (ECMO team-led): ultrasound-guided vessel access, systemic **heparin bolus per centre protocol** at cannulation, surgical / percutaneous neck or central cannulation by age and size.
5. Anticoagulation on circuit with heparin infusion titrated to ACT / anti-Xa per centre protocol; daily circuit, haemolysis and bleeding checks.
6. Lung rest ventilation on VV/VA for respiratory failure; minimise ventilator-induced lung injury.
7. E-CPR: activate during ongoing high-quality CPR for witnessed arrest with reversible cause — cannulation during CPR only by an ECMO team.
8. Daily multidisciplinary review: recovery, complications, and whether continuation remains in the child's interest.`,
    escalation: `Referral triggers: OI >40 for >4 h, OI >20 with worsening trajectory, pH <7.15 from hypercapnia despite maximal ventilation, refractory septic / cardiogenic shock on escalating vasoactives, or cardiac arrest.
Transport on mobile ECMO by the retrieval ECMO team if the child is too unstable for conventional transfer.
Contraindications (discuss, few are absolute): irreversible brain injury, irreversible multiorgan failure, uncontrolled haemorrhage, lethal chromosomal / congenital anomaly, prolonged CPR with poor neurology markers.
Family discussion with the ECMO centre about prognosis, complications and possible non-recovery before cannulation where time allows.`,
    pitfalls: `• Referring too late — after prolonged high-pressure ventilation or cardiac arrest with prolonged downtime
• Assuming ECMO replaces source control / surgery for the underlying cause
• Missing intracranial haemorrhage risk — anticoagulation on circuit worsens it
• Transporting an ECMO candidate conventionally when mobile ECMO retrieval is safer
• Presenting ECMO to families as a cure rather than a bridge to recovery, decision or transplant assessment`,
    sources: `Extracorporeal Life Support Organization. ELSO Red Book: The ELSO Guide to Extracorporeal Life Support. 6th ed.; ELSO Guidelines for Cardiopulmonary Extracorporeal Life Support.
Emeriaud G et al. PALICC-2. Pediatr Crit Care Med. 2023 — ECMO considerations.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844..`
  },
  "transfusion": {
    presentation: `Transfuse for physiology and bleeding, not numbers alone — assess perfusion, lactate, ongoing losses and cause of anaemia.
Restrictive strategy is standard in stable PICU patients (TRIPICU): threshold Hb 70 g/L.
Higher thresholds apply in cyanotic congenital heart disease, severe hypoxaemia, haemodynamic instability and active bleeding.
Know the product, dose, compatibility check and transfusion reaction response before starting.
Severe anaemia: Hb <40–50 g/L, or any anaemia with high-output cardiac failure — tachycardia, gallop rhythm, hepatomegaly, respiratory distress, lactic acidosis or altered consciousness. Chronic severe anaemia (malaria, nutritional, haemolysis) tolerates low Hb surprisingly well until compensation fails — transfuse for the physiology, slowly.`,
    differentials: `• Acute haemorrhage vs chronic anaemia vs haemolysis — cause changes urgency and product choice
• Transfusion reaction: febrile, allergic, TRALI, TACO, acute haemolytic reaction
• Fluid overload (TACO) vs new ARDS (TRALI) in post-transfusion respiratory deterioration
• Dilutional coagulopathy in massive transfusion vs DIC
• Iron deficiency / nutritional anaemia not requiring transfusion`,
    investigations: `FBC, group and screen / crossmatch, coagulation, fibrinogen, ionised calcium, blood gas with lactate and Hb trend.
Viscoelastic testing (TEG / ROTEM) during major haemorrhage where available.
Two-sample group-and-save policy per local blood bank; confirm consent and special requirements (irradiated, CMV-negative) with haematology / blood bank.
Monitor temperature, potassium and calcium during rapid / large-volume transfusion.
Post-transfusion FBC / coagulation to reassess — do not stack products without rechecking.
For the cause of severe anaemia: reticulocyte count, LDH, bilirubin, direct antiglobulin test, blood film, ferritin / iron studies, B12 and folate, malaria film where relevant — transfusion treats the number, not the cause.`,
    treatment: `1. Stable PICU patient: transfuse red cells if **Hb <70 g/L** — **packed red cells 10–15 mL/kg** over 2–4 h, then recheck.
2. Higher red cell thresholds (typically 80–100 g/L, individualised): cyanotic cardiac disease, severe hypoxaemia / PARDS, haemodynamic instability, active bleeding — decide with consultant / cardiology.
3. Platelets: prophylaxis if **<10 × 10⁹/L** (<20 × 10⁹/L with fever / sepsis); **<50 × 10⁹/L** if bleeding or before most procedures; **<100 × 10⁹/L** for CNS / eye surgery or CNS bleeding. Dose **10–15 mL/kg (max 1 adult dose)**.
4. **FFP 10–15 mL/kg** for bleeding with coagulopathy / DIC or before high-risk procedure with prolonged PT/APTT — not for volume or isolated number correction.
5. **Cryoprecipitate 5–10 mL/kg** for fibrinogen <1.5 g/L with bleeding (target >1.5–2.0 g/L in major haemorrhage).
6. Massive transfusion: activate major haemorrhage protocol — balanced red cells : plasma : platelets in approximately **1:1:1 ratio** by volume packs, plus **tranexamic acid 15 mg/kg (max 1 g) IV** within 3 h of injury / bleeding onset.
7. Special products: irradiated components for immunodeficiency / post-transplant / intrauterine transfusion history; CMV-negative for at-risk neonates / immunocompromised — confirm with blood bank.
8. Stop transfusion and seek urgent help for suspected reaction; keep line open with saline, inform blood bank, return unit for investigation.
9. Chronic severe anaemia with cardiac compromise: transfuse in small aliquots — **packed red cells 5 mL/kg over 3–4 h**, reassess, then repeat; consider diuretic cover and continuous monitoring per consultant / haematology advice. Rapid large-volume transfusion precipitates pulmonary oedema in the high-output failing heart.`,
    escalation: `Major haemorrhage protocol and theatre / interventional radiology for surgical bleeding — transfusion buys time, it does not stop bleeding.
Haematology advice for refractory coagulopathy, suspected TTP/HUS, or complex antibody / rare blood group patients.
Cell salvage and antifibrinolytics per surgical / trauma protocol where appropriate.
Escalate to ECMO centre discussion if transfusion need reflects refractory cardiorespiratory failure, not just anaemia.`,
    pitfalls: `• Transfusing a stable child at Hb 90 g/L out of habit — TRIPICU supports 70 g/L
• Using FFP as volume expansion or to correct a mildly prolonged INR before a low-risk procedure
• Forgetting irradiated / CMV requirements in immunocompromised children
• Missing TACO in cardiac / renal patients — give slowly, consider furosemide cover per consultant
• Not rechecking calcium, potassium and temperature during massive transfusion
• Rapid transfusion of the chronically severely anaemic child in high-output failure — small slow aliquots, reassess between units`,
    sources: `Lacroix J et al. Transfusion strategies for patients in pediatric intensive care units (TRIPICU). N Engl J Med. 2007;356:1609-1619. DOI: 10.1056/NEJMoa066240. PMID: 17442904.
National Institute for Health and Care Excellence. Blood transfusion. NICE Guideline NG24. 2015.
Pediatric Critical Care Transfusion and Anemia Expertise Initiative (TAXI). Consensus Recommendations for RBC Transfusion Practice in Critically Ill Children — Executive Summary. Pediatr Crit Care Med. 2018. PMID: 30180125.
Pediatric Critical Care Transfusion and Anemia Expertise Initiative (TAXI-CAB). Plasma and platelet transfusion recommendations — Executive Summary. Pediatr Crit Care Med. 2022. DOI: 10.1097/PCC.0000000000002851.`
  },
  "transport": {
    presentation: `Transport is a high-risk intervention — the child must be stabilised before transfer; an unstable departure rarely improves in transit.
Indications: need for PICU, specialist surgery, neurosurgery, ECMO or investigations unavailable locally.
Use the STABLE framework: Sugar, Temperature, Airway, Blood pressure, Lab work, Emotional support.
The retrieval team / receiving PICU should be contacted early — advice often changes pre-transfer management.`,
    differentials: `• Deterioration en route from unrecognised pneumothorax, tube displacement or blocked ETT
• Hypothermia and hypoglycaemia in infants during long transfers
• Raised intracranial pressure worsened by hypercapnia, hypotension or agitation in transit
• Equipment / battery / oxygen supply failure rather than patient deterioration
• Sepsis progression during transfer delay — antibiotics and fluids must not wait for departure`,
    investigations: `Pre-departure checklist: airway secured and ETT position confirmed on chest X-ray and capnography, two patent IV / IO accesses.
Recent blood gas, glucose, electrolytes; imaging and notes copied; blood products travelling with the child if indicated.
Calculate oxygen requirement for the journey plus reserve (at least double expected use); check battery charge on all devices.
Document observations, infusions and drugs given; confirm receiving unit, bed and estimated arrival time.
Reassess immediately before departure — if the child has deteriorated, re-stabilise and inform the retrieval team.`,
    treatment: `1. Stabilise before transfer: secure airway, treat pneumothorax, correct hypotension, hypoglycaemia and seizures — do not depart with untreated ABCDE problems.
2. Sugar: check glucose, treat hypoglycaemia **dextrose 10% 2 mL/kg IV**, start maintenance dextrose infusion for infants / at-risk children.
3. Temperature: active warming, hat and warmed fluids; target normothermia (unless post-arrest protocol states otherwise).
4. Airway / breathing: continuous capnography for intubated children, spare ETT, suction, self-inflating bag and full oxygen reserve.
5. Blood pressure: secure access ×2, fluid / vasoactive infusions on battery pumps with spare syringes prepared — **adrenaline infusion** running before departure if shock is likely en route.
6. Monitoring: ECG, SpO₂, capnography, NIBP / arterial line, temperature — with audible alarms and printed / recorded observations.
7. Communication: structured SBAR handover to retrieval / receiving team, documented referral, parents informed and given a contact plan; copies of notes, imaging and drug chart travel with the child.
8. Drugs and kit check: resuscitation drugs drawn up or immediately available, sedation / paralysis for intubated children, emergency airway and chest drain kit accessible.`,
    escalation: `Request specialist retrieval team (rather than local transfer) for intubated, vasoactive-dependent, neurocritical or ECMO-candidate children.
Delay departure and escalate locally if the child deteriorates — re-intubation, chest drain or escalation of vasoactives before leaving.
En route deterioration: stop the ambulance if a procedure (e.g. needle decompression) cannot be done safely moving.
Receiving centre escalation on arrival: direct to PICU / theatre / imaging as pre-agreed, with team handover at the bedside.`,
    pitfalls: `• Departing before stabilisation — scoop and run has no place in paediatric critical care transfer
• No capnography for an intubated child in transit
• Underestimating oxygen / battery needs for the journey
• Single IV access and no spare infusion syringes for a vasoactive-dependent child
• Parents not told where the child is going, or notes / imaging not travelling with the child`,
    sources: `Paediatric Intensive Care Society (UK). Standards for the Care of Critically Ill Children / transport standards.
Warren J et al. S.T.A.B.L.E. Program: Post-Resuscitation / Pre-Transport Stabilization Care of Sick Infants. 6th ed.`
  }
});
