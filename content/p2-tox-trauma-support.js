/* PICU Pathways — Phase 2 content: Toxicology, trauma & environmental support (batch 2) */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "scorpion-envenomation": {
    presentation: `Endemic in Saudi Arabia and the Gulf — medically important species include Leiurus quinquestriatus and Androctonus crassicauda; most stings cause local pain only.
Severe envenomation (grades III–IV) is an autonomic storm: initial cholinergic phase (vomiting, sweating, salivation, priapism, bradycardia) then adrenergic phase (hypertension, tachycardia, hyperglycaemia).
Life threats are catecholamine myocarditis with cardiogenic shock and pulmonary oedema, typically within 1–4 h of the sting.
Small children are at highest risk — same venom load in a smaller body. Assess ABCDE and grade severity on arrival.`,
    differentials: `• Organophosphate poisoning — cholinergic signs but no sting history, miosis and bronchorrhoea dominate
• Snake bite envenoming — local swelling / fang marks, coagulopathy or neurotoxicity
• Acute myocarditis of viral cause
• Cardiogenic pulmonary oedema from congenital heart disease
• Anaphylaxis — urticaria, bronchospasm, angioedema
• Pheochromocytoma / sympathomimetic toxicity (rare)`,
    investigations: `Bedside: continuous ECG, BP and SpO₂ monitoring, strict fluid balance, frequent GCS / perfusion checks.
Labs: blood gas, glucose (hyperglycaemia common), U&E, troponin, CK, FBC, coagulation.
ECG: tachy- or bradyarrhythmia, ST changes, prolonged QT. Chest X-ray if respiratory signs — pulmonary oedema.
Echocardiogram in any severe grade — quantifies myocardial dysfunction and guides inotrope choice.
Do not delay treatment for venom identification — management is by clinical grade, not species confirmation.`,
    treatment: `1. ABCDE, continuous monitoring, IV access; grade severity and involve PICU and toxicology / poison centre early in grades III–IV.
2. Analgesia and wound care: **paracetamol 15 mg/kg (max 1 g) PO/IV**, local ice; avoid incision, suction and tourniquets. Update tetanus.
3. Alpha blockade is the cornerstone: **prazosin 30 mcg/kg (max 0.5 mg) PO/NG per dose**, repeated per regional protocol (typically every 6 h) until extremities are warm and dry — give early, it reverses venom-induced vasoconstriction and afterload.
4. Watch for first-dose hypotension after prazosin — lie flat, give **0.9% saline 10 mL/kg IV** if hypotensive and no pulmonary oedema.
5. Pulmonary oedema / cardiogenic shock: high-flow O₂, CPAP if tolerated, and **dobutamine infusion 5–15 mcg/kg/min IV** titrated to perfusion; add prazosin for afterload reduction.
6. Hypertension with pulmonary oedema: prazosin first; avoid pure beta blockade, which leaves alpha vasoconstriction unopposed.
7. Bradycardia with hypotension: **atropine 0.02 mg/kg (min 0.1 mg, max 0.5 mg) IV**; treat hyperglycaemia only if severe.
8. Intubate for refractory pulmonary oedema or falling GCS — anticipate haemodynamic instability at induction.
9. Do NOT rely on steroids, antihistamines or lytic cocktails — no proven benefit and they delay effective therapy. Antivenom only per regional protocol and toxicology advice, as benefit is debated and anaphylaxis risk is real.`,
    escalation: `PICU for any grade III–IV envenomation, pulmonary oedema, arrhythmia, or need for inotrope / prazosin dosing.
Escalate to inotrope / vasopressor support and mechanical ventilation for cardiogenic shock unresponsive to dobutamine.
Discuss refractory cardiogenic shock with the regional ECMO centre early — venom myocarditis is potentially reversible.
Observe mild grades for at least 6–12 h — severe features can evolve over the first hours.`,
    pitfalls: `• Reassurance from a trivial-looking sting site — severity is systemic, not local
• Relying on steroids / antihistamines instead of prazosin and haemodynamic support
• Giving beta blockers for tachycardia / hypertension and precipitating pulmonary oedema
• Large fluid boluses in a child whose problem is myocarditis, not hypovolaemia
• Discharging a small child early before the autonomic storm window has passed`,
    sources: `Bawaskar HS, Bawaskar PH. Scorpion sting: update. J Assoc Physicians India. 2012;60:46-55. PMID: 22715546.
Isbister GK, Bawaskar HS. Scorpion envenomation. N Engl J Med. 2014;371(5):457-463.`
  },
  "snake-bite": {
    presentation: `Envenoming syndromes: neurotoxic (descending flaccid paralysis, ptosis, ophthalmoplegia, bulbar failure), haemotoxic (spontaneous bleeding, incoagulable blood, shock), cytotoxic (painful progressive swelling, blistering, necrosis) or mixed — vipers predominate in Saudi Arabia / the Gulf.
Severity markers: swelling crossing joints or involving >half the limb, neuro signs, bleeding, hypotension, reduced consciousness.
ABCDE first — respiratory paralysis and shock kill before local effects do.
Record bite time, snake description / photo if safe, first aid applied, and progression of swelling (mark the edge hourly).`,
    differentials: `• Scorpion envenomation — autonomic storm rather than paralysis / coagulopathy
• Cellulitis or necrotising soft tissue infection at the bite site
• Compartment syndrome from other trauma
• Anaphylaxis to antivenom mimicking envenoming progression
• Guillain–Barré syndrome / myasthenia in delayed neurotoxic presentations
• DIC / sepsis causing coagulopathy in a bitten child`,
    investigations: `Bedside: neuro observations, respiratory function (single-breath count, bulbar signs), swelling measurement and marking, urine colour / output.
20-minute whole blood clotting test (20WBCT): 2 mL venous blood in a clean dry glass tube, left undisturbed 20 min — failure to clot indicates coagulopathy (viper).
Labs: FBC, PT/APTT, fibrinogen, D-dimer, U&E, CK, LFT, blood gas, group and crossmatch; repeat coagulation 6-hourly after antivenom.
ECG and renal function in severe cases; compartment pressure measurement only if compartment syndrome is genuinely suspected.
Do not apply a tourniquet for investigations, and do not wait for species identification to treat.`,
    treatment: `1. ABCDE: immobilise the child and the bitten limb at heart level; remove rings / constrictions; analgesia **paracetamol 15 mg/kg (max 1 g)** — avoid NSAIDs if coagulopathy possible.
2. First aid: pressure immobilisation bandage for suspected neurotoxic (elapid-type) bites per WHO guidance; for viper bites, simple immobilisation and splinting — no arterial tourniquets, incision, suction or traditional remedies.
3. Contact the poison centre / regional snakebite service immediately — antivenom choice and dose are product- and region-specific.
4. Antivenom indications: systemic envenoming — neurotoxicity, coagulopathy / spontaneous bleeding, cardiovascular instability, or severe rapidly progressive local swelling.
5. Antivenom dosing principle: dose is set by the product and regional protocol, NOT scaled down by weight — a child receives the same initial dose as an adult because the venom load is the same; give IV infusion with **adrenaline drawn up and immediately available**.
6. Premedication per protocol: routine antihistamine premedication is not effective; low-dose adrenaline premedication is used in some protocols — follow regional / poison centre advice. Treat anaphylaxis immediately: stop infusion, **adrenaline 0.01 mg/kg (max 0.5 mg) IM**, then restart slower when settled.
7. Supportive care: **0.9% saline 10–20 mL/kg IV** for hypotension; blood products only for active bleeding — they do not correct venom coagulopathy while venom is unneutralised.
8. Neurotoxic respiratory failure: early intubation and ventilation; anticholinesterase (neostigmine) trial only on specialist advice for postsynaptic neurotoxicity.
9. Wound care, tetanus prophylaxis, antibiotics only for necrosis / secondary infection; surgical review for necrosis — fasciotomy is rarely needed (see Pitfalls).`,
    escalation: `PICU for neurotoxicity, coagulopathy with bleeding, shock, severe swelling, or any child receiving antivenom.
Transfer early to a centre stocking the regional antivenom if not available locally — do not delay transfer awaiting deterioration.
Nephrology for oliguric acute kidney injury; surgical team for necrosis / debridement decisions.
Repeat antivenom per protocol if coagulopathy persists at 6 h or neuro signs progress — decided with the poison centre.`,
    pitfalls: `• Applying arterial tourniquets, incising or sucking the wound — worsens local injury and delays care
• Reducing the antivenom dose for a child by weight — venom load, not body weight, sets the dose
• Performing fasciotomy for a tense swollen limb before coagulopathy is corrected and true compartment syndrome is confirmed by pressure measurement — most swelling settles with antivenom and elevation
• Giving FFP / platelets to correct numbers while venom remains unneutralised
• Missing bulbar neurotoxicity — the child who cannot swallow or lift the head needs airway protection before respiratory arrest`,
    sources: `World Health Organization. Guidelines for the management of snakebites. 2nd edition. WHO Regional Office for South-East Asia; 2016.
Warrell DA. Snake bite. Lancet. 2010;375(9708):77-88.`
  },
  "heat-stroke": {
    presentation: `Core temperature >40 °C with CNS dysfunction (delirium, seizures, coma) after heat exposure or exertion — a time-critical emergency where outcome depends on minutes spent above 40 °C.
Classic (passive) heat stroke affects infants and children in hot vehicles / environments; exertional heat stroke affects adolescents in sport.
Skin may be hot and dry or sweating; absence of sweating is not required.
Multiorgan injury follows: rhabdomyolysis, DIC, acute kidney injury, liver injury, ARDS.`,
    differentials: `• Sepsis / meningoencephalitis with fever
• Malignant hyperthermia or neuroleptic malignant syndrome
• Serotonin syndrome
• Thyroid storm
• Sympathomimetic / anticholinergic poisoning (e.g. atropine-like agents impair sweating)
• Intracranial catastrophe presenting with hyperthermia and coma`,
    investigations: `Bedside: continuous CORE temperature (rectal / oesophageal probe — tympanic and axillary readings mislead), ECG, SpO₂, glucose.
Labs: blood gas, U&E, creatinine, LFT, CK (serial), coagulation / DIC screen, FBC, lactate, calcium, phosphate.
Urinalysis and urine output — myoglobinuria; troponin if chest pain / ECG changes.
CT head if focal neurology or coma persists after cooling; cultures before antibiotics if sepsis cannot be excluded.
Reassess temperature continuously during cooling — overshoot hypothermia is common once cooling stops.`,
    treatment: `1. ABCDE and start cooling IMMEDIATELY — do not delay for imaging or transfer. Cool first, transport second.
2. Remove all clothing; rapid cooling by cold-water immersion where feasible (fastest), or continuous water spraying plus fanning (evaporative cooling); ice packs to neck, axillae and groin as adjuncts.
3. Target: reduce core temperature to **38.5–39 °C**, then STOP active cooling to avoid overshoot; aim to achieve this within 30 min of recognition.
4. Airway: intubate for coma / seizures / airway compromise; use non-depolarising blockade if paralysis needed — avoid succinylcholine if hyperkalaemia / rhabdomyolysis suspected.
5. Shivering and agitation generate heat — treat with **lorazepam 0.1 mg/kg (max 4 mg) IV** or **diazepam 0.15–0.2 mg/kg (max 10 mg) IV**, titrated.
6. Fluids: **0.9% saline / balanced crystalloid 10–20 mL/kg IV** boluses for hypotension, then titrate — anticipate rhabdomyolysis and protect kidneys with adequate urine output.
7. Treat complications: hyperkalaemia per standard protocol, seizures with benzodiazepines, correct hypoglycaemia **dextrose 10% 2 mL/kg IV**.
8. Do NOT give antipyretics (paracetamol / NSAIDs) — the set point is normal, they do not cool, and they worsen liver injury / coagulopathy. Dantrolene has no role in environmental heat stroke.
9. Broad-spectrum antibiotics if sepsis remains in the differential after cultures.`,
    escalation: `PICU for all heat stroke — coma, seizures, DIC, renal failure, liver injury or cardiovascular instability.
Nephrology early for rhabdomyolysis with oliguria / refractory hyperkalaemia — renal replacement therapy may be needed.
Hepatology / transplant centre discussion if acute liver failure evolves (rising INR, encephalopathy).
Continue core temperature monitoring for at least 24 h — rebound hyperthermia occurs.`,
    pitfalls: `• Delaying cooling for CT, transfer or full work-up — every minute above 40 °C worsens brain and organ injury
• Trusting a peripheral thermometer and missing true core hyperthermia
• Giving paracetamol and waiting for it to work
• Overcooling below 38 °C because cooling was not stopped at target
• Missing rhabdomyolysis, DIC and liver injury in the 24–72 h after apparent recovery`,
    sources: `Bouchama A, Knochel JP. Heat stroke. N Engl J Med. 2002;346(25):1978-1988. DOI: 10.1056/NEJMra011089. PMID: 12075060.
Eifling KP, Gaudio FG, Dumke C, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Heat Illness: 2024 Update. Wilderness Environ Med. 2024;35(1 Suppl):112S-127S. DOI: 10.1177/10806032241227924. PMID: 38425235.`
  },
  "electrical-injury": {
    presentation: `Injury depends on voltage, current type (AC vs DC), pathway and contact time — the skin wound badly underestimates deep damage.
High voltage (≥1000 V), lightning, or any transthoracic pathway: risk of arrhythmia, deep muscle necrosis, rhabdomyolysis and compartment syndrome.
Low-voltage household injuries in toddlers are usually minor, but oral commissure burns (cord biting) can bleed days later when the eschar separates.
Lightning: cardiac arrest, tympanic rupture, keraunoparalysis, cataracts (late). Assess ABCDE and the full injury burden, including falls / tetany fractures.`,
    differentials: `• Thermal flame / contact burns with similar surface appearance
• Blunt trauma from fall or being thrown by the current
• Rhabdomyolysis from crush injury, prolonged seizure or heat stroke
• Arrhythmia from other causes (myocarditis, channelopathy, poisoning)
• Compartment syndrome from fracture / crush rather than electrical injury`,
    investigations: `Bedside: continuous ECG monitoring — mandatory for high voltage, transthoracic pathway, loss of consciousness, or abnormal ECG.
Labs: CK (serial), U&E, creatinine, calcium, phosphate, blood gas, potassium; urinalysis for myoglobin (dark urine, dipstick blood-positive without red cells).
ECG on arrival for all significant exposures; troponin if chest pain / ECG abnormality.
Examine and document entry / exit wounds, neurovascular status of limbs, and compartment firmness — repeat serially.
Imaging for associated trauma (fall / thrown), spine and long bones as indicated; ophthalmology and ENT review after lightning.`,
    treatment: `1. Scene safety first — confirm the power source is off before contact; ABCDE and C-spine caution if thrown / fallen.
2. Cardiac monitoring for at least 24 h if high voltage, transthoracic current, arrest, syncope or ECG abnormality; treat arrhythmias per PALS.
3. Aggressive isotonic fluids for rhabdomyolysis: **0.9% saline / balanced crystalloid** — start **10–20 mL/kg IV** bolus if shocked, then high-rate maintenance titrated to urine output **≥2 mL/kg/h** until CK is falling and urine clears.
4. Treat hyperkalaemia and other electrolyte derangement from muscle necrosis per standard protocol; monitor ionised calcium and phosphate.
5. Analgesia: **morphine 0.1 mg/kg (max 10 mg) IV** titrated; burn / wound care, tetanus prophylaxis, early burns / plastics referral for deep wounds.
6. Serial compartment checks — escalating pain, pain on passive stretch, tense compartments: urgent surgical review for fasciotomy; deep electrical injury swells late.
7. Alkalinisation / mannitol for myoglobinuria only on specialist advice — volume expansion is the priority.
8. Oral commissure burns: warn parents about delayed labial artery bleeding at eschar separation (around 5–14 days) and give direct-pressure first-aid advice.
9. Screen for associated injuries and, in household injuries to young children, consider supervision / safeguarding review.`,
    escalation: `PICU / burns centre for high-voltage injury, arrhythmia, rhabdomyolysis with renal impairment, compartment syndrome or large deep burns.
Surgical escalation for fasciotomy, debridement of necrotic muscle, or amputation decisions — involve burns / plastics early.
Nephrology for oliguric renal failure or refractory hyperkalaemia from rhabdomyolysis.
Lightning arrest: prolonged resuscitation is worthwhile — outcomes after lightning cardiac arrest are better than most arrest causes.`,
    pitfalls: `• Judging severity by the entry / exit wounds — deep muscle and nerve injury is hidden
• Under-resuscitating rhabdomyolysis and losing renal function — urine output is the target, not a fixed fluid rate
• Discharging a high-voltage / transthoracic exposure without ECG monitoring
• Missing compartment syndrome as swelling evolves over 24–48 h
• Forgetting delayed oral commissure bleeding advice after a toddler cord-bite burn`,
    sources: `American Burn Association. Advanced Burn Life Support Provider Manual: 2018 Update. American Burn Association; 2018.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..`
  },
  "organophosphate-poisoning": {
    presentation: `Cholinergic toxidrome from acetylcholinesterase inhibition — agricultural / household insecticide exposure, accidental or deliberate.
SLUDGE / DUMBELS: Salivation, Lacrimation, Urination, Defecation, GI cramps, Emesis; plus miosis, bronchorrhoea, bronchospasm and bradycardia (muscarinic), and fasciculations, weakness, paralysis (nicotinic).
CNS: agitation, seizures, coma. Death is respiratory — bronchorrhoea, bronchospasm, central depression and muscle weakness together.
Intermediate syndrome (24–96 h): proximal and respiratory muscle weakness after apparent recovery. Protect yourself — remove contaminated clothing, avoid secondary exposure.`,
    differentials: `• Carbamate poisoning — similar but shorter-acting (spontaneous enzyme reactivation)
• Scorpion envenomation cholinergic phase
• Pontine lesion / opioid poisoning causing miosis (no secretions or fasciculations)
• Guillain–Barré syndrome in delayed weakness presentations
• Sepsis / bronchiolitis mimicking bronchorrhoea in infants`,
    investigations: `Bedside: continuous ECG / SpO₂, glucose, pupils, secretion burden, respiratory effort and GCS.
Labs: blood gas, U&E, amylase (pancreatitis occurs), CK; ECG for QT prolongation / arrhythmia.
Red cell / plasma cholinesterase levels confirm exposure retrospectively — never delay atropine for results.
Chest X-ray if aspiration suspected; save samples and involve the poison centre from the outset.
Document exposure agent, concentration, route, time and estimated amount if known.`,
    treatment: `1. Protect staff (gloves, aprons), remove and bag contaminated clothing, wash skin with soap and water; ABCDE with suction immediately available.
2. Airway / breathing: high-flow O₂, aggressive suctioning of secretions; intubate early for respiratory failure — use a non-depolarising blocker (e.g. rocuronium); AVOID succinylcholine (blocked plasma cholinesterase prolongs paralysis for hours).
3. Atropine — titrate to drying of bronchial secretions and adequate heart rate / BP, NOT pupil size: **atropine 0.05 mg/kg (min 0.1 mg, max 2 mg) IV**, doubling the dose every 5 min until chest is clear and heart rate >80; then an atropine infusion (10–20% of the loading dose per hour) titrated to effect.
4. Oxime early, before ageing: **pralidoxime 25–30 mg/kg (max 2 g) IV over 30 min**, then infusion **10–20 mg/kg/h IV** — per poison centre advice; benefit is greatest within the first hours.
5. Seizures / severe agitation: **diazepam 0.15–0.2 mg/kg (max 10 mg) IV** or **lorazepam 0.1 mg/kg (max 4 mg) IV** — benzodiazepines are also neuroprotective in OP poisoning; avoid phenytoin.
6. Hypotension: **0.9% saline 10 mL/kg IV** boluses and vasoactive support as needed; correct hypoxia before treating bradycardia with more atropine alone.
7. Activated charcoal **1 g/kg (max 50 g) PO/NG** only within 1 h and only with a protected airway, on poison centre advice.
8. Continue atropine infusion with daily review — premature weaning causes relapse of secretions; watch for intermediate syndrome weakness for at least 96 h.`,
    escalation: `PICU for any symptomatic OP poisoning — respiratory support, atropine infusion and seizure risk mandate critical care.
Early poison centre / toxicology involvement for oxime duration, atropine weaning and intermediate syndrome planning.
Prolonged ventilation planning if intermediate syndrome or OP-induced delayed neuropathy develops; physiotherapy and nutrition support.
Psychiatry and safeguarding assessment after medical clearance for deliberate ingestion.`,
    pitfalls: `• Under-dosing atropine or stopping at pupil dilation — the endpoint is a clear chest and adequate perfusion; total doses can be very large
• Using succinylcholine for intubation and causing hours of paralysis
• Giving pralidoxime as a rapid bolus (laryngospasm / muscle rigidity) or withholding it for cholinesterase results
• Missing the intermediate syndrome — weakness and ventilatory failure 1–4 days later in a child who seemed to recover
• Secondary contamination of staff from clothing / skin`,
    sources: `Eddleston M, Buckley NA, Eyer P, Dawson AH. Management of acute organophosphorus pesticide poisoning. Lancet. 2008;371(9612):597-607. DOI: 10.1016/S0140-6736(07)61202-1. PMID: 17706760.
Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023.`
  },
  "co-methemoglobinemia": {
    presentation: `Carbon monoxide: headache, dizziness, confusion, syncope, seizures, coma; whole households / co-sleeping families affected together (faulty heaters, generators, shisha). Cherry-red skin is rare and unreliable.
Methaemoglobinaemia: cyanosis unresponsive to oxygen, chocolate-brown blood, low SpO₂ with a normal PaO₂ (the saturation gap) — after oxidant drugs (local anaesthetics, dapsone, nitrites), well water nitrates in infants, or aniline dyes.
Both impair oxygen delivery while standard pulse oximetry misleads: it reads carboxyhaemoglobin as oxyhaemoglobin and plateaus around 85% in significant MetHb.`,
    differentials: `• Cyanotic congenital heart disease / pulmonary cause of hypoxaemia
• Sulfhaemoglobinaemia — does not respond to methylene blue
• Sepsis / shock causing altered consciousness after CO exposure
• Other poisoning causing coma (opioids, sedatives)
• Haemoglobin M / congenital methaemoglobinaemia in chronic mild cyanosis`,
    investigations: `Co-oximetry on blood gas is mandatory — request carboxyhaemoglobin and methaemoglobin fractions explicitly; standard calculated saturations are meaningless.
CO: lactate, troponin, ECG (ischaemia), CK, glucose; consider CT head if focal signs persist.
MetHb: level as percentage, FBC (haemolysis), G6PD status if known / send sample before methylene blue where possible.
Compare SpO₂ with co-oximeter SaO₂ — the gap is the diagnostic clue.
Exposure history for the whole family; check co-residents and involve environmental / civil defence services for the source.`,
    treatment: `1. ABCDE. CO poisoning: **100% oxygen via non-rebreather mask** (or FiO₂ 1.0 if intubated) immediately and continuously — this shortens carboxyhaemoglobin half-life from ~4–6 h in air to under 1 h.
2. Continue high-flow O₂ until asymptomatic and carboxyhaemoglobin normalised (<3–5%); monitor ECG and neurology.
3. Hyperbaric oxygen: discuss with the poison centre / hyperbaric unit for coma, seizures, cardiac ischaemia, severe acidosis, pregnancy, or very high carboxyhaemoglobin — indications are qualitative and centre-dependent; do not delay 100% O₂ or transfer stabilisation for it.
4. MetHb — remove the oxidant cause. Treat if symptomatic or MetHb >30% (>10–20% if anaemic / cardiorespiratory disease): **methylene blue 1–2 mg/kg IV over 5 min** (1% solution, 0.1–0.2 mL/kg); expect response within 30–60 min; a second dose **1 mg/kg IV** may be given.
5. Methylene blue cautions: ineffective and haemolytic in G6PD deficiency — use high-dose ascorbic acid / supportive care and specialist advice instead; it is itself an oxidant at high doses and interacts with serotonergic drugs.
6. Alternative if methylene blue is contraindicated or unavailable: tolonium chloride (toluidine blue) per toxicology advice; exchange transfusion for life-threatening refractory cases in small infants.
7. Supportive care: transfuse if haemolysis / anaemia compromises oxygen delivery; treat seizures with benzodiazepines.
8. Recheck MetHb levels — rebound occurs with long-acting oxidants (e.g. dapsone), requiring repeat dosing / observation.`,
    escalation: `PICU for coma, seizures, ischaemia, severe acidosis, or MetHb >30% / symptomatic at any level.
Poison centre involvement for all significant cases — hyperbaric decisions, methylene blue alternatives and rebound planning.
Hyperbaric centre transfer for selected CO cases as advised; screen and treat affected family members.
Haematology advice for G6PD-deficient or congenital cases.`,
    pitfalls: `• Reassurance from a normal SpO₂ in CO poisoning — pulse oximetry cannot distinguish carboxyhaemoglobin
• Treating cyanosis with escalating FiO₂ while missing the saturation gap of methaemoglobinaemia
• Giving methylene blue in G6PD deficiency — haemolysis without benefit
• Stopping O₂ in CO poisoning as soon as the child looks better, before carboxyhaemoglobin has cleared
• Missing rebound methaemoglobinaemia from long-acting oxidants after a good initial response`,
    sources: `Weaver LK. Carbon monoxide poisoning. N Engl J Med. 2009.
Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023. (methaemoglobinaemia section).`
  },
  "cyanide-poisoning": {
    presentation: `Suspect in smoke inhalation from enclosed fires (burning plastics / furnishings) with soot in the airway, altered consciousness and severe lactic acidosis out of proportion to burns.
Other sources: industrial exposure, nitroprusside infusion (prolonged / high dose), cyanogenic foods / compounds, deliberate ingestion.
Signs: rapid collapse, seizures, coma, cardiovascular instability, bitter-almond odour (unreliably detected). Lactate >8–10 mmol/L in a fire victim is a strong pointer.
Cyanide blocks cellular oxygen use — venous blood stays red, tissues cannot extract oxygen. Treat on suspicion; do not wait for levels.`,
    differentials: `• Carbon monoxide poisoning — frequently coexists in smoke inhalation
• Methaemoglobinaemia causing refractory cyanosis
• Septic / cardiogenic shock with lactic acidosis
• Metformin / salicylate toxicity causing severe lactic acidosis
• Hydrogen sulfide exposure — similar cellular asphyxiant, sewer / industrial settings`,
    investigations: `Blood gas with lactate (serial), co-oximetry for carboxyhaemoglobin and methaemoglobin in every fire victim.
U&E, glucose, CK, troponin, ECG; blood cyanide level if available — result returns far too late to guide treatment.
Assess burn injury, inhalation injury (bronchoscopy where indicated) and trauma alongside the toxicology.
High anion gap metabolic acidosis with high lactate and normal / high mixed venous saturation supports the diagnosis.
Involve the poison centre immediately on suspicion.`,
    treatment: `1. Remove from exposure, staff safety, ABCDE with **100% oxygen** — high-flow O₂ is itself part of antidote therapy.
2. Antidote of choice, especially with smoke inhalation: **hydroxocobalamin 70 mg/kg (max 5 g) IV over 15 min**; a second dose may be given for severe / persistent toxicity per poison centre advice. Expect harmless red urine and skin, and interference with colorimetric lab assays and co-oximetry — draw bloods first if it does not delay the dose.
3. Adjunct: **sodium thiosulfate 25% 1.65 mL/kg (max 50 mL) IV** — safe in smoke inhalation and commonly given with hydroxocobalamin.
4. AVOID nitrite-based antidotes (amyl nitrite / sodium nitrite) in smoke inhalation or coexisting CO poisoning — induced methaemoglobinaemia further destroys oxygen-carrying capacity.
5. Hypotension: **0.9% saline 10–20 mL/kg IV** boluses and early vasoactive support (adrenaline / noradrenaline infusion) titrated to perfusion.
6. Seizures: **lorazepam 0.1 mg/kg (max 4 mg) IV**; correct severe acidosis as part of shock management.
7. Intubate early for coma, airway burns or refractory shock; anticipate a difficult course if combined CO + cyanide toxicity.
8. Nitroprusside-related toxicity: stop the infusion, give hydroxocobalamin as above; prevent by limiting dose / duration and co-infusing thiosulfate per local policy.`,
    escalation: `PICU for all suspected cyanide poisoning — antidote, ventilation and vasoactive support are critical care therapies.
Burns centre co-referral for fire victims; hyperbaric discussion only via poison centre and only if it does not delay antidote / resuscitation (CO co-toxicity).
Repeat lactate and gas trend guides response; persistent severe lactic acidosis after antidote prompts re-dosing discussion with toxicology.
ECMO discussion for refractory cardiogenic shock from combined smoke-inhalation toxicity.`,
    pitfalls: `• Waiting for a cyanide level — treatment is clinical and time-critical
• Using nitrite antidotes in a fire victim with carbon monoxide poisoning
• Attributing a lactate of 10 mmol/L in a fire victim to burns / hypovolaemia alone
• Delaying hydroxocobalamin because of its red discolouration or lab interference — warn the lab instead
• Forgetting nitroprusside as a cyanide source in your own PICU patient`,
    sources: `Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023. (cyanide section).
Baud FJ, Barriot P, Toffis V, et al. Elevated blood cyanide concentrations in victims of smoke inhalation. N Engl J Med. 1991;325(25):1761-1766. PMID: 1944484.`
  },
  "serotonin-nms": {
    presentation: `Serotonin syndrome: rapid onset (hours) after starting / increasing a serotonergic drug or an interaction (SSRI + linezolid, tramadol, MAOI, ondansetron combinations) — triad of mental state change, autonomic hyperactivity and neuromuscular excitation.
Hunter criteria: clonus (spontaneous, inducible or ocular), hyperreflexia (legs > arms), tremor, hypertonia, temperature >38 °C, agitation, diaphoresis.
NMS: slow onset (days) after dopamine blockade (antipsychotics, metoclopramide) or dopamine withdrawal — lead-pipe rigidity, bradyreflexia, mutism, fever, very high CK.
Both kill by hyperthermia and rhabdomyolysis — temperature control and sedation are the treatment core.`,
    differentials: `• Serotonin syndrome vs NMS — the key distinction (see treatment step 2)
• Malignant hyperthermia — anaesthetic trigger, intraoperative / immediate postoperative
• Anticholinergic toxicity — dry skin, absent bowel sounds, no clonus
• Sepsis / meningoencephalitis with fever and rigidity
• Sympathomimetic poisoning (cocaine / amphetamines)
• Thyroid storm; dystonic reaction / oculogyric crisis (no fever, normal reflexes)`,
    investigations: `Bedside: core temperature (continuous), ECG, glucose, focused neuro exam — clonus, reflexes, tone, pupils, bowel sounds, skin (wet vs dry).
Labs: CK (serial), U&E, creatinine, LFT, coagulation, blood gas, lactate, FBC; urinalysis for myoglobin.
Full drug reconciliation — prescribed, over-the-counter, herbal (St John wort) and recreational; ask specifically about recent changes and combinations.
CT head / LP only if infection or structural cause genuinely suspected, after temperature control is underway.
Involve the poison centre — both syndromes are clinical diagnoses; drug levels do not confirm them.`,
    treatment: `1. STOP the culprit drug(s) immediately — serotonergic agents in serotonin syndrome; dopamine blockers in NMS (and restart withdrawn dopaminergics in withdrawal-related NMS).
2. Differentiate: clonus + hyperreflexia + hyperactive bowel sounds + rapid onset = serotonin syndrome; lead-pipe rigidity + hyporeflexia + slow onset after antipsychotic = NMS. Treatment overlaps but antidotes differ.
3. ABCDE, continuous core temperature; aggressive sedation with benzodiazepines — **lorazepam 0.1 mg/kg (max 4 mg) IV** titrated, or diazepam infusion — sedation reduces muscle activity, heat generation and autonomic surge in both syndromes.
4. Aggressive cooling for temperature >39 °C: exposure, ice packs, cooled IV fluids and evaporative cooling; target <38.5 °C. Antipyretics do not work.
5. Fluids: **0.9% saline / balanced crystalloid 10–20 mL/kg IV** then titrate to urine output ≥1–2 mL/kg/h for rhabdomyolysis protection.
6. Serotonin syndrome antidote: **cyproheptadine 0.25 mg/kg (max 12 mg) PO/NG as a loading dose, then 0.25 mg/kg/day divided every 6 h** — oral only, crush tablets; benefit is adjunctive, never a substitute for sedation and cooling.
7. Severe hyperthermia / rigidity unresponsive to benzodiazepines: intubate and paralyse with a NON-depolarising agent (avoid succinylcholine — hyperkalaemia risk); avoid physical restraint, which worsens hyperthermia and lactic acidosis.
8. NMS-specific, on specialist advice: **dantrolene 1–2.5 mg/kg IV** repeated per response, and / or bromocriptine PO/NG dosed per toxicology / neurology advice; ECT is a last-resort specialist option in refractory NMS.
9. Avoid antipsychotics for agitation in serotonin syndrome, and avoid bromocriptine in serotonin syndrome (it is serotonergic). Treat hyperkalaemia and DIC complications as they arise.`,
    escalation: `PICU for temperature >39 °C, rigidity, reduced GCS, rhabdomyolysis, or need for paralysis / ventilation.
Nephrology for oliguric renal failure from rhabdomyolysis; haematology if DIC develops.
Psychiatry / neurology input before any future rechallenge with the culprit drug class; document allergy / intolerance clearly.
Serotonin syndrome usually resolves within 24 h of stopping the agent (longer for long half-life drugs such as fluoxetine); NMS evolves over days to weeks.`,
    pitfalls: `• Confusing the two syndromes and giving bromocriptine in serotonin syndrome or cyproheptadine alone in NMS
• Using physical restraints or antipsychotics for agitation — both worsen hyperthermia
• Relying on paracetamol for fever that is generated by muscle activity, not a raised set point
• Missing the culprit combination — a stable SSRI plus a new antibiotic (linezolid) or antiemetic
• Stopping at one normal CK — rhabdomyolysis and renal failure evolve over 24–72 h`,
    sources: `Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med. 2005.
Dunkley EJC, Isbister GK, Sibbritt D, Dawson AH, Whyte IM. The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. QJM. 2003.
Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist. 2011.`
  },
  "malignant-hyperthermia": {
    presentation: `Pharmacogenetic crisis triggered by volatile anaesthetic agents or succinylcholine in a susceptible child (RYR1 / CACNA1S variants) — usually intraoperative or early postoperative.
Earliest sign is unexplained rising end-tidal CO₂ despite increased ventilation, with tachycardia; masseter spasm after succinylcholine is a warning.
Hyperthermia is a LATE sign — do not wait for it. Progresses to rigidity, hyperkalaemia, arrhythmia, rhabdomyolysis, DIC and cardiac arrest.
Family history of anaesthetic deaths / MH, or personal history of exertional heat illness / rhabdomyolysis, raises suspicion.`,
    differentials: `• Inadequate anaesthesia / analgesia causing tachycardia and hypercapnia
• Sepsis presenting perioperatively
• Serotonin syndrome or neuroleptic malignant syndrome
• Thyroid storm; pheochromocytoma crisis
• Equipment failure — exhausted CO₂ absorber, ventilator malfunction mimicking rising EtCO₂`,
    investigations: `Bedside: continuous EtCO₂, core temperature, ECG; call for help and the MH cart immediately — investigations never precede dantrolene.
Labs: blood gas (mixed respiratory / metabolic acidosis), potassium, ionised calcium, CK (serial, peaks late), coagulation / DIC screen, LFT, renal function.
Urine colour / myoglobin; document peak temperature, EtCO₂ and total dantrolene dose.
After the crisis: referral for MH registry, genetic testing and in-vitro contracture testing per national pathway; counsel the family and issue an MH alert.
Check the anaesthetic machine / circuit as a differential only in parallel with treatment.`,
    treatment: `1. STOP the trigger: discontinue volatile agents, do not give further succinylcholine, change to total IV anaesthesia, hyperventilate with **100% oxygen at high fresh gas flows**, insert activated charcoal filters / change circuit per MH protocol.
2. Call for help, declare MH, contact the national MH hotline / on-call service early for real-time advice.
3. Dantrolene immediately: **dantrolene 2.5 mg/kg IV** as fast as possible, repeated every 10–15 min titrated to falling EtCO₂, heart rate and rigidity — total requirement may exceed **10 mg/kg**; do not stop early because the first dose seems ineffective.
4. Active cooling if temperature >38.5 °C: cold IV fluids, ice packs, surface cooling — STOP at 38.5 °C to avoid overshoot.
5. Treat hyperkalaemia: **calcium gluconate 10% 0.5 mL/kg (max 20 mL) IV** for ECG changes, **insulin 0.1 units/kg IV with dextrose 0.5 g/kg**, and sodium bicarbonate per gas / potassium.
6. Acidosis and arrhythmias: sodium bicarbonate **1–2 mmol/kg IV** for severe metabolic acidosis; treat arrhythmias per PALS but AVOID calcium channel blockers with dantrolene (hyperkalaemia / myocardial depression interaction).
7. Protect kidneys: aggressive fluids to urine output ≥2 mL/kg/h; forced alkaline diuresis per MH protocol advice.
8. After stabilisation: dantrolene maintenance **1 mg/kg IV every 4–6 h** (or infusion per protocol) for at least 24 h — recrudescence occurs in ~25% of cases.
9. Admit to PICU, continue monitoring EtCO₂, temperature, potassium and CK for 24–48 h.`,
    escalation: `Immediate senior anaesthetist + PICU involvement; MH is a team emergency — allocate a dedicated team member to reconstituting dantrolene (it is slow to mix).
MH hotline / national MH unit advice for refractory cases, recrudescence and family follow-up pathway.
Nephrology for rhabdomyolysis renal failure; haematology for DIC.
All susceptible families: registry registration, alert documentation, and trigger-free anaesthetic plan for future procedures.`,
    pitfalls: `• Waiting for fever before treating — hyperthermia is late; rising EtCO₂ is the trigger to act
• Stopping dantrolene after one dose because rigidity persists — keep dosing to clinical endpoints
• Giving verapamil / diltiazem for arrhythmia alongside dantrolene
• Re-exposing the child to triggers at the next anaesthetic because the event was not documented / alerted
• Missing recrudescence in the first 24 h after apparent resolution`,
    sources: `Malignant Hyperthermia Association of the United States (MHAUS). Emergency treatment of malignant hyperthermia: MHAUS treatment protocol and hotline guidance. MHAUS (mhaus.org).
Glahn KPE, Ellis FR, Halsall PJ, et al. Recognizing and treating malignant hyperthermia. Br J Anaesth. 2010.`
  },
  "transfusion-reactions": {
    presentation: `Any new symptom during or within 24 h of transfusion is a reaction until proven otherwise — STOP the transfusion first, diagnose second.
Acute haemolytic (ABO incompatibility): fever, flank / infusion-site pain, hypotension, dark urine, DIC — can be fatal within minutes.
Febrile non-haemolytic: fever / rigors without haemolysis. Allergic: urticaria to full anaphylaxis with bronchospasm and hypotension.
TRALI: acute hypoxaemia with bilateral infiltrates within 6 h, WITHOUT fluid overload. TACO: overload — hypertension, raised JVP, pulmonary oedema, typically in cardiac / renal patients or rapid transfusion.`,
    differentials: `• TRALI vs TACO — the central distinction in post-transfusion breathlessness (see treatment step 6)
• Sepsis / bacterial contamination of the unit — high fever, rigors, shock (especially platelets stored at room temperature)
• Underlying disease progression (ARDS, pneumonia, cardiac failure) coincident with transfusion
• Anaphylaxis from a drug given at the same time as the transfusion
• Haemolysis from the underlying disease (e.g. sickle cell hyperhaemolysis) rather than the unit`,
    investigations: `Clerical check FIRST: patient identity, unit label, compatibility form — most fatal haemolytic reactions are identification errors.
Return the unit and giving set to the blood bank; do NOT discard them.
Labs: FBC, repeat group and crossmatch, direct antiglobulin test (DAT), LDH, bilirubin, haptoglobin, plasma free haemoglobin, U&E, coagulation / DIC screen, blood gas.
Chest X-ray and BNP / echo help separate TRALI (normal filling pressures) from TACO (raised); strict fluid balance review.
Cultures from patient and unit if bacterial contamination suspected; report every significant reaction to the blood bank / haemovigilance system.`,
    treatment: `1. STOP the transfusion immediately. Keep IV access with **0.9% saline through NEW giving set**; ABCDE and call for senior help.
2. Clerical check at the bedside and inform the blood bank urgently — another patient may be at risk from a paired / swapped unit.
3. Acute haemolytic reaction: aggressive fluids **0.9% saline 10–20 mL/kg IV** to maintain urine output ≥1–2 mL/kg/h, treat DIC / hyperkalaemia, PICU and haematology involvement; vasopressors for refractory shock.
4. Anaphylaxis: **adrenaline 0.01 mg/kg (max 0.5 mg) IM** immediately, repeat every 5 min as needed; antihistamine and steroids are adjuncts only, never substitutes.
5. Febrile non-haemolytic / mild allergic: **paracetamol 15 mg/kg (max 1 g) PO/IV** and / or antihistamine per blood bank advice; transfusion may restart ONLY if the blood bank confirms a minor reaction and symptoms fully settle — otherwise the unit stays stopped.
6. Breathlessness: TACO — sit up, oxygen, **furosemide 0.5–1 mg/kg (max 40 mg) IV**, slow / stop further fluids. TRALI — oxygen and ventilatory support (lung-protective, CPAP / intubation as needed); diuretics do NOT help TRALI and may harm.
7. Bacterial contamination: stop unit, cultures, and start broad-spectrum **antibiotics per sepsis pathway** immediately with PICU support.
8. Document fully, complete the haemovigilance report, and inform the family honestly — duty of candour applies to transfusion errors.`,
    escalation: `PICU for haemolytic reaction, anaphylaxis, TRALI, significant TACO, or any reaction with hypotension / hypoxaemia.
Haematology / transfusion consultant advice for haemolysis work-up, future transfusion strategy (washed / phenotyped products), and IgA deficiency in recurrent anaphylactic reactions.
TRALI may need full PARDS management including ventilation escalation; TACO with cardiac disease needs cardiology input.
Blood bank leads the laboratory investigation and any look-back to other recipients.`,
    pitfalls: `• Restarting or completing the unit while symptoms are assessed — the first action is always STOP
• Throwing away the unit / giving set before the blood bank investigates
• Treating TRALI with furosemide, or TACO with escalating ventilation alone — opposite physiology, opposite treatment
• Missing the second patient in a unit-swap clerical error
• Attributing fever during transfusion to the underlying illness without a clerical check`,
    sources: `Tinegate H, Birchall J, Stearn A, et al. Guideline on the investigation and management of acute transfusion reactions. Prepared by the BCSH Blood Transfusion Task Force. Br J Haematol. 2012.
National Institute for Health and Care Excellence. Blood transfusion. NICE guideline NG24. 2015.
Serious Hazards of Transfusion (SHOT). Annual SHOT Reports. SHOT, United Kingdom.`
  }
});
