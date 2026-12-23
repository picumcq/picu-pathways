/* PICU Pathways — Phase 2 content: Respiratory */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "resp-failure": {
    presentation: `Respiratory failure is failure of oxygenation, ventilation, or both — any age, most often bronchiolitis, pneumonia, sepsis or upper airway obstruction.
• Signs: tachypnoea, recession, grunting, nasal flaring, tracheal tug, poor air entry, altered consciousness.
• Severity markers: apnoea, bradycardia, silent chest, exhaustion, SpO₂ not maintained despite escalating O₂, rising CO₂ with acidosis.
• Type 1: hypoxaemic (low PaO₂, normal/low PaCO₂). Type 2: hypercapnic (high PaCO₂, pH falling).
• Do a rapid ABCDE, apply O₂, get continuous SpO₂, ECG and capnography monitoring, and senior help early.`,
    differentials: `• Upper airway obstruction — croup, epiglottitis, foreign body, anaphylaxis
• Lower airway — bronchiolitis, asthma, pneumonia / empyema
• Parenchymal — pulmonary oedema, pARDS, aspiration
• Central / neuromuscular — sepsis, seizures, raised ICP, Guillain–Barré, myasthenia, intoxication
• Pleural — pneumothorax, large effusion
• Cardiac — duct-dependent lesion, myocarditis, decompensated congenital heart disease
• Metabolic — severe acidosis (DKA, salicylate) driving compensatory hyperventilation`,
    investigations: `• Bedside: SpO₂, respiratory rate and work of breathing trend, continuous ECG/BP, end-tidal or transcutaneous CO₂ on NIV.
• Blood gas (capillary/arterial): pH, PaCO₂, PaO₂, lactate, glucose — a rising CO₂ with **pH < 7.25** despite NIV is an intubation trigger, not a number to watch.
• CXR after stabilisation: consolidation, hyperinflation, pneumothorax, tube position.
• FBC, U&E, CRP, blood culture, viral PCR / respiratory panel if infection suspected.
• Consider echo if cardiac cause, pulmonary hypertension or poor response to support.
• Reassess after every escalation — response within 30–60 min decides the next step.`,
    treatment: `1. Position upright if tolerated, give O₂ to target **SpO₂ 92–96%** (88–92% in chronic hypercapnia / cyanotic heart disease per local plan).
2. Low-flow O₂ failing → high-flow nasal cannula (HFNC): **2 L/kg/min** up to 20 kg, then titrate to max ~50 L/min; reassess work of breathing and gas in 1–2 h.
3. HFNC failing, or significant hypercapnia → CPAP **5–8 cmH₂O** or BiPAP (IPAP 10–16 / EPAP 5–8 cmH₂O) with a fitted mask and NG tube on free drainage.
4. Treat the cause in parallel: antibiotics, bronchodilators, steroids or fluid as the pathway directs — support alone does not fix the driver.
5. Correct dehydration cautiously: oral/NG feeds if safe, otherwise IV maintenance; avoid fluid overload, which worsens oxygenation.
6. Intubate (see RSI pathway) for: apnoea, exhaustion, GCS falling, refractory hypoxaemia, or **pH < 7.25 and worsening** despite maximal NIV.
7. After intubation: lung-protective ventilation, tidal volume **4–8 mL/kg**, adequate PEEP, sedation, capnography, CXR to confirm tube position.`,
    escalation: `• No improvement after 1–2 h on HFNC, or any apnoea / rising CO₂ → start CPAP/NIV and call PICU.
• NIV failure, recurrent apnoea, haemodynamic instability or falling GCS → intubate; do not persist with NIV in a tiring child.
• Refractory hypoxaemia on conventional ventilation → discuss HFOV / ECMO referral early with the retrieval / ECMO centre.
• Any child needing FiO₂ > 0.6, CPAP ≥ 8 cmH₂O or BiPAP belongs in PICU, not a ward.`,
    pitfalls: `• Sedating an obstructed or tiring child to "settle" them — removes their drive and precipitates arrest.
• Persisting with a failing modality out of reluctance to intubate; exhaustion is a late, pre-arrest sign.
• High-flow O₂ masking a rising CO₂ — saturation can look fine while pH falls; get a gas.
• Fluid overload from repeated boluses worsening pulmonary oedema and oxygenation.
• Missing pneumothorax after starting positive pressure — sudden deterioration needs immediate exclusion.`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..
Emeriaud G et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023.`
  },
  "bronchiolitis": {
    presentation: `Viral lower respiratory infection (usually RSV) of infants < 12 months, peak age 2–6 months, in winter epidemics.
• Course: 2–3 days of coryza, then cough, tachypnoea, recession, widespread crackles and wheeze, poor feeding.
• Severity markers: age < 6 weeks, prematurity, chronic lung / congenital heart disease, apnoea, SpO₂ < 92%, dehydration.
• Apnoea may be the presenting feature in young infants, even with a clear chest.
• Assess ABCDE, hydration and feeding — most need support only, not drugs.`,
    differentials: `• Viral-induced wheeze / early asthma (older infant, recurrent, bronchodilator-responsive)
• Pneumonia (focal signs, high fever, toxicity)
• Pertussis (paroxysmal cough, apnoea, lymphocytosis — see pertussis pathway)
• Cardiac failure / congenital heart disease (murmur, hepatomegaly, poor growth)
• Foreign body (sudden onset, no prodrome, focal signs)
• Sepsis in the febrile young infant — do not anchor on bronchiolitis alone`,
    investigations: `• Diagnosis is clinical; investigations are for severity and to exclude other causes.
• Continuous SpO₂; blood gas only if severe, apnoeic or failing on support — expect raised CO₂ before hypoxaemia worsens.
• Nasopharyngeal aspirate / PCR for RSV and other viruses — cohorting and epidemiology, does not change management.
• CXR only if severe, atypical or deteriorating: usually hyperinflation and patchy atelectasis; avoid routine films.
• FBC/CRP do not reliably separate viral from bacterial disease — do not start antibiotics on numbers alone.
• Blood glucose and U&E if dehydrated or IV fluids running.`,
    treatment: `1. Supportive care is the treatment: minimal handling, cluster observations, nurse head-up.
2. O₂ to keep **SpO₂ ≥ 92%**: start low-flow, escalate to HFNC **2 L/kg/min** if work of breathing or O₂ need rises.
3. Apnoea, HFNC failure or rising CO₂ → CPAP **5–7 cmH₂O** in PICU/HDU.
4. Fluids: small frequent oral/NG feeds if safe; if respiratory rate > 60 or feeding < 50–75% of usual, give NG or IV fluids at **2/3 maintenance** and monitor sodium (SIADH is common).
5. Suction only if secretions obstruct the nose/airway — routine deep suction worsens oedema and apnoea.
6. Do NOT give routine bronchodilators, steroids, adrenaline nebulisers, hypertonic saline or antibiotics — none improve outcomes (AAP guideline).
7. Intubate for recurrent apnoea, exhaustion or refractory hypercapnia; ventilate with adequate expiratory time and accept permissive hypercapnia if pH acceptable.`,
    escalation: `• Apnoea (even brief, in a young infant), SpO₂ < 92% on HFNC, or rising CO₂ → HDU/PICU and CPAP.
• Increasing work of breathing with poor response to CPAP, or pH < 7.25 → intubation and ventilation.
• Most infants improve over 3–5 days; deterioration after day 5 suggests bacterial superinfection or another diagnosis — re-evaluate.
• Discuss early with PICU if < 6 weeks old, ex-preterm, or with chronic lung / heart disease.`,
    pitfalls: `• Giving salbutamol or steroids "just in case" — no benefit, adds tachycardia and agitation.
• Over-investigating and over-handling a stable infant, worsening distress.
• Full maintenance IV fluids → hyponatraemia from SIADH; restrict and check electrolytes.
• Missing apnoea risk in infants < 6 weeks — they need monitored admission even if saturations are normal.
• Attributing fever and toxicity in a young infant to bronchiolitis and missing sepsis / UTI.`,
    sources: `Ralston SL et al. Clinical Practice Guideline: The Diagnosis, Management, and Prevention of Bronchiolitis. Pediatrics. 2014;134(5):e1474-e1502.
National Institute for Health and Care Excellence. Bronchiolitis in children: diagnosis and management. NICE Guideline NG9. 2015 (updated 2021).`
  },
  "status-asthmaticus": {
    presentation: `Severe acute asthma unresponsive to initial bronchodilators — a life-threatening emergency at any age > 12 months.
• Signs: severe recession, widespread wheeze or silent chest, inability to speak/feed, tachycardia, exhaustion.
• Severity markers: SpO₂ < 92% in air, PEF < 33% best/predicted (if measurable), silent chest, cyanosis, hypotension, altered consciousness.
• A normal or rising PaCO₂ in a tiring asthmatic is ominous — it signals failure to ventilate, not improvement.
• Continuous monitoring, ABCDE, and PICU involvement from the start.`,
    differentials: `• Anaphylaxis (urticaria, angioedema, stridor, hypotension — treat with IM adrenaline)
• Foreign body (sudden, monophonic/focal wheeze, no prior asthma)
• Croup / upper airway obstruction (stridor, barking cough, upper airway noise)
• Pneumonia / pneumothorax (focal signs, asymmetry — pneumothorax can complicate asthma itself)
• Bronchiolitis (infant, first episode, viral prodrome)
• Vocal cord dysfunction / dysfunctional breathing (older child, inspiratory noise, normal gases)`,
    investigations: `• Continuous SpO₂, ECG (arrhythmia risk with β₂-agonists and hypoxia), BP.
• Blood gas: expect low PaCO₂ first; normal/high PaCO₂, **pH < 7.25** or lactate rise = severe, pre-intubation picture.
• U&E — hypokalaemia and hypomagnesaemia from salbutamol; glucose often high.
• CXR only if focal signs, asymmetry, subcutaneous emphysema or deterioration — exclude pneumothorax / consolidation.
• PEF if the child can do it and it does not delay treatment; never delay bronchodilators for tests.
• Theophylline level if already on aminophylline/theophylline at home.`,
    treatment: `1. High-flow O₂ to **SpO₂ 94–98%**. Nebulised **salbutamol 2.5 mg (< 5 y) / 5 mg (≥ 5 y)** driven by O₂, plus **ipratropium 250 mcg** nebulised, repeated as needed or continuous nebulisation.
2. Steroid early: **prednisolone 1–2 mg/kg PO (max 40 mg)** or **methylprednisolone 1 mg/kg IV (max 40 mg)** if vomiting / IV access in place.
3. **Magnesium sulfate 25–75 mg/kg IV (max 2 g)** over 20 min — give early in severe attacks.
4. IV salbutamol if poor response: loading **15 mcg/kg IV (max 250 mcg)** over 10 min, then infusion **1–2 mcg/kg/min**, titrated (up to 5 mcg/kg/min in PICU with ECG/K⁺ monitoring).
5. Aminophylline if still refractory and not already on theophylline: loading **5 mg/kg IV (max 500 mg)** over 20 min, then **1 mg/kg/h** infusion (0.5 mg/kg/h if > 12 y); check levels.
6. Consider NIV (BiPAP) in PICU for the tiring but protecting child while infusions run — a bridge, not a substitute for intubation if deteriorating.
7. Intubate for exhaustion, falling GCS, refractory hypoxia or rising CO₂: most experienced operator, **ketamine 1–2 mg/kg IV** induction, ventilate slowly with long expiratory time and permissive hypercapnia; watch for breath-stacking and pneumothorax.`,
    escalation: `• Needing IV bronchodilator infusions, magnesium without response, or NIV → PICU.
• Rising PaCO₂, pH < 7.25, silent chest or drowsiness → prepare for intubation immediately.
• Post-intubation hypotension: disconnect briefly to allow exhalation, give fluid bolus **10 mL/kg**, reduce rate — think breath-stacking and pneumothorax.
• Refractory cases: discuss ketamine infusion, terbutaline or ECMO with the PICU/ECMO centre early, before arrest.`,
    pitfalls: `• Delaying magnesium and steroids while repeating nebulisers that are not working.
• Sedation without intubation readiness — loss of airway and drive in a hypercapnic child.
• Ventilating too fast after intubation: breath-stacking → hypotension and pneumothorax. Allow full exhalation.
• Forgetting potassium: salbutamol and aminophylline drive K⁺ down — check and replace.
• Aminophylline loading in a child already on theophylline → toxicity (arrhythmia, seizures); omit the load and check a level.`,
    sources: `Global Initiative for Asthma. Global Strategy for Asthma Management and Prevention. GINA Report, 2025.
British Thoracic Society, NICE and Scottish Intercollegiate Guidelines Network. Asthma: diagnosis, monitoring and chronic asthma management. NICE Guideline NG245. 2024. (Acute asthma attack care remains in the BTS/SIGN acute asthma guidance carried in the NG244 pathway.)`
  },
  "pards": {
    presentation: `pARDS (PALICC-2, 2023): acute hypoxaemic respiratory failure within 7 days of a clinical insult, with new infiltrate(s) on imaging, not fully explained by cardiac failure or fluid overload.
• Severity by oxygenation on invasive ventilation: mild **OI 4–< 8**, moderate **OI 8–< 16**, severe **OI ≥ 16** (use OSI when no arterial line: 5–< 7.5, 7.5–< 12.3, ≥ 12.3).
• Triggers: pneumonia, sepsis, aspiration, trauma, transfusion, pancreatitis, near-drowning.
• Signs: refractory hypoxaemia out of proportion to auscultation, stiff lungs, high ventilator pressures.
• Non-invasive support with worsening oxygenation can meet "at risk / possible pARDS" criteria — escalate rather than watch.`,
    differentials: `• Cardiogenic pulmonary oedema / fluid overload (echo, BNP, response to diuresis)
• Lobar collapse / mucus plugging (sudden, focal — bronchoscopy may help)
• Pneumonia without ARDS physiology (better compliance, lower OI)
• Pulmonary haemorrhage (blood-stained secretions, falling Hb)
• Pneumothorax / pleural effusion on the ventilator
• Transfusion-related acute lung injury (within 6 h of blood products)`,
    investigations: `• Arterial gas with OI calculation: **OI = (mean airway pressure × FiO₂ × 100) / PaO₂** — recalculate after ventilator changes.
• CXR / lung ultrasound: bilateral or unilateral infiltrates; ultrasound helps track effusion and recruitment.
• Echo: exclude cardiac cause, assess pulmonary hypertension and right ventricular function, guide fluids.
• Microbiology: tracheal aspirate, blood cultures, viral PCR including influenza / RSV.
• FBC, U&E, LFT, coagulation, CRP/procalcitonin; conservative fluid balance charting is itself a monitor.
• CT only if it will change management (e.g. surgical focus) and the child is transportable.`,
    treatment: `1. Lung-protective ventilation: tidal volume **3–8 mL/kg** predicted body weight (start ~6 mL/kg), plateau pressure **≤ 28 cmH₂O**, driving pressure **≤ 15 cmH₂O** where measurable.
2. PEEP: titrate to oxygenation and compliance, typically **10–15 cmH₂O** in moderate–severe pARDS per PALICC-2 PEEP/FiO₂ tables; avoid derecruitment.
3. Targets: **SpO₂ 88–97%** (accept 85–88% in severe pARDS to limit pressures), permissive hypercapnia keeping **pH > 7.15–7.20**, avoid routine hyperoxia.
4. Conservative fluids once resuscitated: aim neutral-to-negative balance; diurese if overloaded, avoid unnecessary boluses.
5. Prone positioning in severe pARDS (OI ≥ 16) — prolonged sessions, trained team, secure tube and lines first.
6. Neuromuscular blockade (e.g. **vecuronium 0.1 mg/kg IV bolus, then infusion**) for ventilator dyssynchrony or severe hypoxaemia in the first 48 h; ensure deep sedation first.
7. Treat the cause: early appropriate antibiotics, source control; steroids are NOT routine — consider only for a specific indication (e.g. refractory septic shock, Pneumocystis, late fibroproliferative phase per consultant decision).
8. HFOV is not routine (PALICC-2); inhaled nitric oxide only as a bridge in documented pulmonary hypertension / RV failure or while arranging ECMO.
9. Early enteral nutrition if tolerated, head-up 30°, VAP care, daily sedation review.`,
    escalation: `• **OI ≥ 16** despite optimisation, or OI rising on two gases → prone, senior PICU review, inform ECMO centre early.
• **OI > 40**, or refractory hypoxaemia with pH < 7.15, or severe air leak → formal ECMO referral (VV usually; VA if cardiac failure).
• Do not wait for arrest to refer: discuss at OI 20–30 if trajectory is worsening.
• New hypotension or desaturation: exclude tube displacement, pneumothorax and plugging before escalating pressures.`,
    pitfalls: `• Large tidal volumes "to correct CO₂" — ventilator-induced lung injury; accept hypercapnia within pH limits.
• Chasing SpO₂ 100% with high FiO₂ and pressures instead of accepting 88–92% in severe disease.
• Fluid creep from maintenance, drug infusions and boluses worsening lung water.
• Delayed ECMO referral — by the time OI is extreme and multi-organ failure set in, benefit is lost.
• Forgetting the abdomen and nutrition: distension splints the diaphragm; ileus needs NG decompression.`,
    sources: `Emeriaud G et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023.
Extracorporeal Life Support Organization. ELSO Red Book: The ELSO Guide to Extracorporeal Life Support. 6th ed.`
  },
  "upper-airway": {
    presentation: `Two distinct emergencies share this pathway — separate them clinically, do not instrument the airway to find out.
• Croup (laryngotracheitis): 6 months–6 years, barking cough, inspiratory stridor, steeple sign; worse at night, low-grade fever, child usually well between coughing fits.
• Epiglottitis: 2–7 years (now rarer post-Hib, also other bacteria), toxic, high fever, drooling, tripod position, soft/absent cough, thumbprint epiglottis — a pre-arrest picture.
• Severity (croup, Westley): stridor at rest, recession, decreased air entry, altered consciousness = severe.
• Keep the child calm, upright, with a parent; agitation worsens dynamic obstruction.`,
    differentials: `• Bacterial tracheitis (toxic croup-like picture, poor response to adrenaline/steroids, thick secretions)
• Foreign body (sudden stridor/cough, no fever or prodrome)
• Anaphylaxis (angioedema, urticaria, exposure history)
• Retropharyngeal / peritonsillar abscess (fever, neck stiffness, drooling, trismus)
• Laryngomalacia / vocal cord palsy (chronic stridor in an infant, not acute and toxic)
• Inhaled thermal / chemical injury (history, soot, singed hairs)`,
    investigations: `• Clinical diagnosis first: in suspected epiglottitis, NO tongue depressor, NO direct inspection, NO cannula attempts that distress the child until the airway team is present.
• Continuous SpO₂; blood gas only if severe and obtainable without distress — hypercapnia is late.
• Neck X-ray only in a stable, atypical child with the airway team nearby: steeple (croup) vs thumbprint (epiglottitis); never send an unstable child alone to radiology.
• Flexible nasendoscopy / theatre laryngoscopy by ENT–anaesthesia is the definitive test for epiglottitis and tracheitis.
• After the airway is secured: blood cultures, FBC/CRP, then imaging as needed.
• Westley score documents croup severity and response to treatment.`,
    treatment: `1. Calm, upright, parent-held; continuous monitoring; summon anaesthesia + ENT early for any severe or epiglottitis-suspected case.
2. Croup — **dexamethasone 0.6 mg/kg PO/IV (max 16 mg)**; improvement usually within 1–3 h. (Prednisolone 1–2 mg/kg PO is an alternative.)
3. Croup, moderate–severe or steroid-unresponsive: nebulised **adrenaline 0.5 mL/kg of 1 mg/mL (1:1000) solution (max 5 mL)** driven by O₂ — effect in ~30 min, wears off by ~2 h; observe ≥ 2–3 h after.
4. Epiglottitis: take straight to theatre with anaesthesia + ENT; inhalational induction in the sitting position, intubate (smaller tube ready), rigid bronchoscopy / tracheostomy backup on standby.
5. Once the airway is secured in epiglottitis: **ceftriaxone 50 mg/kg IV daily (max 2 g)** (covers Hib, streptococci, staphylococci pending cultures).
6. Bacterial tracheitis: theatre debridement of pseudomembrane, intubation, broad-spectrum IV antibiotics, frequent suctioning / tube surveillance.
7. Heliox may temporise in croup where available but must not delay steroids, adrenaline or definitive airway help.`,
    escalation: `• Stridor at rest not settling after steroids ± adrenaline, or any drooling toxic child → PICU + theatre with anaesthesia/ENT.
• Adrenaline requirement repeating within 2 h → intubation in theatre/controlled setting, PICU admission.
• Intubated croup usually needs 24–72 h; plan extubation when an air leak returns and steroids given.
• Failed intubation in epiglottitis → rigid bronchoscopy or surgical airway by ENT — this is why they are present from the start.`,
    pitfalls: `• Inspecting the throat or forcing a cannula in epiglottitis — can convert partial to complete obstruction.
• Sending a drooling, tripod child unescorted to X-ray or CT.
• Discharging a croup child immediately after adrenaline — obstruction recurs as it wears off; observe.
• Assuming all post-Hib-era epiglottitis is gone; also consider it in older / vaccinated children with the classic picture.
• Undersized-team intubation attempts on the ward instead of a controlled theatre intubation.`,
    sources: `Westley CR et al. Nebulized racemic epinephrine by IPPB for the treatment of croup: a double-blind study. Am J Dis Child. 1978;132:484-487. PMID: 347921.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..`
  },
  "foreign-body": {
    presentation: `Inhaled foreign body, typically 1–3 years old, often a nut, food bolus, coin-sized toy part or grape fragment.
• Classic triad is often incomplete: sudden choking episode, then cough, wheeze or stridor; a witnessed choking event is the strongest clue.
• Signs depend on site: laryngeal/tracheal — stridor, brassy cough; bronchial — unilateral wheeze, reduced air entry, later recurrent infection.
• Complete obstruction presents as ineffective cough, silent chest, cyanosis and collapse — act immediately, do not image.
• A "choking episode that settled" still needs work-up: most retained bodies have a normal examination later.`,
    differentials: `• Croup (barking cough, stridor — but no choking episode, viral prodrome)
• Asthma / bronchiolitis (bilateral signs, gradual onset)
• Anaphylaxis (angioedema, urticaria, multi-system)
• Pneumonia (fever, gradual, no sudden onset)
• Oesophageal foreign body (drooling, dysphagia — can compress the trachea and mimic airway FB)
• Retropharyngeal abscess (fever, neck stiffness, toxic)`,
    investigations: `• Stable child: CXR inspiratory ± expiratory / lateral decubitus films — look for air trapping, hyperinflation of one lung, atelectasis; most food bodies are radiolucent.
• A normal CXR does NOT exclude a foreign body — sensitivity is limited, especially < 24 h.
• CT chest with contrast only if it will change the plan and bronchoscopy is not already indicated; it must not delay theatre in a symptomatic child.
• Flexible bronchoscopy can be diagnostic where expertise exists; rigid bronchoscopy is diagnostic AND therapeutic and is the gold standard.
• Bloods only as pre-anaesthetic work-up; keep the child nil by mouth once suspicion is firm.
• Decision threshold: witnessed choking + any persistent sign or focal film finding → bronchoscopy.`,
    treatment: `1. Complete obstruction with ineffective cough, conscious (2025 AHA/AAP sequence): infant — repeated cycles of **5 back blows alternating with 5 chest thrusts** (never abdominal thrusts); child — repeated cycles of **5 back blows alternating with 5 abdominal thrusts**; call for help. Unconscious: start CPR.
2. NEVER blind finger sweep — it pushes the body deeper.
3. Partial obstruction with effective cough: do not intervene physically; keep calm and upright, continuous monitoring, straight to definitive care.
4. Nil by mouth, minimal distress, parent present; avoid sedation or airway instrumentation outside theatre.
5. Arrange urgent rigid bronchoscopy under GA with ENT / paediatric surgery + anaesthesia — the definitive treatment; have tracheostomy and smaller tubes available.
6. After removal: observe for airway oedema; **dexamethasone 0.6 mg/kg IV (max 16 mg)** if significant oedema or multiple passes.
7. Antibiotics only if there is established secondary infection, not routinely for removal alone.`,
    escalation: `• Any hypoxia, stridor at rest or deteriorating consciousness → immediate theatre / resuscitation with the airway team, PICU informed.
• Post-bronchoscopy: PICU/HDU if intubated, oedematous or if a distal / fragmented body (e.g. peanut oil inflammation) is suspected.
• Retained fragments cause recurrent pneumonia and bronchiectasis — re-bronchoscopy if symptoms or focal signs persist.
• Transfer to a centre with rigid bronchoscopy capability if not available locally — escorted, nil by mouth, monitored.`,
    pitfalls: `• Reassurance from a normal CXR and normal examination — the commonest route to a retained body and bronchiectasis.
• Treating unilateral wheeze as "asthma" for weeks without revisiting the choking history.
• Blind finger sweeps and premature intubation attempts that convert partial to complete obstruction.
• Peanuts are the worst offenders: oils cause intense chemical inflammation; expect a difficult, oedematous airway.
• Forgetting the oesophageal body: drooling with respiratory signs may need endoscopy, not bronchoscopy — imaging/localisation first if stable.`,
    sources: `Joyner BL Jr, Dewan M, Bavare A, et al. Part 6: Pediatric Basic Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S424-S447. DOI: 10.1161/CIR.0000000000001370. PMID: 41122891. — foreign-body airway obstruction algorithm.
European Resuscitation Council Guidelines 2021: Paediatric Life Support. Resuscitation. 2021.`
  },
  "pneumonia-empyema": {
    presentation: `Community-acquired pneumonia complicated by parapneumonic effusion or empyema — usually S. pneumoniae, S. aureus or S. pyogenes.
• Course: several days of fever, cough and breathlessness, then persisting fever and worsening distress despite 48–72 h of antibiotics.
• Signs: reduced air entry and dullness on one side, splinting, scoliosis away from the effusion, tachypnoea, hypoxia.
• Severity markers: mediastinal shift, large effusion (> 1/2 hemithorax), respiratory failure, sepsis, necrotising change / pneumatoceles (think S. aureus / MRSA).
• Effusion in a child failing to improve on antibiotics is empyema until proven otherwise.`,
    differentials: `• Simple parapneumonic effusion (early, free-flowing, may still resolve with antibiotics alone)
• Lung abscess / necrotising pneumonia (air–fluid level within parenchyma, not pleura)
• Malignancy / lymphoma (mass, chronic course, B symptoms)
• Tuberculosis (contacts, chronicity, endemic exposure)
• Congenital cystic lesion with infection (CPAM — prior imaging, recurrent same-site infection)
• Transudates: cardiac failure, nephrotic syndrome, hypoalbuminaemia (usually bilateral, non-febrile course)`,
    investigations: `• Chest ultrasound is the key test: confirms effusion, size, septations/loculations and marks a safe drain site. Do this before any drain.
• CXR: effusion size, mediastinal shift, parenchymal necrosis, pneumatoceles, air leak.
• Bloods: FBC, CRP trend, U&E, blood culture; pleural fluid (if sampled) for culture, Gram stain and pneumococcal PCR — fluid pH is not used in children as in adults.
• Sputum / tracheal aspirate culture if intubated; viral PCR to exclude co-infection.
• CT chest with contrast only for suspected necrosis/abscess, failure to improve, or pre-surgical planning.
• Re-image if fever persists > 48–72 h after drainage — undrained loculation is the usual cause.`,
    treatment: `1. ABCDE, O₂ to **SpO₂ ≥ 92%**, continuous monitoring; treat sepsis in parallel if present.
2. IV antibiotics: **ceftriaxone 50 mg/kg IV daily (max 2 g)** or co-amoxiclav per local policy; add **clindamycin 10 mg/kg IV q8h (max 600 mg/dose)** or vancomycin if S. aureus / MRSA or necrotising disease is suspected — refine with microbiology.
3. Small effusion (< 10 mm on ultrasound, child improving): antibiotics and observation alone are reasonable.
4. Moderate–large effusion, respiratory compromise or persisting sepsis → ultrasound-guided small-bore chest drain (pigtail) with underwater seal, placed under sedation/GA with analgesia.
5. Loculated empyema: intrapleural fibrinolytic through the drain per local protocol (agent and dose vary by centre — confirm locally rather than improvising), or proceed to VATS if fibrinolysis is unsuitable.
6. Analgesia and physiotherapy: regular **paracetamol 15 mg/kg q6h (max 1 g/dose)** plus opioid as needed — a splinting, painful child does not ventilate or clear secretions.
7. Step down to oral antibiotics when afebrile 24–48 h, drain out and improving; total course usually 2–4 weeks, guided by CRP and imaging.`,
    escalation: `• Respiratory failure, mediastinal shift or septic physiology → PICU; drain urgently, do not wait for the full antibiotic course to "work".
• No improvement 48–72 h after drain ± fibrinolytic, or bronchopleural fistula / trapped lung → paediatric surgery for VATS / decortication.
• Necrotising pneumonia with air leak or haemoptysis → PICU, surgical and interventional radiology discussion.
• Persistent fever after apparent resolution: re-image — look for a second loculation, abscess or wrong organism.`,
    pitfalls: `• Inserting a drain without ultrasound — wrong site, solid organ injury, or draining consolidated lung.
• Persisting with antibiotics alone for a large loculated empyema; fever will not settle until the pleural space is drained.
• Large-bore drains and excessive suction: small-bore pigtails with fibrinolysis are as effective and better tolerated.
• Stopping antibiotics at drain removal — parenchymal infection needs the full course.
• Missing S. aureus: rapid deterioration, pneumatoceles and air leak should prompt anti-staphylococcal cover early.`,
    sources: `Harris M et al. British Thoracic Society guidelines for the management of community acquired pneumonia in children: update 2011. Thorax. 2011.
Bradley JS et al. The management of community-acquired pneumonia in infants and children older than 3 months of age: clinical practice guidelines by PIDS and IDSA. Clin Infect Dis. 2011.`
  },
  "rsi-airway": {
    presentation: `Rapid sequence intubation in PICU: a planned, rehearsed procedure for a child who needs a definitive airway for respiratory failure, airway protection or raised ICP.
• Indications: refractory hypoxaemia/hypercapnia, exhaustion or apnoea, GCS ≤ 8 or falling, airway obstruction, status epilepticus, shock needing controlled ventilation.
• Predict difficulty: small mouth, micrognathia, midface hypoplasia, neck immobility, obesity, known syndrome, previous difficult intubation.
• A failed airway in a child desaturates fast — pre-oxygenation and a declared Plan B/C (supraglottic airway, second operator, ENT/surgical help) come before drugs.
• Use a checklist and a trained team: intubator, assistant, drugs, monitoring — brief roles out loud.`,
    differentials: `• This pathway is procedural; the "differential" is why intubation is hard or risky here:
• Full stomach / recent feed — aspiration risk (modified RSI, suction ready)
• Raised ICP — avoid hypotension and hypercapnia, which worsen secondary brain injury
• Shock — induction agents can precipitate cardiovascular collapse; resuscitate and have push-dose pressor ready
• Upper airway obstruction (epiglottitis, foreign body) — theatre, inhalational induction, ENT present; RSI may be the wrong technique
• Cervical spine injury — inline stabilisation, video laryngoscopy
• Severe metabolic acidosis — the child depends on compensatory hyperventilation; match minute ventilation after intubation`,
    investigations: `• Before: continuous SpO₂, ECG, NIBP cycling, waveform capnography ready and checked, suction tested, two working IV/IO lines.
• Kit check: laryngoscope + video laryngoscope, tubes (predicted size, one above, one below), bougie, supraglottic airway, oropharyngeal airways, bag-mask with PEEP valve.
• Tube size (uncuffed): **age/4 + 4**; cuffed: **age/4 + 3.5**; depth ≈ 3 × tube size in cm at the lips.
• Blood gas, glucose and electrolytes immediately before if time allows — hypoglycaemia and hypokalaemia change drug choices.
• CXR and capnography AFTER intubation confirm position; never rely on auscultation alone.
• Document: drugs, doses, attempts, best view, tube size/depth, capnography trace.`,
    treatment: `1. Pre-oxygenate 3 min with 100% O₂ by bag-mask (gentle assisted breaths if apnoeic); leave nasal cannula O₂ on during laryngoscopy for apnoeic oxygenation; position head-up/sniffing, suction under the pillow.
2. Optimise physiology first: fluid bolus **10 mL/kg** if shocked, push-dose adrenaline drawn up (**10 mcg/kg IV** diluted ready) for predicted collapse.
3. Premedicate selectively: **atropine 20 mcg/kg IV (min 100 mcg, max 600 mcg)** for infants, bradycardia risk or suxamethonium use.
4. Induction: **ketamine 1–2 mg/kg IV** (haemodynamically stable choice; bronchodilates) or **fentanyl 1–2 mcg/kg IV** + **propofol 1–2 mg/kg IV** in the stable, euvolaemic child — reduce doses in shock.
5. Paralyse: **rocuronium 1.2 mg/kg IV** (preferred) or **suxamethonium 1 mg/kg IV in children, 2 mg/kg in infants (max 150 mg)** if no contraindication (hyperkalaemia, burns > 24 h, neuromuscular disease).
6. Intubate at 45–60 s with video laryngoscopy available; confirm with sustained waveform capnography, bilateral air entry and SpO₂; secure the tube and note depth.
7. Post-intubation: sedation/analgesia infusion, CXR, blood gas at 15–30 min, set lung-protective settings, NG tube, eye and pressure care.
8. Cannot intubate, cannot oxygenate: supraglottic airway, call ENT/anaesthesia, prepare needle cricothyrotomy in the older child as a last resort — oxygenation, not intubation, is the goal.`,
    escalation: `• Two failed attempts → change something (operator, blade, position, tube size) and use a supraglottic airway to oxygenate between attempts; call the most experienced airway operator and ENT.
• Desaturation or bradycardia during attempts → stop, bag-mask ventilate, recover physiology before any further attempt.
• Post-intubation collapse → DOPES: Displaced tube, Obstruction, Pneumothorax, Equipment, Stacked breaths / sedation bolus effect.
• Anticipated impossible airway (known anomaly, obstruction) → do not attempt RSI on PICU: theatre with anaesthesia + ENT, or awake transfer to a specialist centre if stable.`,
    pitfalls: `• Hypotension after induction in the under-resuscitated child — fluids and pressors ready BEFORE drugs.
• Repeated identical attempts without changing anything while saturations fall.
• No capnography or disbelieving it: "no trace = wrong place" until proven otherwise.
• Rocuronium without a reversal / ongoing sedation plan; paralysed but awake is a real harm — sedate first, always.
• Ventilating a severe metabolic acidosis at "normal" rates after intubation — match their pre-intubation minute ventilation.`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..`
  },
  "pertussis": {
    presentation: `Bordetella pertussis infection in young infants — most dangerous < 3 months, especially if unimmunised or born to unimmunised mothers.
• Presentation: coryza, then paroxysmal coughing fits, apnoea, cyanosis and post-tussive vomiting; infants may have apnoea WITHOUT cough or whoop.
• Hallmark laboratory clue: marked lymphocytosis — WBC can exceed **50 × 10⁹/L**; hyperleukocytosis drives pulmonary hypertension and is the main mortality predictor.
• Severity markers: apnoea needing stimulation/ventilation, pneumonia, seizures, pulmonary hypertension, WBC rising rapidly or > 50 × 10⁹/L with cardiorespiratory compromise.
• Suspect it in any apnoeic young infant in season, even afebrile — and notify public health.`,
    differentials: `• Bronchiolitis / viral LRTI (wheeze and crackles dominate, lymphocytosis absent)
• Bacterial pneumonia / sepsis in the young infant
• Gastro-oesophageal reflux with apnoea / apparent life-threatening event (BRUE)
• Congenital heart disease with pulmonary hypertension
• Metabolic disease presenting with apnoea and encephalopathy
• Other Bordetella / adenovirus / Mycoplasma infection — PCR panel helps separate`,
    investigations: `• Nasopharyngeal PCR for B. pertussis is the test of choice (pernasal swab / NPA); culture is slow and insensitive.
• FBC with differential: lymphocytosis and total WBC trend every 12–24 h in severe disease — the trajectory guides leukoreduction decisions.
• Blood gas, glucose (hypoglycaemia in sick infants), U&E, CRP; blood culture to exclude co-infection.
• CXR: perihilar infiltrates, atelectasis, pneumonia; look for air leak.
• Echo in any ventilated or hypoxaemic infant: pulmonary hypertension and right heart strain change management and ECMO candidacy.
• Continuous apnoea / SpO₂ monitoring for ALL admitted young infants, even if currently well between episodes.`,
    treatment: `1. Admit, isolate (droplet precautions), continuous apnoea and saturation monitoring; minimal handling — handling provokes paroxysms and apnoea.
2. Macrolide early: **azithromycin 10 mg/kg PO/IV on day 1 (max 500 mg), then 5 mg/kg daily on days 2–5 (max 250 mg)** — preferred in neonates (erythromycin carries pyloric stenosis risk). Antibiotics limit transmission; they do not shorten established paroxysmal illness.
3. Supportive respiratory care: O₂, HFNC or CPAP for apnoea/hypoxaemia; suction only when needed, gently.
4. Intubate and ventilate for recurrent apnoea, exhaustion or refractory hypoxaemia; expect labile pulmonary hypertension — avoid hypoxia, acidosis and agitation, consider inhaled nitric oxide for documented pulmonary hypertension.
5. Hyperleukocytosis with cardiorespiratory compromise (typically **WBC > 50 × 10⁹/L and rising, or > 70–100 × 10⁹/L**): urgent haematology/PICU discussion for exchange transfusion or leukapheresis — do not wait for collapse. (Thresholds are consensus-based, not trial-derived.)
6. Treat co-infection and complications: antibiotics for secondary pneumonia, anticonvulsants for seizures, careful fluids and nutrition (small NG feeds; paroxysms cause vomiting and aspiration).
7. Offer macrolide post-exposure prophylaxis to close contacts per public health advice, and check household immunisation status.`,
    escalation: `• Apnoea, rising WBC, pneumonia or any oxygen requirement in an infant < 3 months → PICU/HDU.
• WBC > 50 × 10⁹/L, pulmonary hypertension on echo, or ventilatory failure → consultant PICU + haematology discussion about exchange transfusion / leukoreduction the same day.
• ECMO: outcomes in pertussis with hyperleukocytosis and pulmonary hypertension are poor, especially if leukoreduction has not been performed — refer EARLY, before irreversible pulmonary hypertension, and discuss candidacy honestly with the ECMO centre.
• Deterioration is often sudden (apnoea, pulmonary hypertensive crisis) — no unmonitored transfers within the hospital.`,
    pitfalls: `• Discharging or ward-managing an apnoeic infant without continuous monitoring because they look well between episodes.
• Expecting antibiotics to stop the cough — paroxysms continue for weeks; counsel parents and treat for transmission control.
• Missing the rising WBC trend: a single value underestimates risk — plot it, and act on trajectory plus physiology, not one number.
• Erythromycin in the first month of life → infantile hypertrophic pyloric stenosis; use azithromycin.
• Late ECMO referral after established severe pulmonary hypertension, when benefit is least likely.`,
    sources: `Centers for Disease Control and Prevention. Pertussis (Whooping Cough): Clinical Guidance — Treatment and Prophylaxis. CDC.
UK Health Security Agency. Immunisation against infectious disease (Green Book), Chapter 24: Pertussis.`
  }
});
