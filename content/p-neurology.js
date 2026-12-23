/* PICU Pathways — Phase 2 content: Neurology */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "severe-tbi": {
    presentation: `Severe TBI: GCS ≤ 8 after resuscitation, usually after road traffic injury, fall or non-accidental injury.
• Signs of raised ICP: pupillary asymmetry or dilation, posturing, Cushing triad (hypertension, bradycardia, irregular breathing), seizures, deteriorating GCS.
• Secondary injury drives outcome: avoid hypoxia, hypotension, hypo/hypercapnia, hypoglycaemia and fever.
• ABCDE first: protect airway if GCS ≤ 8 or airway at risk; most children need neuroprotective intubation and ventilation.`,
    differentials: `• Hypoxic-ischaemic or metabolic cause of coma mimicking trauma severity (hypoglycaemia, post-ictal state)
• Expanding intracranial haematoma — extradural, subdural, contusion
• Diffuse axonal injury / diffuse cerebral swelling
• Non-accidental injury in infants — look for retinal haemorrhages, other fractures
• Associated injuries: cervical spine, thoracic, abdominal, long bone with blood loss
• Intoxication contributing to low GCS`,
    investigations: `Bedside: continuous ECG, SpO₂, ETCO₂, arterial line; hourly pupils and GCS; bedside glucose.
• Bloods: FBC, coagulation, group and save/crossmatch, U&E, calcium, magnesium, osmolality, blood gas, lactate.
• CT head (and C-spine as indicated) once stabilised — do not delay resuscitation for imaging.
• ICP monitoring is recommended in severe TBI with abnormal CT (Brain Trauma Foundation 2019).
• Treat ICP above **20 mmHg**; maintain CPP at least **40 mmHg**, target **40–50 mmHg** by age.
• Neurosurgical review of all imaging; consider repeat CT with deterioration or unexplained ICP rise.`,
    treatment: `1. Neuroprotective RSI and ventilation: avoid hypoxia and hypotension at induction; ventilate to PaCO₂ **35–40 mmHg** — no prophylactic hyperventilation.
2. Head up 30 degrees, head midline, loose ETT ties, adequate sedation and analgesia; treat pain and agitation.
3. Maintain SBP above age threshold (avoid any hypotension): roughly **> 70 + (2 × age in years) mmHg** as a minimum guide; use fluids and vasoactives early.
4. ICP crisis: give **3% hypertonic saline 2–5 mL/kg IV** over 10–20 min; **mannitol 0.25–1 g/kg IV** is an alternative if normotensive and euvolaemic.
5. Brief hyperventilation only as a bridge for imminent herniation while definitive treatment is arranged.
6. Seizure prophylaxis for 7 days (e.g. **levetiracetam** or **phenytoin** per local protocol); treat clinical and electrographic seizures promptly.
7. Maintain normoglycaemia, normothermia, Na 135–145 mmol/L (higher target often used with hypertonic therapy per neurosurgery), platelets and coagulation corrected.
8. Urgent neurosurgery for evacuable haematoma; consider external ventricular drain for CSF diversion if ICP refractory.`,
    escalation: `• Refractory ICP despite tiered therapy: escalate sedation, neuromuscular blockade, repeat imaging, neurosurgical options including decompressive craniectomy discussion.
• Barbiturate infusion only in haemodynamically stable patients with refractory ICP, in a centre able to support it.
• Any herniation signs: immediate hyperosmolar therapy, neurosurgical emergency, brief hyperventilation as bridge.
• Transfer early to a centre with paediatric neurosurgery and ICP monitoring if not on site.`,
    pitfalls: `• A single episode of hypotension or hypoxia markedly worsens outcome — treat as emergencies, not observations.
• Prophylactic prolonged hyperventilation worsens outcome and is not recommended.
• Mannitol in a hypotensive, hypovolaemic child can precipitate cardiovascular collapse.
• Prophylactic hypothermia is not recommended to improve outcome.
• Missing non-accidental injury, cervical spine injury or extracranial bleeding as the cause of hypotension.`,
    sources: `Kochanek PM et al. Guidelines for the Management of Pediatric Severe Traumatic Brain Injury, Third Edition. Pediatr Crit Care Med. 2019 (Brain Trauma Foundation).`
  },
  "status-epilepticus": {
    presentation: `Convulsive seizure lasting ≥ 5 minutes, or repeated seizures without regaining consciousness — a time-critical emergency.
• Most prolonged seizures are febrile, infective, metabolic or due to missed antiepileptic doses; new-onset refractory status needs a cause hunt.
• Watch for non-convulsive status after convulsions stop: ongoing coma or subtle movements need EEG.
• ABCDE: airway, high-flow oxygen, glucose check immediately; do not delay first-line treatment for imaging.`,
    differentials: `• Hypoglycaemia, hyponatraemia, hypocalcaemia, hypomagnesaemia
• CNS infection: meningitis, encephalitis
• Intracranial haemorrhage, trauma, stroke, posterior reversible encephalopathy
• Intoxication or withdrawal (including antiepileptic non-adherence)
• Genetic / metabolic epilepsy syndromes (e.g. Dravet), inborn errors of metabolism
• Psychogenic non-epileptic events — but treat as status until proven otherwise`,
    investigations: `Bedside: glucose immediately, temperature, SpO₂, ECG, blood pressure; blood gas with electrolytes and lactate.
• Bloods: FBC, U&E, calcium, magnesium, phosphate, LFTs, antiepileptic levels if on therapy, toxicology as indicated.
• Cultures and empiric antimicrobials if infection suspected; LP only when safe and stabilised.
• Continuous EEG monitoring once convulsions stop if not waking, paralysed, or on infusion therapy.
• MRI brain when stabilised in new-onset or refractory status; CT urgently if trauma, focal signs or raised ICP concern.`,
    treatment: `1. At 5 min give first-line benzodiazepine: **lorazepam 0.1 mg/kg IV (max 4 mg)**, or **midazolam 0.2 mg/kg IV/IM/intranasal (max 10 mg)**, or **diazepam 0.2 mg/kg IV (max 10 mg)**; repeat once after 5–10 min if still seizing.
2. Correct glucose if low: **10% dextrose 2 mL/kg IV**; correct other electrolytes as results return.
3. By 20 min give ONE second-line agent: **levetiracetam 60 mg/kg IV (max 4500 mg)**, or **fosphenytoin 20 mg PE/kg IV (max 1500 mg PE)**, or **sodium valproate 20–40 mg/kg IV (max 3000 mg)** — equivalent efficacy in ESETT.
4. Call anaesthetics / PICU early — by second-line failure, prepare for RSI and intubation.
5. Third line: RSI and continuous infusion, e.g. **midazolam infusion** titrated to seizure suppression on continuous EEG, per local protocol.
6. Treat the cause in parallel: antimicrobials, electrolyte correction, antidotes as indicated.
7. Start maintenance antiepileptic therapy and document a rescue plan before stepping down.`,
    escalation: `• Refractory status (> 40–60 min or failure of second-line): PICU, intubation, infusion therapy and continuous EEG.
• Super-refractory status (> 24 h on infusion): specialist neurology input, consider additional agents, ketogenic diet, immunotherapy work-up.
• Airway compromise, hypoventilation or recurrent apnoea at any stage: intubate immediately, do not wait for the algorithm.
• Suspected encephalitis or autoimmune cause: escalate investigations and discuss immunotherapy with neurology.`,
    pitfalls: `• Under-dosing benzodiazepines and repeating them beyond two doses instead of moving to second-line therapy.
• Stopping at clinical convulsions: non-convulsive seizures continue in a substantial minority — use EEG.
• Valproate in undiagnosed metabolic / mitochondrial disease or liver failure can be harmful — check history and LFTs.
• Phenytoin is ineffective in toxin-induced seizures and must not be given IV rapidly in instability; fosphenytoin is preferred.
• Delaying treatment to obtain imaging or LP.`,
    sources: `Brophy GM et al. Guidelines for the evaluation and management of status epilepticus (Neurocritical Care Society). Neurocrit Care. 2012;17:3-23. DOI: 10.1007/s12028-012-9695-z. PMID: 22528274.
Kapur J et al. Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT). N Engl J Med. 2019;381:2103-2113. DOI: 10.1056/NEJMoa1905795. PMID: 31774955.
National Institute for Health and Care Excellence. Epilepsies in children, young people and adults. NICE Guideline NG217. 2022.`
  },
  "encephalopathy-coma": {
    presentation: `Acute encephalopathy: altered consciousness, behaviour or cognition developing over hours to days; coma is unrousable unresponsiveness.
• Severity markers: GCS ≤ 8, abnormal pupils or posturing, seizures, abnormal breathing pattern, signs of raised ICP.
• Causes are often reversible — hypoglycaemia, sepsis, toxins, metabolic derangement — so a structured ABCDE plus cause hunt is urgent.
• Protect the airway early if GCS ≤ 8, bulbar signs or hypoventilation.`,
    differentials: `• Hypoglycaemia and other metabolic: uraemia, liver failure / hyperammonaemia, electrolyte disturbance, inborn errors
• Sepsis and CNS infection: meningitis, encephalitis, cerebral malaria where relevant
• Toxins and drugs: opioids, sedatives, carbon monoxide, alcohol
• Structural: trauma, haemorrhage, stroke, tumour, hydrocephalus, raised ICP
• Seizures: non-convulsive status epilepticus, post-ictal state
• Autoimmune encephalitis, hypertensive encephalopathy / PRES`,
    investigations: `Bedside: glucose immediately, pupils, GCS, temperature, blood gas with lactate and electrolytes.
• Bloods: FBC, U&E, LFTs, ammonia, calcium, magnesium, coagulation, cultures, toxicology, antiepileptic levels; save serum and urine for metabolic testing.
• Give empiric antimicrobials (and aciclovir if encephalitis possible) without waiting for LP or imaging if infection is suspected.
• CT head if focal signs, trauma, raised ICP concern or unexplained coma; MRI when stable for finer diagnosis.
• EEG to exclude non-convulsive status; LP when safe (no focal signs, no coagulopathy, haemodynamically stable) — never delay antimicrobials for LP.
• Consider metabolic work-up: plasma amino acids, urine organic acids, especially in infants or recurrent episodes.`,
    treatment: `1. ABCDE: airway protection / intubation if indicated, oxygen to normal saturations, support circulation; treat hypotension promptly.
2. Correct hypoglycaemia immediately: **10% dextrose 2 mL/kg IV**, then a glucose infusion to prevent recurrence.
3. Treat seizures; if opioid toxicity is plausible, give **naloxone 10 mcg/kg IV** titrated to response (full reversal dose **100 mcg/kg, max 2 mg**) per local protocol.
4. If CNS infection is possible, give age-appropriate empiric antibiotics plus **aciclovir** for encephalitis cover without delay.
5. Raised ICP signs: head up 30 degrees, hyperosmolar therapy with **3% saline 2–5 mL/kg IV**, urgent imaging and neurosurgical discussion.
6. Hyperammonaemia: stop protein feeds, give IV glucose to suppress catabolism, seek metabolic advice urgently — ammonia scavengers and dialysis are specialist decisions.
7. Avoid sedatives that obscure examination unless needed for safety, ventilation or ICP control; document neurology before sedation where possible.`,
    escalation: `• GCS ≤ 8, falling GCS, abnormal pupils or posturing: PICU, neuroprotective ventilation, urgent imaging.
• Refractory hyperammonaemia, liver failure or suspected metabolic crisis: discuss early with metabolic / liver centre — transfer may be time-critical.
• Status epilepticus or non-convulsive seizures on EEG: follow status pathway with neurology input.
• No diagnosis after first-line work-up: broaden to autoimmune, metabolic and toxicology panels with specialist input.`,
    pitfalls: `• Forgetting the bedside glucose — the most rapidly reversible cause of coma.
• Delaying antibiotics or aciclovir for LP or CT in suspected CNS infection.
• Performing LP in a child with focal neurology, coagulopathy or instability.
• Attributing coma to a post-ictal state without EEG when non-convulsive status is possible.
• Missing non-accidental injury or occult intoxication in infants and adolescents.`,
    sources: `Fuhrman BP, Zimmerman JJ, eds. Fuhrman and Zimmerman's Pediatric Critical Care. Elsevier.
Rogers MC, ed. Rogers' Textbook of Pediatric Intensive Care. Wolters Kluwer.`
  },
  "meningitis": {
    presentation: `Bacterial meningitis: fever, headache, neck stiffness, photophobia, altered consciousness; infants show irritability, poor feeding, bulging fontanelle and seizures.
• Meningococcal disease may present with purpuric rash, shock and DIC — treat as sepsis simultaneously.
• Encephalitis adds prominent behaviour change, focal neurology and seizures, often with less neck stiffness.
• Severity markers: coma, status epilepticus, shock, raised ICP, hyponatraemia (SIADH).`,
    differentials: `• Viral meningitis / encephalitis (HSV, enterovirus)
• Subarachnoid haemorrhage, intracranial abscess, parameningeal infection (sinusitis, mastoiditis)
• Autoimmune encephalitis
• Febrile status epilepticus or sepsis without CNS infection
• Tuberculous or fungal meningitis in immunocompromised or exposed children
• Non-accidental injury or metabolic encephalopathy mimicking meningism`,
    investigations: `Bedside: ABCDE, glucose, GCS and pupils; do not delay antibiotics for investigations.
• Bloods: FBC, U&E, CRP, coagulation, blood gas, lactate, blood culture, meningococcal / pneumococcal PCR.
• LP when safe: opening pressure, MCS, Gram stain, culture, viral PCR, protein, glucose with paired blood glucose, lactate.
• Defer LP if: GCS reduced or fluctuating, focal neurology, seizures not yet controlled, coagulopathy, haemodynamic instability, or signs of raised ICP.
• CT before LP only for focal signs, papilloedema or coma — imaging must not delay antibiotics.
• MRI if encephalitis, abscess or complications suspected; audiology follow-up after bacterial meningitis.`,
    treatment: `1. ABCDE and sepsis resuscitation in parallel; treat shock with **0.9% saline 10 mL/kg IV** boluses with reassessment.
2. Empiric antibiotics within 1 hour — under 3 months: **cefotaxime 50 mg/kg IV** plus **amoxicillin 50 mg/kg IV** (Listeria cover) per local policy; over 3 months: **ceftriaxone 100 mg/kg IV (max 4 g)** or cefotaxime per local policy.
3. Add **aciclovir 10 mg/kg IV** (age-adjusted dosing in neonates per local policy) whenever encephalitis / HSV is possible.
4. Give **dexamethasone 0.15 mg/kg IV (max 10 mg)** with or just before the first antibiotic dose where pneumococcal or Hib meningitis is suspected, per local policy; continue only if confirmed as indicated.
5. Treat seizures, correct hypoglycaemia and electrolytes; manage raised ICP per the TBI / raised ICP principles.
6. Droplet precautions until 24 h of effective therapy; notify public health and arrange contact prophylaxis for meningococcal / Hib disease.
7. Narrow therapy on culture / PCR results with microbiology advice; typical bacterial courses are 7–14 days by organism.`,
    escalation: `• Shock, coma, status epilepticus or raised ICP: PICU admission and neuroprotective care.
• Neurosurgical input for hydrocephalus, subdural empyema or abscess.
• Deterioration despite antibiotics: repeat imaging for complications (infarction, empyema, ventriculitis) and review antimicrobial cover.
• Immunocompromised child or unusual organism: early infectious diseases consultation and broader cover.`,
    pitfalls: `• Delaying antibiotics to obtain LP or CT — give antibiotics first, investigate after.
• Omitting Listeria cover (amoxicillin) in young infants.
• Giving dexamethasone late (after antibiotics it loses benefit) or in meningococcal sepsis where it is not indicated.
• Assuming a normal CT makes LP safe in a clinically unstable child.
• Missing HSV encephalitis because fever or neck stiffness is absent — start aciclovir on suspicion.`,
    sources: `National Institute for Health and Care Excellence. Meningitis (bacterial) and meningococcal disease: recognition, diagnosis and management. NICE Guideline NG240. 2024.`
  },
  "peds-stroke": {
    presentation: `Paediatric stroke is uncommon but time-critical: acute focal deficit — hemiparesis, facial droop, speech disturbance, ataxia, visual loss — or seizures and encephalopathy in infants.
• Arterial ischaemic stroke predominates; risk factors include congenital heart disease, sickle cell disease, arteriopathy (including post-varicella), prothrombotic states and infection.
• Haemorrhagic stroke presents with headache, vomiting, reduced consciousness and seizures, often from AVM or coagulopathy.
• Score severity with the Pediatric NIH Stroke Scale (PedNIHSS) in children able to cooperate.`,
    differentials: `• Hemiplegic migraine
• Post-ictal Todd paresis, ongoing focal seizures
• Bell palsy (forehead involved in stroke, spared in Bell palsy — check carefully)
• Functional weakness
• CNS infection, demyelination, metabolic stroke-like episodes (e.g. MELAS)
• Intracranial tumour or haemorrhage`,
    investigations: `Bedside: ABCDE, glucose (exclude hypoglycaemia mimic), PedNIHSS, GCS, blood pressure in both arms where feasible.
• Urgent neuroimaging: MRI brain with MRA is preferred; CT / CTA if MRI unavailable or the child is unstable, to exclude haemorrhage and large-vessel occlusion.
• Bloods: FBC, coagulation, U&E, glucose; sickle cell status; consider thrombophilia and inflammatory markers as directed.
• ECG and echocardiogram for cardioembolic source; carotid / neck vessel imaging for arteriopathy or dissection.
• EEG if seizures or diagnostic doubt; LP only after imaging and if infection remains a concern.`,
    treatment: `1. ABCDE; correct hypoglycaemia; maintain normoxia, normothermia and normoglycaemia; avoid hypotension.
2. Urgent stroke / neurology and haematology consultation — treatment decisions in paediatric stroke are specialist-led.
3. Thrombolysis is generally NOT recommended in children outside specialist consultation and protocol settings; do not give adult-protocol alteplase routinely.
4. Mechanical thrombectomy may be considered in selected children with large-vessel occlusion at an experienced centre — early referral is essential.
5. Once haemorrhage is excluded, start **aspirin 1–5 mg/kg PO (max 300 mg)** daily for arterial ischaemic stroke unless a cardioembolic or dissection indication for anticoagulation is decided by specialists.
6. Sickle cell stroke: urgent exchange transfusion per haematology — do not delay for full work-up.
7. Haemorrhagic stroke: reverse coagulopathy, control blood pressure with specialist advice, urgent neurosurgical discussion.`,
    escalation: `• Large-vessel occlusion: immediate discussion with a thrombectomy-capable centre; time windows are extrapolated from adult practice and decisions are individualised.
• Reduced consciousness, malignant MCA swelling or haemorrhage: PICU, raised-ICP management, neurosurgery.
• Recurrent events or progressive arteriopathy: tertiary neurology / haematology work-up.
• Arrange early rehabilitation, and screen swallowing before oral intake in children with bulbar or severe deficits.`,
    pitfalls: `• Stroke is diagnosed late in children because migraine and Todd paresis are assumed — image acute focal deficits.
• Giving thrombolysis on adult criteria without paediatric specialist agreement.
• Missing sickle cell disease as the cause and delaying exchange transfusion.
• Aspirin before haemorrhage has been excluded on imaging.
• Forgetting cardiac sources: undiagnosed congenital heart disease and endocarditis.`,
    sources: `Ferriero DM et al. Management of Stroke in Neonates and Children: A Scientific Statement From the American Heart Association / American Stroke Association. Stroke. 2019.
Royal College of Paediatrics and Child Health. Stroke in childhood: clinical guideline for diagnosis, management and rehabilitation. 2017.`
  },
  "gbs-weakness": {
    presentation: `Guillain–Barré syndrome: progressive, symmetric, ascending flaccid weakness with areflexia over days to 4 weeks, often 1–3 weeks after a respiratory or GI infection.
• Severity markers: bulbar weakness, weak cough, falling vital capacity, autonomic instability (labile BP, arrhythmia, ileus), respiratory failure.
• Facial weakness, paraesthesia and pain are common; back and leg pain may dominate early in young children.
• Monitor respiratory function from admission — deterioration can be rapid and is the main reason for PICU.`,
    differentials: `• Acute transverse myelitis (sensory level, early bladder involvement, brisk reflexes later)
• Tick paralysis, botulism (descending weakness, pupillary signs)
• Poliomyelitis / acute flaccid myelitis (asymmetric, febrile onset)
• Myasthenia gravis (fatigable, ocular signs, reflexes preserved)
• Critical illness polyneuropathy / myopathy, hypokalaemia, periodic paralysis
• Spinal cord compression — image urgently if a sensory level or sphincter signs are present`,
    investigations: `Bedside: serial forced vital capacity (FVC) and negative inspiratory force where age allows, cough and gag assessment, continuous cardiac monitoring for autonomic dysfunction.
• Bloods: FBC, U&E (watch potassium), LFTs, CK; infectious screen as indicated (Campylobacter, EBV, CMV, influenza, Mycoplasma).
• LP: raised protein with normal white cell count (albuminocytological dissociation) — may be normal in the first week.
• MRI spine with contrast if diagnosis uncertain or cord pathology possible: cauda equina root enhancement supports GBS.
• Nerve conduction studies / EMG support the diagnosis but are not needed before treatment in a classic presentation.
• Baseline ECG, and immunoglobulin A level before IVIG (IgA deficiency risk).`,
    treatment: `1. Admit for monitoring: continuous ECG and BP, serial FVC; intubate electively for falling FVC (roughly **< 20 mL/kg**), weak cough, bulbar failure or hypoxia — do not wait for exhaustion.
2. Give **IVIG total 2 g/kg IV** divided over 2–5 days as first-line disease-modifying therapy — start within 2 weeks of onset where possible (EAN/PNS 2023).
3. Plasma exchange is an equally effective alternative in larger children — choose with neurology; do NOT combine or routinely repeat IVIG after exchange.
4. Corticosteroids are NOT effective in GBS and are not recommended.
5. Supportive care: VTE prophylaxis by age, physiotherapy, splinting, eye care, bowel and bladder care, early enteral nutrition.
6. Treat neuropathic pain (e.g. **gabapentin** per local dosing) and autonomic instability supportively; avoid sudden position changes.
7. Ventilate with a lung-protective strategy and plan for prolonged weaning; discuss tracheostomy timing if ventilation extends beyond about 2 weeks.`,
    escalation: `• Respiratory decline, bulbar failure or significant autonomic instability: PICU.
• Rapid progression, atypical features or no improvement: neurology review, reconsider myelitis / AFM, repeat imaging.
• Prolonged ventilation: tracheostomy discussion, rehabilitation referral, psychological support for child and family.
• Treatment-related fluctuation (deterioration after initial improvement within 8 weeks): discuss repeat immunotherapy with neurology — evidence is limited.`,
    pitfalls: `• Waiting for respiratory failure instead of elective intubation on falling FVC and bulbar signs.
• Giving corticosteroids as disease-modifying therapy — they do not help.
• Repeating IVIG routinely or combining IVIG with plasma exchange (exchange removes the IVIG). A second IVIG course given for poor prognosis is specifically not recommended (EAN/PNS 2023).
• Missing spinal cord compression or transverse myelitis because GBS was assumed.
• Under-treating pain and autonomic instability; sudden bradycardia can occur with suctioning — pre-oxygenate and monitor.`,
    sources: `Doets AY et al. Regional variation in clinical characteristics and outcome of Guillain-Barré syndrome / Guillain-Barré syndrome diagnosis and management reviews. Nat Rev Neurol. 2019.
Hughes RAC et al. Intravenous immunoglobulin for Guillain-Barré syndrome. Cochrane Database Syst Rev. 2014.
van Doorn PA et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain–Barré syndrome. Eur J Neurol. 2023;30(12):3646-3674. DOI: 10.1111/ene.16073.`
  },
  "brain-death-pathway": {
    presentation: `Brain death is the irreversible cessation of all brain function including the brainstem, determined clinically in a child with a known, irreversible cause of catastrophic brain injury.
• Determination follows the 2023 AAN / Child Neurology Society / SCCM / Society of Critical Care consensus practice guideline for paediatric brain death.
• It is a clinical determination made only when all prerequisites are met — never on imaging alone and never under time pressure from organ donation discussions.
• Separate the determination team from the organ procurement process; support the family throughout with clear, compassionate communication.`,
    differentials: `• Conditions mimicking brain death: deep sedation or recent neuromuscular blockade
• Severe hypothermia, profound hypotension or shock
• Major metabolic or endocrine derangement (severe electrolyte, hepatic, uraemic, glucose disturbance)
• Intoxication with CNS depressant drugs
• High cervical spinal cord injury complicating apnoea testing interpretation
• Locked-in syndrome and other non-brain-death causes of unresponsiveness (examination distinguishes these)`,
    investigations: `Prerequisites before testing: established irreversible cause, neuroimaging consistent with catastrophe, core temperature ≥ 36 °C, SBP / MAP ≥ age-appropriate targets, metabolic and endocrine derangements corrected, sedative drugs cleared (allow at least 5 half-lives, check levels where available), no neuromuscular blockade (confirm train-of-four).
• Clinical examination: coma with no response to noxious stimuli, absent pupillary light, corneal, oculocephalic / oculovestibular, gag and cough reflexes, no spontaneous respiratory effort.
• Apnoea test: pre-oxygenate, maintain oxygenation by apnoeic diffusion, confirm PaCO₂ ≥ 60 mmHg and ≥ 20 mmHg above baseline with pH < 7.30 and no respiratory effort; abort for instability.
• Two examinations by two different attending physicians, separated by the age-based observation period, each including an apnoea test unless a component cannot be completed safely.
• Ancillary testing (cerebral blood flow study or EEG per guideline) only when components of the examination or apnoea test cannot be completed or results are uncertain.`,
    treatment: `1. Confirm all prerequisites are met and documented before any examination — correct temperature, blood pressure, metabolic derangement; exclude drug effects.
2. Perform the full brainstem examination: pupils, corneal, oculocephalic / oculovestibular, gag, cough, and motor response to noxious stimulation in cranial nerve distribution.
3. Perform the apnoea test with continuous monitoring and immediate reconnection if hypotension, hypoxia or arrhythmia occurs (an aborted test is not a positive test).
4. Repeat the examination and apnoea test by a second attending physician after the observation period: **24 hours for infants 37 weeks gestation to 30 days**, **12 hours for children over 30 days** (2023 consensus).
5. If any component cannot be completed safely, obtain an approved ancillary test and interpret it with the clinical findings per the guideline.
6. Document date and time of death as the time the apnoea test criteria were met (or ancillary test reported, per local law / policy), and communicate the determination to the family clearly and separately from any donation conversation.
7. After determination, continue somatic support only as needed for organ donation evaluation with consent, or withdraw support with family-centred end-of-life care.`,
    escalation: `• Any confounder that cannot be corrected: defer determination — there is no deadline that justifies proceeding.
• Disagreement between examiners or equivocal ancillary results: do not declare; seek institutional ethics / senior review.
• Family distress or request for additional time or testing: involve senior clinicians, social work, spiritual care and, where needed, ethics consultation.
• Follow local law and institutional policy, which govern examiner qualifications, observation periods and documentation in your jurisdiction.`,
    pitfalls: `• Testing while sedative drugs, paralysis, hypothermia or metabolic derangement are still present.
• Accepting an aborted or incomplete apnoea test as positive.
• Relying on a single examination, or examiners who are not independent attending physicians.
• Conflating the determination with organ donation discussions or allowing donation timelines to drive testing.
• Spinal reflex movements misread as brain-mediated responses — explain them to family and staff in advance.`,
    sources: `Greer DM et al. Pediatric and Adult Brain Death / Death by Neurologic Criteria Consensus Practice Guideline. Neurology. 2023 (AAN, AAP, CNS, SCCM).
Nakagawa TA et al. Guidelines for the determination of brain death in infants and children: an update of the 1987 Task Force recommendations. Crit Care Med / Pediatr Crit Care Med. 2011.`
  },
  "sedation-delirium": {
    presentation: `Most PICU patients need analgosedation for ventilation, procedures and comfort; the goals are a calm, comfortable, lightly sedated child who can be assessed daily.
• Score regularly: COMFORT-B or State Behavioral Scale (SBS) for sedation, validated pain scores by age, WAT-1 for withdrawal, CAPD for delirium.
• Typical targets: SBS **0 to −1** or COMFORT-B in the lightly sedated range, unless deep sedation is specifically indicated (e.g. raised ICP, severe ARDS).
• Delirium presents as fluctuating inattention and altered awareness — hyperactive, hypoactive (commonest and most missed) or mixed.`,
    differentials: `• Under-treated pain, hunger, full bladder, uncomfortable position or lines
• Hypoxia, hypercapnia, sepsis, electrolyte disturbance, seizures
• Iatrogenic withdrawal from opioids or benzodiazepines after prolonged infusion
• Delirium from critical illness, sleep disruption, anticholinergic or sedative load
• Raised ICP or new intracranial event in the head-injured child
• Anxiety and ICU-related stress, especially in older children`,
    investigations: `Bedside scoring every shift: pain score, COMFORT-B / SBS, WAT-1 once daily after prolonged infusions, CAPD once or twice daily for delirium screening.
• Review the drug chart daily: cumulative opioid and benzodiazepine exposure, anticholinergic burden, sleep-wake pattern.
• If delirium or unexplained agitation: check glucose, electrolytes, blood gas, sepsis screen as indicated; review for seizures and consider EEG if fluctuating consciousness is unexplained.
• ECG / QTc before and during antipsychotic therapy if used for severe delirium.
• Daily sedation interruption or target review on the ward round, with a documented weaning plan once infusions exceed 5–7 days.`,
    treatment: `1. Treat pain first: **morphine infusion 10–40 mcg/kg/h IV** (bolus **100 mcg/kg, max 10 mg**) or fentanyl per local protocol; add regular paracetamol and regional techniques where possible.
2. Sedation: **midazolam infusion 30–120 mcg/kg/h IV** titrated to score is common practice, but minimise benzodiazepines where possible given delirium risk; consider dexmedetomidine or clonidine as adjuncts per local protocol.
3. Use the lightest effective target, daily interruption / reassessment, early mobilisation, day-night routine, parental presence and sleep protection.
4. Prevent withdrawal: after ≥ 5 days of infusion, convert to enteral methadone / clonidine or a structured taper per local protocol rather than stopping abruptly; score with WAT-1.
5. Treat withdrawal when WAT-1 ≥ 3: give rescue opioid / benzodiazepine dose per protocol and slow the taper.
6. Delirium: correct causes, reduce deliriogenic drugs, restore sleep and orientation; reserve antipsychotics (e.g. haloperidol or risperidone) for severe agitation endangering the child, with specialist advice and QTc monitoring — specific doses are deliberately protocol-led.
7. Document scores, target range and weaning plan daily; hand over the plan at every transition of care.`,
    escalation: `• Uncontrolled agitation or pain despite protocolised therapy: pain / sedation specialist review; reconsider occult causes (raised ICP, seizures, sepsis).
• Severe hyperactive delirium endangering airway or lines: senior review, psychiatry / neurology input, consider antipsychotic therapy with monitoring.
• Prolonged or complex withdrawal: pharmacy-led taper, consider methadone conversion and specialist pain service.
• SBS persistently −2 to −3 without indication: escalate as over-sedation — delay in weaning and ventilation harm.`,
    pitfalls: `• Sedating pain as agitation: always assess and treat pain before adding sedatives.
• Benzodiazepine-heavy regimens increase delirium and withdrawal; cumulative dose creeps up without daily review.
• Stopping long infusions abruptly and precipitating withdrawal.
• Missing hypoactive delirium because the child is quiet — screen with CAPD, do not rely on impression.
• Neuromuscular blockade without confirmed adequate sedation and analgesia first.`,
    sources: `Smith HAB et al. 2022 Society of Critical Care Medicine Clinical Practice Guidelines on Prevention and Management of Pain, Agitation, Neuromuscular Blockade, and Delirium in Critically Ill Pediatric Patients (PANDEM). Pediatr Crit Care Med. 2022;23(2):e74-e110. DOI: 10.1097/PCC.0000000000002873. PMID: 35119438.`
  }
});
