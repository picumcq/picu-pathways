/* PICU Pathways — Phase 2 content: Infectious, Trauma & GI/Hepatic */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "febrile-infant": {
    presentation: `Well or ill-appearing febrile infant 8–60 days, rectal temperature ≥ 38.0°C, often with no focus.
• Serious bacterial infection risk: UTI is most common; bacteraemia and bacterial meningitis are less common but highest stakes.
• Ill appearance, hypothermia, apnoea, poor feeding or lethargy raise risk at any age.
• Age band drives management: 8–21 days, 22–28 days and 29–60 days are stratified separately (AAP 2021).
• Start with ABCDE; do not delay antibiotics in an ill-appearing infant for lumbar puncture.`,
    differentials: `• Urinary tract infection — most common serious bacterial infection in this age group
• Bacteraemia / occult sepsis — Streptococcus pneumoniae, Group B Streptococcus, E. coli
• Bacterial meningitis
• HSV infection — vesicles, seizures, hepatitis, maternal history; consider especially under 3 weeks
• Viral infection — RSV, influenza, enterovirus, SARS-CoV-2
• Osteomyelitis / septic arthritis, pneumonia, bacterial enteritis
• Non-infective: overheating, metabolic disease, non-accidental injury`,
    investigations: `• Catheter / suprapubic urine: urinalysis and culture in all infants in this pathway.
• Blood culture before antibiotics, CBC, CRP and procalcitonin where available — AAP uses inflammatory markers to stratify 22–60 days.
• Lumbar puncture: mandatory consideration at 8–21 days; guided by markers and appearance at 22–60 days; defer if unstable.
• Blood gas, lactate, glucose, electrolytes, LFTs; consider HSV PCR and empiric cover if risk features.
• Chest imaging only if respiratory signs; stool studies if diarrhoea.
• Thresholds (AAP 2021): abnormal markers include temperature > 38.5°C, procalcitonin > 0.5 ng/mL, CRP > 20 mg/L, ANC > 4,000–5,200/mm³ depending on assay used locally.`,
    treatment: `1. ABCDE, continuous monitoring, IV access, blood culture and urine obtained before antibiotics if this does not delay them.
2. Ill-appearing or 8–21 days: full work-up including LP (if stable) and empiric IV antibiotics plus admission.
3. **Ceftriaxone 50 mg/kg IV (max 2 g)** or **cefotaxime 50 mg/kg IV q8h (max 2 g/dose)** for suspected bacterial infection beyond the first week.
4. Under 28 days or meningitis concern: add **ampicillin 50 mg/kg IV q6h (max 2 g/dose)** for Listeria / enterococcus cover per local neonatal dosing.
5. Add **acyclovir 20 mg/kg IV q8h (max dose per renal function)** if HSV is suspected — vesicles, seizures, hepatitis, or ill neonate without source.
6. Well-appearing 29–60 days with normal markers and negative urinalysis may be managed without LP/antibiotics under close follow-up per AAP shared decision-making; any abnormal marker changes the pathway.
7. Supportive care: correct hypoglycaemia, cautious fluids only if perfusion is poor, antipyretic for comfort — response to antipyretics does not exclude serious infection.`,
    escalation: `• PICU if ill-appearing, apnoea, shock, seizures, meningitis, or need for respiratory / haemodynamic support.
• Escalate immediately for positive CSF, HSV suspicion, or clinical deterioration despite antibiotics.
• Reassess at 24–36 h with culture results; narrow or stop therapy per microbiology and course.
• Ensure a clear safety-net and review plan for any infant managed as an outpatient.`,
    pitfalls: `• Relying on appearance alone in the 8–21 day group — full evaluation is recommended regardless.
• Giving antibiotics before cultures and urine are obtained when the infant is stable enough to collect them first.
• Missing HSV — no vesicles does not exclude disseminated or CNS disease.
• Missing UTI because a bag urine was used — bag specimens cannot rule in UTI; obtain catheter / suprapubic sample.
• Discharging a febrile infant without documented follow-up within 24 h.`,
    sources: `Pantell RH et al. Evaluation and Management of Well-Appearing Febrile Infants 8 to 60 Days Old. Pediatrics. 2021;148(2):e2021052228. DOI: 10.1542/peds.2021-052228. PMID: 34281996.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844..`
  },
  "toxic-shock": {
    presentation: `Acute fever, diffuse macular erythroderma (sunburn-like), hypotension and multisystem involvement — staphylococcal (menstrual / wound / post-surgical focus) or streptococcal (often with soft-tissue infection or necrotising fasciitis).
• Desquamation, especially palms and soles, follows 1–2 weeks later and is not needed for early diagnosis.
• Streptococcal TSS carries high mortality and often bacteraemia; staphylococcal TSS is usually toxin-mediated with negative blood cultures.
• Mucosal hyperaemia, vomiting / diarrhoea, confusion, renal and hepatic dysfunction, coagulopathy and thrombocytopenia are typical.
• Treat as septic shock from the first minute: ABCDE, early antibiotics, source control.`,
    differentials: `• Septic shock from another focus — meningococcaemia, pneumonia, intra-abdominal sepsis
• MIS-C — overlapping fever, rash, shock and GI features; recent SARS-CoV-2 link
• Kawasaki disease — younger child, coronary changes, less hypotension
• Scarlet fever / staphylococcal scalded skin syndrome
• Drug reaction with eosinophilia and systemic symptoms (DRESS), Stevens–Johnson syndrome
• Rocky Mountain spotted fever and other rickettsial disease where endemic`,
    investigations: `• Blood cultures, culture of wound / vaginal / surgical site and any retained foreign material; remove and culture tampons or packs.
• CBC, coagulation, U&E, LFTs, CK, calcium, lactate, blood gas, CRP; urinalysis for sterile pyuria.
• Group A streptococcal and staphylococcal identification; throat / wound swabs as indicated.
• Imaging of suspected deep focus — ultrasound / CT / MRI for abscess, pyomyositis or necrotising infection.
• Echocardiogram if shock persists — myocardial dysfunction is common.
• Apply CDC case criteria but do not wait for all criteria or desquamation to treat.`,
    treatment: `1. ABCDE, high-flow oxygen, large-bore access, treat as septic shock with balanced crystalloid boluses and early vasoactive support per sepsis pathway.
2. **Source control immediately**: remove tampon / foreign body, drain abscesses, urgent surgical exploration and debridement for suspected necrotising fasciitis.
3. Empiric cover: **vancomycin 15 mg/kg IV q6h (max 1 g/dose, level-guided)** plus **ceftriaxone 50 mg/kg IV (max 2 g)** or an anti-staphylococcal beta-lactam per local MRSA risk.
4. Add **clindamycin 13 mg/kg IV q8h (max 900 mg/dose)** from the start — it suppresses toxin production and is a core part of TSS therapy.
5. Confirmed Group A streptococcal TSS: **penicillin G per local dosing** plus clindamycin once susceptibilities allow de-escalation.
6. Consider **IVIG 2 g/kg IV as a single dose (max per local protocol)** in streptococcal TSS with refractory shock, and in staphylococcal TSS not responding to fluids, antibiotics and source control — evidence is limited, discuss with PICU / infectious diseases.
7. Support organ failures: correct coagulopathy and hypocalcaemia, renal support, stress-dose steroids only for refractory shock / adrenal insufficiency per sepsis guidance.`,
    escalation: `• PICU for all cases with hypotension or multisystem involvement.
• Urgent surgical / plastics involvement for any painful, rapidly progressive or necrotic soft-tissue focus.
• Escalate to ECMO centre discussion for refractory cardiogenic / distributive shock despite maximal support.
• Infectious diseases input early for antibiotic narrowing and IVIG decision.`,
    pitfalls: `• Waiting for desquamation or full CDC criteria before treating — both come late or not at all.
• Omitting clindamycin — beta-lactams alone do not switch off toxin production.
• Missing the retained foreign body or deep soft-tissue focus — source control is treatment, not an afterthought.
• Attributing shock to TSS alone and missing necrotising fasciitis, which needs theatre, not observation.
• Stopping the search for an alternative diagnosis when cultures identify another pathogen.`,
    sources: `Stevens DL et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by IDSA. Clin Infect Dis. 2014;59:e10-e52. DOI: 10.1093/cid/ciu444. PMID: 24973422.
Centers for Disease Control and Prevention. Toxic Shock Syndrome: case definition and clinical guidance. CDC.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844..`
  },
  "misc-pathway": {
    presentation: `Multisystem Inflammatory Syndrome in Children: fever, inflammation and ≥ 2 organ systems involved, typically 2–6 weeks after SARS-CoV-2 infection.
• GI symptoms (pain, vomiting, diarrhoea) and mucocutaneous features — rash, conjunctivitis, red lips / tongue — are prominent and can mimic appendicitis or Kawasaki disease.
• Cardiac involvement defines severity: myocarditis, ventricular dysfunction, coronary artery changes, arrhythmia and shock.
• CDC criteria: age < 21 years, fever, laboratory inflammation, multisystem involvement, severe illness requiring hospitalisation, and SARS-CoV-2 link, with no alternative diagnosis.
• ABCDE first — shock in MIS-C is often cardiogenic or mixed, so large unmonitored fluid boluses can worsen it.`,
    differentials: `• Kawasaki disease — typically younger, coronary changes, usually less shock and GI predominance
• Toxic shock syndrome — staphylococcal / streptococcal
• Septic shock and bacterial sepsis, including appendicitis / intra-abdominal infection
• Acute COVID-19 and other viral myocarditis
• Haemophagocytic lymphohistiocytosis / macrophage activation syndrome
• Systemic lupus, vasculitis and other rheumatic disease`,
    investigations: `• Inflammatory panel: CRP, ferritin, procalcitonin, D-dimer, fibrinogen, LDH, albumin, CBC with differential, ESR where available.
• Cardiac: troponin, BNP / NT-proBNP, ECG, and **echocardiogram at diagnosis** for function and coronary arteries (z-scores).
• SARS-CoV-2 PCR and serology, plus cultures and work-up to exclude sepsis / TSS before or alongside immunomodulation.
• U&E, LFTs, coagulation, triglycerides; consider lumbar puncture only if indicated and stable.
• Serial echo surveillance: repeat during admission if abnormal, and at follow-up intervals per cardiology (commonly 1–2 weeks and 4–6 weeks).
• Rising ferritin with falling platelets / fibrinogen raises concern for macrophage activation.`,
    treatment: `1. ABCDE, monitoring, cautious small fluid boluses with reassessment; start vasoactive support early for cardiogenic / mixed shock rather than repeated large boluses.
2. Give empiric antibiotics until bacterial sepsis / TSS is reasonably excluded.
3. First-line immunomodulation: **IVIG 2 g/kg IV as a single dose (max 100 g)** — give slowly with cardiac monitoring, and consider splitting or slowing further in ventricular dysfunction.
4. Add **methylprednisolone 1–2 mg/kg/day IV divided q12h (max 60 mg/day)** for moderate–severe disease; pulse dosing **10–30 mg/kg IV daily (max 1 g)** for life-threatening or refractory disease, per rheumatology / cardiology.
5. Antiplatelet: **aspirin 3–5 mg/kg PO daily (max 81 mg)** until platelets and coronaries normalise, typically at least 4 weeks, if no bleeding risk.
6. Anticoagulation: therapeutic **enoxaparin per weight-based local protocol** for coronary aneurysm (z-score ≥ 10), documented thrombosis, or moderate–severe ventricular dysfunction (EF < 35%); prophylactic dosing for lesser risk per cardiology.
7. Refractory disease: discuss anakinra or infliximab with rheumatology; taper steroids over 2–3 weeks or longer, not abruptly.`,
    escalation: `• PICU for shock, ventricular dysfunction, arrhythmia, or need for vasoactive / respiratory support.
• Cardiology involvement from diagnosis; transfer to a centre with paediatric cardiology / ECMO if function is severely impaired.
• Escalate immunomodulation with rheumatology if fever and inflammation persist 24–36 h after IVIG and steroids.
• Arrange structured cardiology follow-up and activity restriction if myocardial involvement.`,
    pitfalls: `• Giving repeated large fluid boluses for cardiogenic shock — reassess after each small bolus and start inotropes early.
• Anchoring on MIS-C and missing appendicitis, sepsis or TSS — investigate in parallel.
• Omitting the baseline echocardiogram — coronary and function findings change antiplatelet and anticoagulation decisions.
• Stopping aspirin / follow-up early because the child looks well — coronary changes can evolve after discharge.
• Rapid IVIG infusion in a child with poor ventricular function causing fluid overload.`,
    sources: `Henderson LA et al. American College of Rheumatology Clinical Guidance for Multisystem Inflammatory Syndrome in Children (MIS-C): Version 3. Arthritis Rheumatol. 2022;74:e1-e20. DOI: 10.1002/art.42062. PMID: 35118829.
Centers for Disease Control and Prevention. Multisystem Inflammatory Syndrome in Children (MIS-C): case definition (CSTE/CDC, 2023) and clinical guidance. CDC.`
  },
  "dengue-malaria": {
    presentation: `Febrile returned traveller or child from an endemic area — consider dengue and malaria in every such presentation.
• Severe dengue: plasma leakage around defervescence (days 3–7) with warning signs — severe abdominal pain, persistent vomiting, mucosal bleeding, lethargy, hepatomegaly, rising haematocrit with falling platelets — progressing to shock, effusions, severe bleeding or organ failure.
• Severe malaria (usually Plasmodium falciparum): cerebral malaria (impaired consciousness / seizures), severe anaemia, hypoglycaemia, acidosis, jaundice, renal failure, pulmonary oedema or shock.
• Both can present as undifferentiated sepsis; a negative first malaria film does not exclude malaria.
• ABCDE, check glucose early and often in malaria.`,
    differentials: `• Bacterial sepsis / meningitis — treat in parallel until excluded
• Typhoid / enteric fever, leptospirosis, rickettsial disease
• Viral haemorrhagic fevers — escalate to infection control if epidemiologically plausible
• Acute viral hepatitis, chikungunya, Zika
• Haemolytic uraemic syndrome, immune thrombocytopenia
• Diabetic ketoacidosis and other causes of acidosis / shock in a febrile child`,
    investigations: `• Malaria: urgent thick / thin blood films and rapid antigen test, repeated if suspicion persists; species and parasitaemia percentage guide severity and follow-up.
• Dengue: NS1 antigen early, dengue serology later; serial haematocrit and platelets track plasma leakage.
• CBC, U&E, LFTs, coagulation, blood gas and lactate, glucose (frequent), blood culture, urinalysis.
• Blood film for haemolysis markers, G6PD status before primaquine (radical cure is a specialist decision, not a PICU emergency).
• Ultrasound for pleural effusion / ascites and gallbladder wall thickening in dengue leakage.
• Head imaging only if focal signs or concern for another cause of coma — cerebral malaria is a clinical diagnosis after exclusion.`,
    treatment: `1. ABCDE, treat shock, check and correct glucose immediately; give empiric antibiotics if bacterial sepsis cannot be excluded.
2. Severe malaria: **artesunate 2.4 mg/kg IV at 0, 12 and 24 h, then daily (max dose per preparation)** — for children < 20 kg WHO recommends **3 mg/kg/dose**; do not delay for a confirmatory film if suspicion is high, and involve infectious diseases / tropical specialists.
3. Continue artesunate until the child can swallow, then complete a full oral artemisinin-combination course per specialist advice; monitor for post-artesunate delayed haemolysis.
4. Malaria supportive care: treat hypoglycaemia with **dextrose 10% 5 mL/kg IV**, correct severe anaemia by transfusion on clinical grounds, manage seizures, avoid overhydration — pulmonary oedema is a recognised complication.
5. Severe dengue shock: careful crystalloid titration — **balanced crystalloid 10–20 mL/kg IV over 1 h** for compensated shock, reassess and repeat or step up per WHO algorithm; use smaller, slower boluses in profound shock. Crystalloids are preferred over colloids at all severities (WHO 2025); a passive leg raise can help judge fluid responsiveness in shock.
6. Dengue: as haematocrit falls and perfusion improves in reabsorption, stop fluids — continued infusion causes overload; transfuse for clinically significant bleeding, not for a platelet number alone, and avoid prophylactic platelet transfusion.
7. Avoid NSAIDs and intramuscular injections in dengue (bleeding risk); use paracetamol within safe weight-based limits, mindful of hepatic dysfunction.`,
    escalation: `• PICU for severe dengue with shock, bleeding or effusion compromising breathing, and for any severe malaria feature.
• Immediate specialist input: infectious diseases / tropical medicine and haematology; notify infection control and public health per local rules.
• Consider exchange transfusion only on specialist advice — it is not routine even at high parasitaemia in the artesunate era.
• Escalate respiratory support early for pulmonary oedema / ARDS; involve ECMO centre for refractory hypoxaemia.`,
    pitfalls: `• Sending the traveller home after one negative malaria test — repeat films and safety-net explicitly.
• Missing the dengue critical phase because fever has settled — leakage peaks as fever falls.
• Over-transfusing fluids in dengue reabsorption or in malaria — both tip into pulmonary oedema.
• Transfusing platelets for a number in dengue without bleeding — not indicated and can harm.
• Forgetting hypoglycaemia in malaria — it recurs, including with quinine-era therapies and ongoing disease.`,
    sources: `World Health Organization. WHO guideline for clinical management of arboviral diseases: dengue, chikungunya, Zika and yellow fever. WHO; 2025. ISBN: 9789240111110. (Supersedes the WHO 2009 dengue guideline for dengue management.)
World Health Organization. WHO guidelines for malaria, 10 September 2026. WHO; 2026 (living guideline) — severe malaria and IV artesunate.`
  },
  "trauma-survey": {
    presentation: `Injured child assessed by simultaneous primary survey and resuscitation: <C>ABCDE — catastrophic haemorrhage, Airway with cervical spine protection, Breathing, Circulation, Disability, Exposure (formalised as xABCDE in ATLS 11th edition, 2025).
• Children compensate then crash: tachycardia, delayed capillary refill and narrowed pulse pressure precede hypotension, which is a late, pre-arrest sign.
• Common severe patterns: head injury, thoracic injury, intra-abdominal bleeding (spleen / liver), pelvic and long-bone fractures, burns.
• Activate the trauma team and major haemorrhage protocol early — before hypotension.
• Reassess after every intervention; the primary survey repeats whenever the child deteriorates.`,
    differentials: `• Haemorrhagic shock — external, thoracic, intra-abdominal, pelvic, long bone, scalp (infants)
• Obstructive shock — tension pneumothorax, cardiac tamponade
• Neurogenic shock — spinal cord injury (hypotension with bradycardia, warm peripheries)
• Cardiogenic — myocardial contusion (rare)
• Distributive / other: sepsis, anaphylaxis — consider if the picture does not fit the injury
• Non-accidental trauma in the young or inconsistently explained injury — see safeguarding pathway`,
    investigations: `• Bedside: continuous monitoring, glucose, blood gas with lactate and haemoglobin, group and crossmatch / emergency blood request, coagulation and fibrinogen, ionised calcium.
• Trauma series imaging per mechanism and stability: chest and pelvis X-ray, eFAST for free fluid / tamponade / pneumothorax.
• CT pan-scan (head, cervical spine, chest, abdomen / pelvis with contrast) for the stable or stabilised child with significant mechanism or findings.
• Serial haemoglobin, lactate clearance and base deficit track resuscitation better than a single value.
• Tetanus status, antibiotics for open wounds, and analgesia assessment run alongside, not instead of, resuscitation.`,
    treatment: `1. Control catastrophic external haemorrhage: direct pressure, tourniquet or haemostatic dressing; stabilise pelvis with a binder if pelvic fracture is suspected.
2. Airway with C-spine protection; high-flow oxygen; treat tension pneumothorax immediately (needle / finger thoracostomy then chest drain), open pneumothorax with occlusive dressing and drain.
3. Two large-bore IV / IO lines; take bloods and activate balanced massive transfusion early — **packed red cells, plasma and platelets in approximately 1:1:1 ratio**, given as weight-based aliquots (commonly **10–20 mL/kg** per component) with reassessment.
4. **Tranexamic acid 15 mg/kg IV (max 1 g) within 3 h of injury**, followed by **tranexamic acid 2 mg/kg/h IV infusion for 8 h (max per local protocol)** per CRASH-2 / paediatric major haemorrhage practice.
5. Give **calcium chloride 10% 0.2 mL/kg IV (max 10 mL)** or equivalent calcium gluconate during massive transfusion, guided by ionised calcium — citrate toxicity and hypocalcaemia worsen coagulopathy.
6. Limit crystalloid; use blood products as primary resuscitation fluid. In non-TBI haemorrhage, avoid over-raising blood pressure before surgical control (permissive hypotension), but in children targets are age-appropriate and in traumatic brain injury hypotension must be avoided — maintain cerebral perfusion per neurotrauma guidance.
7. Definitive haemorrhage control: theatre, interventional radiology or pelvic stabilisation; give analgesia, keep the child warm, and correct the lethal triad of hypothermia, acidosis and coagulopathy (plus hypocalcaemia).`,
    escalation: `• Immediate trauma team, paediatric surgery, neurosurgery, interventional radiology and PICU involvement per injury pattern.
• Theatre without delay for uncontrolled intra-abdominal / thoracic bleeding; do not wait for full imaging in the unstable child.
• Transfer early to a major trauma centre if local capability is exceeded — call before the child deteriorates.
• PICU for secondary survey completion, neuroprotection, and post-resuscitation organ support.`,
    pitfalls: `• Treating hypotension as the trigger to start blood — in children it is a late sign; act on tachycardia, perfusion and mechanism.
• Large-volume crystalloid resuscitation diluting clotting factors and worsening bleeding.
• Forgetting calcium and warming during massive transfusion.
• Applying permissive hypotension to traumatic brain injury — a single hypotensive episode worsens outcome.
• Missing non-accidental trauma because the resuscitation was the focus — document mechanism and inconsistencies factually.`,
    sources: `American College of Surgeons. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. 2025.
Pediatric Critical Care Transfusion and Anemia Expertise Initiative (TAXI-CAB) — transfusion recommendations for trauma and traumatic brain injury. Pediatr Crit Care Med. 2022;23(13 Suppl 1):e14-e24. DOI: 10.1097/PCC.0000000000002855. PMID: 34989702. (Balanced red cell : plasma : platelet ratios of 1:1:1 to 2:1:1 may be considered in haemorrhagic shock.)
CRASH-2 Collaborators. Effects of tranexamic acid on death, vascular occlusive events, and transfusion requirement in bleeding trauma patients (CRASH-2). Lancet. 2010;376:23-32. DOI: 10.1016/S0140-6736(10)60835-5.
Kochanek PM et al. Guidelines for the Management of Pediatric Severe Traumatic Brain Injury, Third Edition. Pediatr Crit Care Med. 2019.`
  },
  "burns": {
    presentation: `Burn injury assessed by ABCDE with airway first: flame burns in enclosed spaces, singed nasal hairs, soot in the oropharynx, hoarseness or stridor predict inhalation injury and airway swelling.
• Estimate depth and total body surface area (TBSA) with an age-adjusted chart (Lund–Browder); count only partial- and full-thickness burns in TBSA.
• Children lose heat and fluid fast; shock in the first hours is burn shock, but early shock should also prompt a search for associated trauma or bleeding.
• Circumferential full-thickness burns threaten limbs and ventilation.
• Analgesia, warming and early burns-centre contact are part of primary management, not afterthoughts.`,
    differentials: `• Inhalation injury / carbon monoxide and cyanide toxicity — enclosed-space fire, altered consciousness
• Associated trauma from explosion, fall or collapse
• Non-accidental injury — patterned, glove-and-stocking, or inconsistently explained scalds
• Toxic epidermal necrolysis / staphylococcal scalded skin syndrome mimicking burn injury
• Electrical injury with deep tissue damage, arrhythmia and compartment syndrome despite small skin wounds
• Chemical burns requiring specific decontamination`,
    investigations: `• Airway assessment continuously; early anaesthetic / ENT review if inhalation injury is suspected.
• Blood gas with carboxyhaemoglobin and lactate (cyanide concern if high lactate with soot exposure), CBC, U&E, coagulation, group and save, CK for electrical / deep injury.
• Document TBSA, depth, mechanism, first aid given, tetanus status, weight (measured) — fluid calculations depend on an accurate weight.
• ECG monitoring for electrical burns and hyperkalaemia.
• Bronchoscopy at the specialist centre grades inhalation injury; chest imaging if respiratory signs.
• Safeguarding screen on every paediatric burn.`,
    treatment: `1. Stop the burning process, remove non-adherent clothing and jewellery, cool the burn with cool running water (ideally 20 min, within 3 h) and cover with cling film / clean dressing — do not use ice and do not delay transfer for cooling.
2. Airway: intubate early and electively for suspected inhalation injury, facial / oropharyngeal swelling or reduced consciousness — a swollen burned airway becomes impossible quickly; use an uncut tube.
3. Fluid resuscitation for burns ≥ 10% TBSA in children: **balanced crystalloid (Hartmann / Ringer lactate) by Parkland: 4 mL/kg × %TBSA over 24 h, half in the first 8 h from the time of injury**, PLUS maintenance fluids in children (glucose-containing per local practice).
4. Titrate to urine output **≥ 1 mL/kg/h** (young children) rather than following the formula blindly — Parkland is a starting estimate; adjust up or down on perfusion, lactate and urine output.
5. Analgesia: **morphine 0.1 mg/kg IV (max 10 mg)** titrated, plus paracetamol; sedation for dressing changes.
6. Keep warm, correct hypoglycaemia, give tetanus cover if needed; antibiotics only for documented infection, not prophylactically.
7. Escharotomy for circumferential full-thickness burns with compromised limb perfusion or chest expansion — urgent, at or in discussion with the burns centre; assess compartments in electrical and deep burns.`,
    escalation: `• Refer early to a paediatric burns centre for: ≥ 10% TBSA, full-thickness, face / hands / feet / perineum / joint involvement, inhalation, electrical or chemical injury, or safeguarding concern.
• PICU for inhalation injury, ventilation, large TBSA resuscitation, or associated trauma.
• Surgical review urgently for escharotomy / compartment concerns.
• Involve safeguarding, dietetics, physiotherapy and pain team from admission.`,
    pitfalls: `• Delaying intubation in inhalation injury until obstruction occurs.
• Using adult TBSA charts (rule of nines) in children — proportions differ by age.
• Treating the Parkland number as fixed — over-resuscitation (fluid creep) causes compartment syndromes and pulmonary oedema.
• Cooling the child into hypothermia with wet dressings over large areas.
• Missing carbon monoxide poisoning — standard pulse oximetry reads falsely normal; check carboxyhaemoglobin.`,
    sources: `American Burn Association. Advanced Burn Life Support (ABLS) Provider Manual. 2018 update.
ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016 (Part 1) and 2018 (Part 2).
Cartotto R et al. American Burn Association Clinical Practice Guidelines on Burn Shock Resuscitation. J Burn Care Res. 2024;45(3):565-589. DOI: 10.1093/jbcr/irad125. PMID: 38051821. (Adult guideline: supports the formula as a starting estimate only, urine-output titration, and considering albumin in larger burns; the paediatric formula and targets above are unchanged.)`
  },
  "drowning": {
    presentation: `Respiratory impairment from submersion / immersion in liquid — presentation ranges from asymptomatic to cough, hypoxaemia, pulmonary oedema / ARDS, coma and cardiac arrest.
• Hypothermia is common and both a complication and, in icy-water submersion, occasionally protective — handle gently and measure core temperature.
• Aspiration causes surfactant washout and atelectasis; deterioration can evolve over the first hours, so even well-appearing children need a period of observation.
• Associated injuries: cervical spine injury (diving), trauma, intoxication, seizure or arrhythmia (e.g. long QT) as the precipitating event.
• ABCDE with oxygen and early positive pressure for hypoxaemia.`,
    differentials: `• Precipitating events: seizure, syncope / long QT and other channelopathies, hypoglycaemia, intoxication, trauma
• Aspiration pneumonitis versus later bacterial pneumonia — not every infiltrate is infection
• Non-cardiogenic pulmonary oedema / ARDS from other causes
• Hypothermic arrest from environmental exposure without submersion
• Non-accidental or inadequate-supervision injury — safeguarding assessment in young children`,
    investigations: `• Continuous monitoring, core temperature, blood gas, lactate, glucose, electrolytes, CBC; correct the acidosis and hypoxaemia that drive most early instability.
• Chest imaging for respiratory signs or hypoxaemia; imaging is often abnormal early from aspiration / oedema.
• ECG — arrhythmia and QT assessment; consider toxicology where indicated.
• Neuroimaging only for focal signs, trauma concern, or failure to improve as expected.
• Cultures only if infection is clinically suspected — fever and infiltrates in the first 24 h are usually chemical pneumonitis.
• Document submersion time, water type, CPR duration and lowest temperature factually for prognostication discussions.`,
    treatment: `1. Rescue and resuscitation per PALS / ALS: in-water resuscitation by trained rescuers, then ventilation is the priority — drowning arrest is hypoxic, so give rescue breaths / effective ventilation early.
2. Oxygen to target saturations 94–98%; CPAP / high-flow or intubation with PEEP for persistent hypoxaemia or reduced consciousness; lung-protective ventilation for ARDS.
3. Rewarm: remove wet clothing, warm blankets and warmed fluids for mild hypothermia; active internal rewarming and extracorporeal life support discussion for severe hypothermia or hypothermic arrest — continue CPR during transport in refractory hypothermic arrest per local ECLS criteria.
4. Correct hypoglycaemia, electrolytes and acidosis by restoring oxygenation and perfusion; treat seizures if present.
5. No prophylactic antibiotics and no steroids — treat pneumonia only when there is clinical evidence of infection (later fever, rising inflammatory markers, purulent secretions, new infiltrate).
6. Neuroprotection after cardiac arrest: avoid hyperoxia, hypocapnia and hyperthermia; target normothermia and treat fever.
7. Observe asymptomatic or minimally symptomatic children for at least 6–8 h with monitoring; discharge only if saturations, examination and imaging (if done) remain normal.`,
    escalation: `• PICU for any hypoxaemia, respiratory support, reduced consciousness, arrest, or significant hypothermia.
• Early ECMO centre contact for refractory hypoxaemia (severe ARDS) or hypothermic cardiac arrest with a potentially viable submersion history.
• Cardiology review and family screening referral if a channelopathy is suspected as the precipitant.
• Safeguarding referral where supervision or injury concerns exist.`,
    pitfalls: `• Routine prophylactic antibiotics or steroids — neither improves outcome and both are discouraged.
• Abdominal thrusts or attempts to drain water from the lungs — they delay ventilation and cause harm.
• Stopping resuscitation early in hypothermia without considering ECLS and specialist advice.
• Discharging a child who was hypoxaemic or symptomatic without an observation period — delayed pulmonary oedema occurs.
• Forgetting to look for the precipitant (seizure, arrhythmia, intoxication, trauma) once breathing improves.`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.; Djakow J, Turner NM, Skellett S, et al. European Resuscitation Council Guidelines 2025: Paediatric Life Support. Resuscitation. 2025;215(Suppl 1):110767. DOI: 10.1016/j.resuscitation.2025.110767. PMID: 41117571. — drowning / special circumstances.
World Health Organization. Global Report on Drowning: Preventing a Leading Killer. WHO, 2014.`
  },
  "non-accidental-trauma": {
    presentation: `Injury that is unexplained, inconsistently explained, or incompatible with the child's development — presentation may be the injury itself, collapse / apnoea, seizures, or an incidental finding.
• Red-flag bruising: TEN-4-FACESp — bruising in a child < 4 months, or bruising of the Torso, Ear or Neck in a child < 4 years, or of the Frenulum, Angle of jaw, Cheek, Eyelids, Subconjunctiva, Patterned bruising or neck / torso bruising in older children, warrants full evaluation.
• Other flags: rib and metaphyseal fractures, retinal haemorrhages, subdural haemorrhage, patterned burns, oral injury in a non-mobile infant, delay in seeking care, changing histories.
• Medical care of injuries comes first; safeguarding runs in parallel, not instead.
• Document factually: verbatim history, who gave it, timing, and examination findings with body maps / photographs per local policy.`,
    differentials: `• Accidental trauma consistent with mechanism and development — the history fits and is consistent over time
• Bleeding disorders — von Willebrand disease, haemophilia, vitamin K deficiency, leukaemia, ITP
• Bone fragility — osteogenesis imperfecta, rickets / vitamin D deficiency, metabolic bone disease
• Birth-related findings in young infants — resolving birth fractures / haemorrhages
• Dermatological mimics — Mongolian spots, phytophotodermatitis, cultural practices (coining, cupping)
• These are evaluated alongside safeguarding assessment — a medical cause and abuse can coexist.`,
    investigations: `• Skeletal survey in children < 2 years with suspected physical abuse, with follow-up / repeat imaging at about 2 weeks for occult fractures, reported by a paediatric radiologist.
• Dilated retinal examination by ophthalmology where abusive head trauma is suspected.
• Neuroimaging: CT head acutely if unstable / symptomatic; MRI brain (and spine as advised) for full assessment of abusive head trauma.
• Labs: CBC, coagulation screen, U&E, LFTs, bone profile, vitamin D / PTH where indicated; consider bleeding-disorder testing guided by haematology.
• Photographs and body maps with consent / per statutory policy; preserve clothing or items if forensic relevance.
• Assess siblings and other children in the household — their safety and possible examination are part of the work-up.`,
    treatment: `1. Treat injuries on their merits: ABCDE, analgesia, neurosurgical / surgical / ophthalmology referral as the injuries require.
2. Admit the child to a safe clinical area; do not discharge to the environment under concern while assessment is incomplete.
3. Make a same-day safeguarding referral to the hospital safeguarding team and statutory children's services / police per local law — this is a duty, not a discretionary decision.
4. Take a careful, non-leading history from each caregiver separately where policy advises; record verbatim accounts and inconsistencies factually without accusation.
5. Complete the medical exclusion work-up (imaging, retinal exam, labs above) promptly — delays lose evidence and prolong uncertainty.
6. Communicate with caregivers honestly and neutrally: explain that the findings need a standard multi-agency assessment that happens for all such presentations.
7. Ensure a safety plan for siblings and a documented discharge decision made jointly with safeguarding / statutory agencies.`,
    escalation: `• Immediate escalation to the named safeguarding paediatrician / safeguarding team for any TEN-4-FACESp-positive or otherwise concerning presentation.
• Neurosurgery, ophthalmology, paediatric radiology and haematology as injuries dictate.
• PICU for abusive head trauma with raised intracranial pressure, seizures or reduced consciousness — manage per neurotrauma principles.
• Escalate to hospital management / statutory agencies if a child is at risk of removal from the ward against advice.`,
    pitfalls: `• Accepting a mechanism that does not match the injury or the child's developmental stage.
• Bruising in a non-mobile infant dismissed as accidental — babies who do not cruise rarely bruise.
• Incomplete skeletal survey or no follow-up films — occult fractures are missed.
• Leading questions or confrontational interviews that contaminate the history — document, do not interrogate.
• Forgetting siblings, and forgetting that medical mimics must be tested for, not assumed.`,
    sources: `Pierce MC et al. Validation of a Clinical Decision Rule to Predict Abuse in Young Children Based on Bruising Characteristics (TEN-4-FACESp). JAMA Network Open. 2021;4:e215832. DOI: 10.1001/jamanetworkopen.2021.5832. PMID: 33852003.
Christian CW et al. The Evaluation of Suspected Child Abuse. Pediatrics (AAP Clinical Report). 2015 (reaffirmed).
Narang SK et al. Abusive Head Trauma in Infants and Children. Pediatrics. 2020 (AAP Clinical Report).`
  },
  "acute-liver-failure": {
    presentation: `Paediatric acute liver failure (PALF): acute liver injury with coagulopathy not corrected by vitamin K — INR ≥ 1.5 with encephalopathy, or INR ≥ 2.0 even without encephalopathy, in a child without known chronic liver disease.
• Encephalopathy is hard to grade in infants; irritability, sleep reversal and poor feeding may be the only signs, and it is NOT required for the PALF definition in children.
• Hypoglycaemia, coagulopathy / bleeding, jaundice, ascites, renal dysfunction and sepsis susceptibility dominate the PICU course.
• Causes vary by age: metabolic and viral in infants; viral, autoimmune and drug-induced (including paracetamol) in older children; many cases remain indeterminate.
• Early contact with a transplant centre is part of initial management, not a last resort.`,
    differentials: `• Paracetamol (acetaminophen) toxicity — ask specifically, including therapeutic misadventure and combination products
• Viral hepatitis — HAV / HBV / HEV, HSV and EBV in infants and the immunocompromised
• Autoimmune hepatitis
• Metabolic disease — Wilson disease (older child), fatty acid oxidation defects, galactosaemia, tyrosinaemia, mitochondrial disease
• Ischaemic / shock liver and Budd–Chiari syndrome
• Sepsis, HLH, malignancy / leukaemic infiltration
• Mushroom (Amanita) and other drug / herbal hepatotoxicity`,
    investigations: `• INR / PT, CBC, U&E, LFTs, bilirubin, albumin, ammonia, lactate, blood gas, glucose (frequent monitoring), calcium, phosphate, magnesium.
• Paracetamol level in every case; viral serology / PCR panel, autoimmune screen and immunoglobulins, caeruloplasmin / copper studies where age-appropriate.
• Blood cultures and infection screen — infection is a common precipitant of deterioration.
• Doppler ultrasound of liver and vessels; consider cross-sectional imaging on specialist advice.
• Metabolic work-up in infants and indeterminate cases, guided by the transplant / metabolic centre (ammonia, amino acids, acylcarnitine, urine organic acids).
• Avoid sedative confounders when grading encephalopathy; EEG / neuroimaging if seizures or focal signs.`,
    treatment: `1. Admit to PICU, contact the regional liver / transplant centre immediately, and manage ABCDE with neuroprotective care if encephalopathy is present.
2. Correct and prevent hypoglycaemia: **dextrose 10% 2–5 mL/kg IV** for hypoglycaemia, then a glucose-containing maintenance infusion titrated to frequent glucose checks.
3. Give **vitamin K 1–10 mg IV (weight / age-based per local protocol)** once; do not repeatedly correct INR with plasma unless there is bleeding or a procedure — INR is a prognostic marker and unnecessary correction obscures it.
4. Paracetamol-induced ALF: **N-acetylcysteine IV per the standard 3-bag / local protocol** without delay. For non-paracetamol ALF, NAC may be considered on transplant-centre advice — paediatric evidence is weaker than in adults; document the discussion.
5. Treat raised intracranial pressure: head-up 30°, avoid hypercapnia and hyponatraemia, **hypertonic saline or mannitol 0.5–1 g/kg IV (max per local protocol)** for surges, and discuss ICP monitoring / neuroimaging with the centre.
6. Broad infection surveillance with a low threshold for empiric antibiotics and antifungals on specialist advice; treat sepsis aggressively.
7. Supportive care: correct electrolytes (especially potassium, phosphate, magnesium), treat renal failure (early continuous renal replacement for hyperammonaemia / fluid overload per centre advice), avoid hepatotoxic and sedating drugs, and give PPI cover for stress ulceration.`,
    escalation: `• Same-day referral to a paediatric liver transplant centre for every PALF case; apply King's College Criteria as an aid, recognising they perform less well in children and must not delay referral.
• Transfer early while the child is transportable — encephalopathy and coagulopathy can progress within hours.
• Escalate for grade III–IV encephalopathy: intubation for airway protection and neuroprotection in discussion with the centre.
• List for transplant on centre assessment; bridge with CRRT / plasma exchange only as the centre directs.`,
    pitfalls: `• Waiting for encephalopathy before calling it liver failure — children meet PALF criteria without it.
• Masking the INR trend with repeated plasma for a number rather than for bleeding.
• Missing paracetamol because the history was not asked directly, or missing HSV / metabolic disease in infants.
• Sedation that hides encephalopathy grade and delays transplant assessment.
• Late referral — the commonest avoidable error; call the centre at diagnosis, not at deterioration.`,
    sources: `Squires RH Jr et al. Acute liver failure in children: the first 348 patients in the Pediatric Acute Liver Failure Study Group. J Pediatr. 2006;148(5):652-658. DOI: 10.1016/j.jpeds.2005.12.051. PMID: 16737880.
O'Grady JG, Alexander GJ, Hayllar KM, Williams R. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439-445. PMID: 2490426. (King's College criteria — derived in adults; apply in children with caution.)
Squires JE, Alonso EM, Ibrahim SH, et al. North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition Position Paper on the Diagnosis and Management of Pediatric Acute Liver Failure. J Pediatr Gastroenterol Nutr. 2022;74(1):138-158. DOI: 10.1097/MPG.0000000000003268.`
  },
  "upper-gi-bleed": {
    presentation: `Haematemesis, coffee-ground vomiting, melaena, or acute anaemia with haemodynamic compromise from a source proximal to the ligament of Treitz.
• Common paediatric causes: varices (portal hypertension), peptic ulcer / gastritis, Mallory–Weiss tear, oesophagitis, vascular malformations; swallowed maternal / nasopharyngeal blood in infants.
• Severity markers: tachycardia, prolonged capillary refill, postural changes, hypotension (late), falling haemoglobin, rising urea from digested blood.
• Variceal bleeding can be torrential and recurrent — involve gastroenterology, PICU and blood bank early.
• ABCDE with large-bore access; protect the airway if consciousness is reduced or bleeding is massive.`,
    differentials: `• Variceal — portal hypertension from chronic liver disease, portal vein thrombosis
• Peptic ulcer disease / erosive gastritis — NSAIDs, steroids, critical illness, H. pylori
• Mallory–Weiss tear after forceful vomiting / retching
• Oesophagitis, Dieulafoy lesion, arteriovenous malformation
• Swallowed blood — epistaxis, oral injury, maternal blood in the breastfed infant
• Coagulopathy, and lower GI bleeding presenting fast enough to mimic an upper source`,
    investigations: `• CBC serially, group and crossmatch, coagulation, U&E (urea disproportionately raised), LFTs, blood gas and lactate, glucose.
• Nasogastric aspirate may confirm an upper source but a negative aspirate does not exclude it — do not let it delay resuscitation or endoscopy decisions.
• Review medications (NSAIDs, anticoagulants), liver history, and prior variceal surveillance.
• Imaging is secondary: ultrasound with Doppler if portal hypertension is in question; CT angiography only for localising obscure ongoing bleeding on specialist advice.
• Plan endoscopy with gastroenterology — it is diagnostic and therapeutic.`,
    treatment: `1. ABCDE, two large-bore IV / IO lines, continuous monitoring, keep nil by mouth, activate major haemorrhage support if unstable.
2. Restrictive transfusion in the haemodynamically stable child: transfuse at **haemoglobin threshold 70 g/L**, targeting 70–90 g/L; transfuse on clinical grounds regardless of number if there is shock or ongoing major bleeding.
3. Correct coagulopathy and thrombocytopenia for active bleeding / procedures per haematology; give **vitamin K** if liver disease or deficiency is possible.
4. Suspected variceal bleeding: start **octreotide infusion 1–2 mcg/kg/h IV after a bolus of 1 mcg/kg (max 100 mcg)** per local protocol, plus prophylactic antibiotics (e.g. **ceftriaxone 50 mg/kg IV, max 2 g**) in chronic liver disease.
5. Acid suppression: **pantoprazole / omeprazole IV per weight-based local dosing** — high-dose PPI after endoscopic therapy for high-risk ulcer stigmata; PPI does not replace endoscopy.
6. Endoscopy timing: urgent (within 12 h, sooner if unstable after resuscitation) for variceal or ongoing bleeding; within 24 h for stabilised non-variceal bleeding.
7. Balloon tamponade (Sengstaken–Blakemore / Minnesota) only as a bridge for uncontrolled variceal bleeding, placed by an experienced team with a protected airway — it is a temporising, high-risk measure pending endoscopy, banding, TIPS assessment or transfer.`,
    escalation: `• PICU / HDU for any haemodynamic instability, transfusion requirement, or variceal bleeding.
• Gastroenterology for urgent endoscopy; interventional radiology / hepatology for TIPS assessment in refractory variceal bleeding; surgery for uncontrolled non-variceal bleeding.
• Transfer to a centre with paediatric gastroenterology and hepatology if not on site.
• Re-bleeding after endoscopy: repeat endoscopy once, then escalate to IR / surgical options with the specialist team.`,
    pitfalls: `• Over-transfusing the stable child — liberal transfusion raises portal pressure and worsens variceal bleeding.
• Delaying octreotide and antibiotics in suspected variceal bleeding until after endoscopy is arranged.
• Using balloon tamponade without a protected airway or experienced operator.
• Missing portal hypertension as the underlying cause — first bleed may be its presentation.
• Attributing all vomiting of blood to a Mallory–Weiss tear without excluding ulcer and varices.`,
    sources: `Villanueva C et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368:11-21.
Baveno VII consensus on portal hypertension (de Franchis et al., J Hepatol. 2022) — principles adapted for children.`
  },
  "severe-pancreatitis": {
    presentation: `Acute pancreatitis — epigastric pain (may radiate to the back), vomiting and raised amylase / lipase (≥ 3 × upper limit of normal), with imaging where the picture is atypical.
• Paediatric causes differ from adults: trauma, medications (e.g. valproate, asparaginase, steroids), viral infection, structural anomalies, hypertriglyceridaemia, gallstones, and systemic disease; alcohol is uncommon.
• Severe disease: persistent organ failure > 48 h, local complications (fluid collections, necrosis), SIRS with capillary leak and third-space losses.
• Watch for hypocalcaemia, hypoglycaemia / hyperglycaemia, coagulopathy and pleural effusions.
• ABCDE and early, reassessed fluid resuscitation are the core of first-day care.`,
    differentials: `• Peptic ulcer / gastritis, cholecystitis, biliary colic / choledocholithiasis
• Appendicitis, intussusception, malrotation with volvulus — surgical abdomen mimics
• Diabetic ketoacidosis — abdominal pain with raised amylase of salivary origin
• Pneumonia (lower lobe), myocarditis — referred epigastric / upper abdominal pain
• Pancreatic divisum and other structural anomalies, hereditary pancreatitis
• Hypertriglyceridaemia and hypercalcaemia as causes, not just associations`,
    investigations: `• Lipase (preferred) and amylase, CBC, U&E, LFTs, bone profile (calcium), glucose, CRP, blood gas and lactate, coagulation, triglycerides.
• Serial reassessment markers: haematocrit, urea and lactate trends track resuscitation adequacy.
• Ultrasound first-line for gallstones, biliary dilatation and collections; contrast CT only if diagnosis is uncertain, the child deteriorates, or complications are suspected — and not routinely in the first 72 h.
• MRCP on specialist advice for structural / biliary anatomy.
• Review the drug chart for culprit medications and stop them.
• Cultures and imaging for infected necrosis only if there is clinical deterioration or gas in a collection — typically a later (weeks) problem.`,
    treatment: `1. ABCDE, monitoring, nil by mouth initially, antiemetics and adequate analgesia — **morphine 0.1 mg/kg IV (max 10 mg)** titrated; analgesia is not withheld for fear of sphincter spasm.
2. Early fluid resuscitation with balanced crystalloid: **bolus 10–20 mL/kg IV if hypovolaemic**, then approximately **1.5–2 × maintenance rate**, reassessed frequently (perfusion, urine output ≥ 1 mL/kg/h, haematocrit / urea trends) and de-escalated as the child improves — aggressive but goal-directed, not fixed and forgotten.
3. Correct electrolytes, especially potassium, calcium and magnesium; treat symptomatic hypocalcaemia.
4. Early enteral nutrition: start oral / nasogastric feeding as soon as tolerated, ideally within 24–72 h — early enteral feeding protects the gut barrier and reduces infection; nasojejunal only if gastric feeding fails. Parenteral nutrition is a last resort.
5. No prophylactic antibiotics. Antibiotics only for documented or strongly suspected infected necrosis, cholangitis, or another defined infection, on gastroenterology / surgical advice.
6. Treat the cause: stop culprit drugs, ERCP only for cholangitis or obstructing stone on specialist advice, manage hypertriglyceridaemia with the metabolic / endocrine team.
7. Monitor for and manage complications: ARDS, acute kidney injury, abdominal compartment syndrome (measure bladder pressure if tense ascites / oliguria), and pseudocyst / walled-off necrosis with specialist input.`,
    escalation: `• PICU for organ failure, respiratory compromise, shock, or abdominal compartment concern.
• Gastroenterology from diagnosis; paediatric surgery / interventional radiology for necrosis, collections needing drainage, or compartment syndrome.
• Step-up approach for infected necrosis at a specialist centre: antibiotics, then percutaneous / endoscopic drainage, then minimally invasive necrosectomy if needed — delayed until collections wall off where possible.
• Transfer early if local gastroenterology / PICU capability is limited.`,
    pitfalls: `• Fixed high-rate fluids without reassessment — both under- and over-resuscitation worsen outcome.
• Prolonged nil by mouth and late feeding — early enteral nutrition is treatment, not a risk.
• Prophylactic antibiotics for sterile necrosis — they do not prevent infection and select resistance.
• Early routine CT — it rarely changes first-day management and underestimates necrosis before 72 h.
• Missing the drug cause (asparaginase, valproate) and re-exposing the child.`,
    sources: `Abu-El-Haija M et al. Management of Acute Pancreatitis in the Pediatric Population: A Clinical Report From the NASPGHAN Pancreas Committee. J Pediatr Gastroenterol Nutr. 2018.`
  }
});
