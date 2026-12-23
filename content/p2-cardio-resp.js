/* PICU Pathways — Phase 2 content: Cardiology & Respiratory 2 */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "kawasaki": {
    presentation: `Acute self-limited vasculitis of medium arteries, mainly under 5 years — the coronary arteries are the target that matters.
Classic criteria: fever for **≥ 5 days** plus at least 4 of 5 — bilateral non-exudative conjunctivitis, mucosal changes (strawberry tongue, cracked lips), polymorphous rash, extremity changes (oedema, later periungual desquamation), cervical lymphadenopathy **≥ 1.5 cm** (usually unilateral).
Incomplete Kawasaki disease is common in infants: prolonged fever with fewer features but supportive labs or echo changes — treat on suspicion, do not wait for all criteria.
Kawasaki shock syndrome: hypotension and poor perfusion at presentation, often with myocardial dysfunction and IVIG resistance.
ABCDE and cardiology involvement early; coronary aneurysms develop in about **25%** untreated, under **5%** with timely IVIG.`,
    differentials: `• Scarlet fever and toxic shock syndrome — rash, mucosal changes and shock overlap closely
• MIS-C / PIMS-TS — older child, prominent GI symptoms, shock and myocardial dysfunction, recent SARS-CoV-2
• Measles, adenovirus and EBV — prolonged fever, conjunctivitis and rash
• Systemic juvenile idiopathic arthritis — quotidian fever, rash, serositis
• Stevens-Johnson syndrome — mucosal ulceration and skin detachment dominate
• Bacterial lymphadenitis or sepsis in the shocked or very young infant`,
    investigations: `Labs support rather than confirm: CRP and ESR markedly raised, anaemia, hypoalbuminaemia **albumin ≤ 3.0 g/dL**, raised ALT, sterile pyuria, thrombocytosis (usually after day 7).
AHA supplemental lab criteria for incomplete disease: anaemia for age, platelets **≥ 450 × 10⁹/L** after day 7, albumin ≤ 3.0 g/dL, raised ALT, WBC **≥ 15 × 10⁹/L**, urine WBC **≥ 10/hpf**.
Bloods: FBC, U&E, LFT, CRP, ESR, ferritin, troponin and BNP if shock or myocardial dysfunction; blood culture before IVIG.
**Echocardiography at diagnosis** — coronary dimensions as Z-scores (adjusted for body surface area), ventricular function, effusion, valvular regurgitation.
Coronary Z-score bands: **< 2** normal, **2 to < 2.5** dilatation only, **2.5 to < 5** small aneurysm, **5 to < 10** medium aneurysm, **≥ 10** (or absolute diameter **≥ 8 mm**) large / giant aneurysm.
Repeat echo at **1–2 weeks** and **4–6 weeks** if normal; more often and cardiology-led if coronaries are abnormal.`,
    treatment: `1. Admit, monitor, ABCDE; treat shock as septic / cardiogenic shock in parallel while the diagnosis is confirmed (see Shock pathways).
2. **Immunoglobulin (IVIG) 2 g/kg** as a single infusion over **10–12 hours**, ideally within **10 days** of fever onset — give later if there is ongoing inflammation or evolving aneurysms. High-risk children — age ≤ 6 months, or a coronary artery z-score ≥ 2.5 at presentation — should receive dual therapy (IVIG plus intensified adjunctive anti-inflammatory treatment, e.g. corticosteroids or infliximab) per cardiology (AHA 2024 update).
3. **Aspirin 80–100 mg/kg/day** orally in 4 divided doses (moderate- to high-dose regimen) until afebrile for **48–72 hours**.
4. Then **aspirin 3–5 mg/kg/day** orally once daily (antiplatelet dose) for **6–8 weeks** if coronaries remain normal; continue indefinitely if coronary abnormalities persist, per cardiology.
5. Avoid NSAIDs for fever once on high-dose aspirin where possible, and avoid live vaccines for **11 months** after IVIG.
6. IVIG resistance (fever persisting or recurring **≥ 36 hours** after the infusion ends): discuss second-line therapy with cardiology / rheumatology — options in Escalation. Echocardiography: at diagnosis, repeated at 2–3 days even if the first study is normal, and again at about 1 week (AHA 2024).
7. Large or giant aneurysms: add anticoagulation (heparin / warfarin or LMWH) plus antiplatelet therapy, directed by cardiology — do not start this without their plan.`,
    escalation: `All suspected cases → paediatrics with urgent cardiology review; shock, myocardial dysfunction or aneurysms → PICU / cardiac centre.
Refractory disease (persistent fever after IVIG): **second dose IVIG 2 g/kg**, or **infliximab 5 mg/kg IV** as a single dose, or corticosteroids — choice and sequencing are specialist-led.
High-risk or shocked children: **methylprednisolone pulse 30 mg/kg IV** (max **1 g**) once daily for 1–3 days, or a longer prednisolone course per the RAISE-style regimen, per specialist advice.
Giant aneurysms, thrombosis or ischaemia → tertiary cardiology, anticoagulation plan and long-term imaging surveillance.
Consider macrophage activation syndrome if ferritin climbs with falling counts and persistent fever — urgent rheumatology input.`,
    pitfalls: `• Waiting for 5 full days of fever plus all criteria in an infant — incomplete disease causes aneurysms too
• Attributing the illness to scarlet fever or MIS-C and never imaging the coronaries
• Giving IVIG but no echo, or an echo with no Z-scores recorded
• Stopping aspirin early, or continuing high-dose aspirin beyond the afebrile switch point
• Missing Kawasaki shock syndrome — it is IVIG-resistant more often and needs PICU, not just ward fluids`,
    sources: `Jone PN, Tremoulet A, Choueiter N, et al. Update on Diagnosis and Management of Kawasaki Disease: A Scientific Statement From the American Heart Association. Circulation. 2024;150(23):e481-e500. DOI: 10.1161/CIR.0000000000001295. PMID: 39534969. (Updating McCrindle BW et al. Circulation. 2017.)`
  },
  "cardiac-tamponade": {
    presentation: `Pericardial fluid under pressure compressing the heart: filling fails, output falls, and deterioration can be abrupt.
Causes in PICU: post-cardiac surgery (including late, after drain removal), trauma, malignancy, uraemia, infection, post-pericardiocentesis or line perforation.
Beck triad (hypotension, raised JVP, muffled heart sounds) is often incomplete or absent in children — do not rely on it.
More useful signs: tachycardia, narrow pulse pressure, pulsus paradoxus **> 10 mmHg**, raised CVP, hepatomegaly, poor perfusion and rising lactate.
In the ventilated child tamponade may present simply as escalating hypotension and falling saturations — think of it early.`,
    differentials: `• Tension pneumothorax — absent breath sounds and hyperresonance on one side, tracheal deviation
• Haemorrhage / hypovolaemia — flat neck veins and low filling pressures, unlike tamponade
• Cardiogenic shock / severe ventricular dysfunction — echo separates pump failure from compression
• Pulmonary embolism with acute RV failure — RV strain pattern without a compressive effusion
• Constrictive pericarditis — chronic course, similar filling physiology, different treatment
• Post-operative low cardiac output from a residual lesion — always exclude tamponade first with echo`,
    investigations: `**Bedside echocardiography is the key test** — effusion size plus tamponade physiology: right atrial systolic collapse, right ventricular diastolic collapse, plethoric IVC with reduced collapse, and exaggerated respiratory variation in mitral / tricuspid inflow.
ECG: low voltage, electrical alternans; tachycardia is near-universal.
CXR: enlarged globular cardiac silhouette if the effusion is large and chronic; may be normal in acute post-operative tamponade.
Continuous arterial and CVP monitoring: equalisation of filling pressures and a falling pulse pressure trend.
Labs: gas and lactate, FBC, coagulation, cross-match — send pericardial fluid for culture, cytology and chemistry once drained.
Do not delay drainage in an unstable child to obtain formal imaging — a focused bedside echo is enough.`,
    treatment: `1. Call for help — PICU consultant, cardiology and cardiac surgery; bring the pericardiocentesis / resternotomy trolley to the bedside.
2. High-flow oxygen and continuous monitoring; keep the child spontaneously breathing if possible while drainage is prepared (see Pitfalls).
3. Volume as a bridge only: **10 mL/kg** balanced crystalloid or blood aliquots to support filling while drainage is arranged — fluid does not treat tamponade.
4. **Urgent pericardiocentesis** under echo (or ultrasound) guidance, subxiphoid or apical approach, with sedation and local anaesthesia if time and stability allow; leave a pigtail drain in situ.
5. Post-cardiac-surgery tamponade with arrest or peri-arrest: **emergency resternotomy** at the bedside per unit protocol — do not persist with needle aspiration of clotted blood.
6. Avoid diuretics, vasodilators and high mean airway pressures, all of which reduce the filling tamponade depends on.
7. After drainage: repeat echo, monitor drain output, treat the underlying cause (infection, malignancy, uraemia) and watch for re-accumulation.`,
    escalation: `Any tamponade physiology with instability → immediate drainage, in PICU, theatre or at the bedside — location follows speed, not convention.
Clotted haemopericardium, loculated post-operative collections or failed needle drainage → surgical pericardial window / resternotomy.
Recurrent effusion → cardiology-led plan: prolonged drainage, pericardial window, and cause-directed therapy.
Refractory shock before drainage can be achieved → discuss ECMO as a bridge only alongside an immediate drainage plan.`,
    pitfalls: `• Waiting for the full Beck triad — most children never show all three
• Intubating and starting positive-pressure ventilation before drainage: raised intrathoracic pressure can abolish filling and precipitate arrest — if intubation is unavoidable, drain first or simultaneously, keep pressures low and have the needle ready
• Repeated fluid boluses instead of draining — a temporary bridge, not treatment
• Missing late tamponade after chest drains are removed post-operatively
• Assuming a small effusion cannot tamponade — acute, rapidly accumulating fluid tamponades at small volumes`,
    sources: `Schulz-Menger J et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041. DOI: 10.1093/eurheartj/ehaf192. (Successor to the 2015 ESC pericardial diseases guideline; adult guideline — tamponade management unchanged.)
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..`
  },
  "pulmonary-embolism": {
    presentation: `Venous thromboembolism obstructing the pulmonary circulation — uncommon in children but under-recognised, and usually provoked.
PICU risk factors: central venous catheter (the commonest association), nephrotic syndrome, malignancy, oestrogen-containing contraception, thrombophilia, immobility, recent surgery, severe infection and dehydration.
Signs: acute dyspnoea, pleuritic chest pain, tachycardia, hypoxaemia out of proportion to the chest examination, haemoptysis (older children).
Massive PE: hypotension, obstructive shock, syncope or arrest with RV failure.
Submassive PE: normotensive but with RV strain on echo or raised troponin / BNP.
Maintain a high index of suspicion — a deteriorating child with a CVC and unexplained hypoxaemia has PE on the list.`,
    differentials: `• Pneumonia or pneumothorax — fever, focal signs, or absent breath sounds point away
• Sepsis with ARDS — bilateral infiltrates and a septic source
• Cardiogenic shock / myocarditis — echo shows LV rather than isolated RV failure
• Pulmonary hypertensive crisis in known pulmonary hypertension
• Fat embolism after long-bone fracture; air embolism from a central line
• Severe asthma or anaphylaxis causing acute hypoxaemia and chest pain`,
    investigations: `ABCDE and continuous monitoring first; gas with lactate, ECG (sinus tachycardia commonest; RV strain patterns in older children).
**CT pulmonary angiography** is the diagnostic test of choice in the stable child — arrange urgently and do not let it delay anticoagulation if suspicion is high.
**Echocardiography** in the unstable child: RV dilatation and dysfunction, septal flattening, clot in transit occasionally seen; a normal echo does not exclude PE.
Labs: FBC, coagulation, renal function (before anticoagulation), troponin and BNP for RV strain, baseline anti-Xa pathway per local protocol.
D-dimer has limited value in hospitalised PICU children (frequently raised for other reasons) — do not use a raised value alone to diagnose, or a normal value to exclude, in a high-risk child.
Image the legs / line site with Doppler ultrasound for the source thrombus, and review CVC position and necessity.`,
    treatment: `1. Oxygen to target saturations, monitoring, senior help; treat obstructive shock physiology — cautious small fluid aliquots only, as excess volume worsens RV dilatation.
2. Start anticoagulation as soon as PE is strongly suspected, unless there is a major bleeding contraindication — do not wait for imaging in the unstable child.
3. **Enoxaparin (LMWH) 1 mg/kg subcutaneously every 12 hours** for children **≥ 2 months**; infants **< 2 months: 1.5 mg/kg every 12 hours** — monitor anti-Xa levels (target about **0.5–1.0 units/mL** at 4 hours) per haematology.
4. Unstable, rapidly changing, or likely to need procedures / thrombolysis: use **unfractionated heparin** instead — loading dose **75 units/kg IV** (max **5000 units**), then infusion **28 units/kg/hour** in infants and **20 units/kg/hour** in children over 1 year, titrated to aPTT / anti-Xa per local protocol.
5. Massive PE with hypotension or arrest: systemic thrombolysis with alteplase per haematology and the local massive-PE protocol, given in PICU with bleeding precautions — dosing regimens vary, so prescribe only against the local protocol (see Pitfalls).
6. Remove or replace an infected or malpositioned culprit CVC once anticoagulated, with haematology and interventional advice; do not pull a line the child still depends on without a plan.
7. Continue anticoagulation for at least **3 months** for a provoked PE, with haematology follow-up and thrombophilia work-up as advised.`,
    escalation: `Massive PE or shock → PICU consultant, haematology, cardiology, interventional radiology and cardiothoracic surgery as a combined PE response.
Failure of, or contraindication to, systemic thrombolysis → catheter-directed therapy or surgical embolectomy at a specialist centre.
Arrest or refractory obstructive shock from proven / strongly suspected PE → thrombolysis during CPR and early ECPR / VA-ECMO discussion.
Any major bleeding on anticoagulation or thrombolysis → stop the infusion, urgent haematology advice, protamine for heparin effect where appropriate.`,
    pitfalls: `• Delaying anticoagulation for hours while awaiting CTPA in a high-suspicion child
• Large fluid boluses in RV failure — the dilated RV gets worse, not better
• Using adult D-dimer thresholds to rule out PE in a hospitalised child with a CVC
• Forgetting the contraceptive pill, nephrotic syndrome or a family thrombophilia history in the adolescent history
• Thrombolysing without haematology involvement and a bleeding plan, or using a remembered adult dose in a child`,
    sources: `Monagle P, Cuello CA, Augustine C, et al. American Society of Hematology 2018 Guidelines for management of venous thromboembolism: treatment of pediatric venous thromboembolism. Blood Adv. 2018;2(22):3292-3316. DOI: 10.1182/bloodadvances.2018024786. PMID: 30482766.
Monagle P, Chan AKC, Goldenberg NA, et al. Antithrombotic therapy in neonates and children: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines. Chest. 2012.`
  },
  "hypertensive-emergency": {
    presentation: `Severe hypertension with acute end-organ damage — this, not the number alone, defines the emergency.
End-organ signs: encephalopathy (headache, visual disturbance, seizures, reduced consciousness, PRES on imaging), acute kidney injury, pulmonary oedema / heart failure, retinopathy.
Hypertensive urgency: severe hypertension without end-organ damage — treat orally and more slowly.
Causes in children: renal parenchymal disease (commonest), coarctation, renal artery stenosis, endocrine (phaeochromocytoma, Cushing), raised intracranial pressure, drugs and fluid overload.
Confirm the reading: correct cuff size (bladder width about 40% of arm circumference), repeat manually, check four-limb BP if coarctation is possible.
Stage the child against age-, sex- and height-based centiles — adult thresholds do not apply.`,
    differentials: `• Pain, agitation or a wrongly sized (too small) cuff causing a falsely high reading
• Raised intracranial pressure — hypertension with bradycardia is a herniation sign, not a primary BP problem
• Hypertensive urgency — severe BP without end-organ damage; different speed and route
• Fluid overload in renal failure / dialysis patients — volume, not vasoconstriction, is the driver
• Phaeochromocytoma — paroxysms, sweating, palpitations; alpha-blockade before beta-blockade
• Drug causes: corticosteroids, calcineurin inhibitors, stimulants, sympathomimetics, abrupt clonidine withdrawal`,
    investigations: `Continuous ECG and frequent or arterial-line BP; neuro observations and fundoscopy where feasible.
Labs: U&E and creatinine, urinalysis and urine protein, FBC, gas, calcium, glucose; renin / aldosterone and endocrine tests as directed.
ECG and echo: left ventricular hypertrophy, function, and coarctation anatomy.
Renal ultrasound with Dopplers — kidney size, scarring and renal artery flow.
CT / MRI head if encephalopathy, seizures or focal signs (look for PRES); do not delay BP treatment for imaging in the deteriorating child.
Medication and fluid-balance review, and a dialysis / nephrology history where relevant.`,
    treatment: `1. Admit to PICU / HDU, arterial line, continuous monitoring; treat seizures and protect the airway if consciousness is reduced.
2. Reduce BP in a controlled way: **no more than 25% of the planned reduction in the first 8 hours**, aiming for gradual normalisation over **24–48 hours** — precipitous falls cause cerebral, coronary and renal ischaemia.
3. First-line IV infusion, choose one and titrate: **nicardipine 0.5–5 mcg/kg/min** IV infusion, starting at the low end.
4. Alternatives: **labetalol 0.2–1 mg/kg IV** bolus (max **40 mg** per dose) or infusion **0.25–3 mg/kg/hour** (avoid in asthma and decompensated heart failure), or **esmolol** infusion **50–300 mcg/kg/min** after an optional loading dose per local protocol (useful with aortic / coarctation pathology, specialist-led).
5. Intermittent option where infusions are unavailable: **hydralazine 0.1–0.2 mg/kg IV** (max **20 mg** per dose) every 4–6 hours — expect a less predictable response.
6. Pulmonary oedema / fluid overload: **furosemide 0.5–1 mg/kg IV** (max **40 mg**) and urgent nephrology review for dialysis or ultrafiltration.
7. Hypertensive urgency (no end-organ damage): oral therapy per nephrology, e.g. isradipine, amlodipine, clonidine or labetalol per local formulary, with slower reduction over days and close follow-up.`,
    escalation: `All hypertensive emergencies → PICU with nephrology involvement from the outset; cardiology if heart failure or coarctation, neurology / neurosurgery if encephalopathy or raised ICP.
Encephalopathy, seizures or PRES → neuroimaging, EEG if seizures are suspected, and seizure management per status protocol.
Acute kidney injury with refractory overload or acidosis → renal replacement therapy discussion early.
Suspected phaeochromocytoma → endocrine and anaesthetic involvement; alpha-blockade must precede any beta-blockade.
Failure of two IV agents to control BP → re-image for a secondary cause (renal artery stenosis, coarctation) and escalate to a tertiary centre.`,
    pitfalls: `• Dropping the BP fast to a normal number — chronic hypertension shifts autoregulation; rapid falls cause watershed stroke and blindness
• Using an adult BP threshold, or a too-small cuff, and treating a number the child does not have
• Sublingual / immediate-release nifedipine — unpredictable, precipitous falls; not recommended in children
• Labetalol in asthma or acute heart failure, or beta-blockade before alpha-blockade in phaeochromocytoma
• Missing raised intracranial pressure — lowering systemic BP there can worsen cerebral perfusion`,
    sources: `Flynn JT, Kaelber DC, Baker-Smith CM, et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents. Pediatrics. 2017.
Lurbe E, Agabiti-Rosei E, Cruickshank JK, et al. 2016 European Society of Hypertension guidelines for the management of high blood pressure in children and adolescents. J Hypertens. 2016.`
  },
  "tension-pneumothorax": {
    presentation: `Air under pressure in the pleural space collapsing the lung and obstructing venous return — a clinical diagnosis; do not wait for imaging.
Signs: severe respiratory distress, absent breath sounds and hyperresonance on the affected side, tracheal deviation away, distended neck veins, hypotension and tachycardia.
In the ventilated child: sudden desaturation, rising airway pressures, falling tidal volumes and hypotension — run DOPE and put tension pneumothorax at the top.
Chest drain emergencies in the child who already has a drain: blocked or kinked drain, displaced drain, massive air leak, or a drain that has stopped swinging / bubbling in a deteriorating child.
Act first, image after: decompression is the treatment and the test.`,
    differentials: `• Simple pneumothorax without tension physiology — stable, imaging can precede drainage
• Displaced or blocked tracheal tube, or a large mucus plug — DOPE check separates airway from pleura
• Cardiac tamponade — also obstructive shock; muffled sounds and equal breath sounds point to tamponade
• Massive pleural effusion / haemothorax — dull, not hyperresonant, to percussion
• Diaphragmatic hernia or a hugely distended stomach splinting the chest
• Mainstem intubation causing single-lung ventilation and contralateral collapse`,
    investigations: `In tension physiology: **none before decompression** — a CXR after stabilisation confirms drain position and lung re-expansion.
Point-of-care lung ultrasound (absent lung sliding, lung point) only if it is immediately available and does not delay decompression.
After drainage: CXR, gas, continuous SpO₂ and drain observations — swinging, bubbling, output volume and character.
For an existing drain problem: inspect the whole system end to end — patient end (site, position, patency), tubing (kinks, clots, dependent loops), and the underwater seal / suction unit.
CT chest if a massive air leak persists, the lung will not re-expand, or bronchopleural fistula / airway injury is suspected.`,
    treatment: `1. Call for help, high-flow oxygen, stop and hand-ventilate if ventilated — disconnecting from the ventilator briefly can confirm ventilator vs patient cause.
2. **Immediate decompression**: needle thoracocentesis in the **4th–5th intercostal space, anterior axillary line** (preferred in children) or 2nd intercostal space mid-clavicular line, with a large-bore cannula — expect a hiss of air and rapid improvement.
3. In trained hands (trauma / pre-hospital / senior PICU), finger thoracostomy is an effective alternative and proceeds directly to drain insertion.
4. Follow immediately with a formal intercostal drain — decompression with a cannula is only a bridge.
5. Drain size guide: approximately **4 × the tracheal tube internal diameter (mm)** in French gauge — e.g. a 4.0 mm tube → about a **16 Fr** drain; choose the largest practical size for haemothorax or a large leak.
6. Connect to an underwater seal, confirm swinging and bubbling, secure and dress the drain, give analgesia, and obtain a CXR.
7. Blocked / kinked existing drain in a deteriorating child: unkink and reposition, check connections and suction, milk or flush only per local policy — if the child has tension signs and the drain is not working, decompress as a new emergency and replace the drain.
8. Massive air leak (continuous bubbling, failure to re-expand): check for a displaced drain side-hole outside the chest, increase suction per surgical advice, minimise mean airway pressures, and involve thoracic surgery — consider bronchopleural fistula management at a specialist centre.`,
    escalation: `Any tension event → PICU consultant and, for trauma or surgical causes, the trauma / thoracic surgical team immediately.
Failure to re-expand, massive air leak beyond **48 hours**, or recurrent pneumothorax → thoracic surgery and consideration of pleurodesis, VATS or fistula repair.
Ventilated child with bilateral pneumothoraces or refractory hypoxaemia → discuss high-frequency or independent lung strategies and ECMO only at a specialist centre, after drains are proven patent.
A deteriorating child with a drain in situ is re-assessed as a fresh emergency every time — senior review at the bedside, not by phone.`,
    pitfalls: `• Sending a child with tension physiology to CT or waiting for a CXR before decompressing
• Needle decompression and then no drain — the cannula kinks or blocks and tension recurs
• Assuming an in-situ drain excludes tension pneumothorax — blocked and displaced drains are a classic PICU trap
• Clamping a bubbling drain — never clamp a drain with an air leak; it recreates tension
• Inserting the drain too low or medially — use the triangle of safety and image guidance for non-emergency drains`,
    sources: `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support: Student Course Manual. 11th edition. American College of Surgeons; 2025.
Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023.`
  },
  "bacterial-tracheitis": {
    presentation: `Bacterial superinfection of a virus-damaged trachea — classically follows croup and turns a barky child toxic.
Picture: high fever, toxic appearance, brassy / barking cough, stridor and respiratory distress that responds **poorly to nebulised epinephrine and steroids**.
Thick purulent tracheal secretions and pseudomembranes can obstruct the airway suddenly — deterioration may be abrupt and complete.
Commonest organism: **Staphylococcus aureus** (including MRSA); also Streptococcus, Haemophilus and Moraxella.
Age typically 3–8 years, often after a few days of a croup-like prodrome.
This is an airway emergency first and an infection second — plan for a controlled airway in theatre.`,
    differentials: `• Viral laryngotracheitis (croup) — well child, steeple sign, responds to dexamethasone and epinephrine
• Epiglottitis — drooling, tripod position, thumbprint epiglottis; usually less cough, more drooling
• Inhaled foreign body — afebrile, monophonic wheeze or air trapping, no toxic prodrome
• Retropharyngeal or peritonsillar abscess — neck stiffness, drooling, muffled voice
• Anaphylaxis — exposure, urticaria, angioedema and bronchospasm
• Laryngeal diphtheria in the unimmunised — adherent grey membrane, low-grade fever`,
    investigations: `Do not instrument or distress the airway in an uncontrolled setting — investigations follow airway control.
Definitive: direct laryngoscopy / rigid bronchoscopy in theatre — erythematous, oedematous trachea with thick purulent secretions and pseudomembrane; send tracheal aspirate for Gram stain, culture and viral studies.
Bloods after the airway is secured: FBC, CRP, gas, lactate, blood culture; consider toxic shock features and toxin-mediated disease.
Neck / chest imaging only if the airway is safe and it will change management — subglottic narrowing and ragged tracheal margins are described but imaging must never delay theatre.
Once intubated: expect heavy secretion burden — chart suction frequency, secretion character and tube patency.`,
    treatment: `1. Keep the child calm and upright with a parent; give oxygen as tolerated; call anaesthetics, ENT and PICU consultant immediately.
2. Secure the airway in **theatre** with ENT present: inhalational induction, rigid bronchoscopy to inspect, debride and suction, then intubation — often with a tube **0.5–1 size smaller** than predicted because of subglottic oedema.
3. Have tracheostomy capability in the room — a difficult or obstructed airway here may not be solvable from above.
4. Start IV antibiotics immediately after cultures: **vancomycin 15 mg/kg IV** per dose (max **1 g** per dose) every 6 hours for MRSA cover, plus a third-generation cephalosporin such as **ceftriaxone 50 mg/kg IV** once daily (max **2 g**) — refine with microbiology and local policy.
5. Nebulised epinephrine and corticosteroids may be tried while theatre is prepared, but a poor response is expected — do not let repeated nebulisers delay the airway.
6. In PICU: humidified ventilation, frequent suctioning and tube-patency vigilance; a blocked tube from pseudomembrane is the main ongoing risk.
7. Repeat bronchoscopy may be needed for persistent obstruction or failure to wean; extubate only when secretions thin, an air leak returns and the airway has been re-inspected if in doubt.`,
    escalation: `Every suspected case → theatre with anaesthetics and ENT, and a PICU bed booked before induction.
Failed intubation or complete obstruction → emergency tracheostomy by ENT in theatre.
Toxic shock features, necrotising infection or septic shock → broaden cover with microbiology, add toxin-suppressing therapy per local advice, and manage shock per the septic shock pathway.
Prolonged ventilation, subglottic stenosis or repeated obstruction → tertiary ENT / PICU centre and planned airway reconstruction follow-up.`,
    pitfalls: `• Treating it as stubborn croup on the ward with repeated epinephrine while the trachea fills with pus
• Direct pharyngeal inspection or IV attempts that distress the child and precipitate complete obstruction outside theatre
• Choosing the predicted tube size and forcing it through an oedematous subglottis
• Forgetting MRSA cover — S. aureus is the lead organism and beta-lactam-only regimens miss it
• Underestimating tube blockage after intubation: thick secretions obstruct small tubes fast`,
    sources: `Tebruegge M, Pantazidou A, Thorburn K, et al. Bacterial tracheitis: a multi-centre perspective. Scand J Infect Dis. 2009;41(8):548-557. DOI: 10.1080/00365540902913478. PMID: 19401934.
Tebruegge M, Pantazidou A, Yau C, Chisti MJ, Curtis N. Bacterial tracheitis - tremendously rare, but truly important: a systematic review. J Pediatr Infect Dis. 2009;4(3):199-209. DOI: 10.3233/JPI-2009-0179.`
  },
  "aspiration-pneumonitis": {
    presentation: `Two different diseases share a name — separating them decides whether antibiotics are needed.
Aspiration **pneumonitis**: chemical injury from sterile acidic gastric contents (Mendelson syndrome) — sudden hypoxaemia, tachypnoea, bronchospasm and diffuse infiltrates within hours of a witnessed aspiration, typically improving over **24–48 hours** with support alone.
Aspiration **pneumonia**: bacterial infection after aspirating colonised oropharyngeal or gastric contents — slower onset, fever, purulent secretions, focal consolidation, often in a child with neurological impairment or unsafe swallow.
Risk settings: reduced consciousness, seizures, anaesthesia, NG feeding, reflux, neuromuscular disease, tracheostomy.
Severity ranges from transient desaturation to ARDS — grade by oxygen and ventilation requirement, not by the size of the event.`,
    differentials: `• Hospital- or ventilator-acquired pneumonia without aspiration
• Pulmonary oedema — cardiac or fluid overload; echo and fluid balance separate them
• Atelectasis from a mucus plug after the event — sudden lobar collapse, responds to recruitment / bronchoscopy
• Inhaled foreign body — focal air trapping or collapse in the well child
• ARDS from another cause (sepsis, trauma, transfusion) with aspiration as a bystander
• Chemical injury from hydrocarbon or other ingested toxins — a different, specific syndrome`,
    investigations: `Continuous SpO₂ and respiratory monitoring; gas if hypoxaemic or ventilated.
CXR: pneumonitis gives bilateral, often dependent / perihilar infiltrates; pneumonia more often focal, classically in dependent segments (right lower lobe in the upright child, posterior upper / superior lower segments when recumbent).
Labs: FBC, CRP trend, gas and lactate; blood and tracheal cultures if bacterial infection is suspected or the child is ventilated.
Review the event: witnessed vomit / regurgitation, feed type and volume, consciousness level, and whether contents were particulate.
Swallow and neurology assessment after recovery — preventing recurrence (feeding plan, positioning, fundoplication discussions) is part of the work-up, not an afterthought.
Do not bronchoscope routinely; bronchoscopy is for particulate matter, lobar collapse that will not recruit, or diagnostic doubt.`,
    treatment: `1. Stop feeds / oral intake, position head-up **30–45 degrees** (or lateral if actively vomiting and consciousness is reduced), suction the oropharynx, and give oxygen to target saturations.
2. Supportive care is the treatment for chemical pneumonitis: oxygen, CPAP or intubation and lung-protective ventilation if hypoxaemia progresses; bronchodilators for bronchospasm.
3. **No prophylactic antibiotics** for a witnessed aspiration with early chemical pneumonitis — they select resistant organisms and do not change the course.
4. **No corticosteroids** — they do not improve outcome in aspiration pneumonitis and may increase infection risk.
5. Start antibiotics only when bacterial pneumonia is likely: new or progressive infiltrate with fever, raised inflammatory markers or purulent secretions, deterioration after **48 hours** of expected improvement, or aspiration of colonised contents in a high-risk child (bowel obstruction, acid-suppression therapy, known colonisation) — agent and dose per local antimicrobial policy, covering oral anaerobes and Gram-negatives as advised by microbiology.
6. Cautious fluids and early physiotherapy / mobilisation; avoid over-sedation so the child can protect their airway.
7. Restart feeding only after a swallow / feeding plan is agreed — NG position confirmed, head-up feeding, and dietitian and speech-and-language review for recurrent aspirators.`,
    escalation: `Progressive hypoxaemia or rising work of breathing → HDU / PICU, non-invasive support, then intubation with lung-protective settings per the ARDS pathway.
Failure to improve by **48–72 hours**, or new fever and focal consolidation → treat as bacterial pneumonia, re-image, and consider bronchoscopy and CT to look for abscess, empyema or a retained foreign body.
Recurrent aspiration → multidisciplinary referral: neurology, gastroenterology, respiratory, dietetics and speech-and-language therapy for a long-term feeding and airway-protection plan.
Aspiration during anaesthesia or a rapid-sequence event → inform the anaesthetic team and follow local incident and monitoring protocols.`,
    pitfalls: `• Reflex antibiotics for every witnessed aspiration — most early pneumonitis is chemical and sterile
• Giving steroids for pneumonitis — no benefit, real harm
• Missing the second phase: initial chemical improvement followed by bacterial superinfection at 48–72 hours
• Restarting feeds at the same rate, position and route that caused the event
• Attributing every post-aspiration infiltrate to infection and missing pulmonary oedema or simple atelectasis`,
    sources: `Marik PE. Aspiration pneumonitis and aspiration pneumonia. N Engl J Med. 2001.
Mandell LA, Wunderink RG, Anzueto A, et al. Infectious Diseases Society of America/American Thoracic Society consensus guidelines on the management of community-acquired pneumonia in adults. Clin Infect Dis. 2007.`
  }
});
