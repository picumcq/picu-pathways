/* PICU Pathways — Phase 2 content: Cardiovascular */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "undifferentiated-shock": {
    presentation: `Shock is inadequate tissue perfusion and oxygen delivery — the cause may not be obvious at presentation.
Signs: tachycardia, prolonged capillary refill **> 2 s**, mottled or cool peripheries, weak pulses, altered mental state, oliguria, metabolic acidosis with raised lactate.
Hypotension is a LATE sign in children — a normal blood pressure does not exclude shock.
Classify by examination: cold shock (narrow pulse pressure, cool) vs warm shock (bounding pulses, wide pulse pressure, flash refill).
ABCDE first: do not delay resuscitation to complete the diagnostic work-up.`,
    differentials: `• Septic shock — the most common cause in PICU
• Hypovolaemia — haemorrhage, GI losses, burns, third-space losses
• Cardiogenic — myocarditis, cardiomyopathy, post-operative low cardiac output, arrhythmia
• Obstructive — tamponade, tension pneumothorax, massive pulmonary embolism
• Distributive — anaphylaxis, spinal injury (neurogenic), adrenal crisis
• Duct-dependent systemic circulation in the neonate (coarctation, hypoplastic left heart)`,
    investigations: `Bedside: continuous ECG, SpO₂, BP (correct cuff size), capillary refill, core–peripheral temperature gap, glucose.
Point-of-care gas with lactate — **lactate ≥ 2 mmol/L** abnormal, **≥ 4 mmol/L** severe; trend matters more than one value.
Labs: FBC, U&E, LFT, coagulation, CRP, blood culture, cross-match, troponin/BNP if cardiac cause suspected.
Bedside echocardiography / IVC and cardiac ultrasound — single most useful test to phenotype shock.
ECG and CXR; consider CT or surgical review if an occult source (abdomen, bleeding) is suspected.`,
    treatment: `1. High-flow oxygen, two large-bore IV or IO access, continuous monitoring; treat hypoglycaemia.
2. Fluid bolus **10–20 mL/kg** balanced crystalloid (max per bolus per local policy), reassess after each bolus — stop if hepatomegaly, crackles or worsening oxygen requirement.
3. If fluid-refractory, start vasoactive support — do not delay for central access; peripheral or IO infusion is acceptable initially.
4. **Epinephrine 0.05–0.3 mcg/kg/min** infusion for cold shock; **norepinephrine 0.05–0.3 mcg/kg/min** for warm shock, titrated to perfusion and age-appropriate MAP.
5. Give broad-spectrum antibiotics within 1 hour if sepsis is possible, after blood cultures if this does not delay them.
6. Correct hypocalcaemia, hypokalaemia and hypoglycaemia — all worsen myocardial performance.
7. Reassess phenotype with echo and escalate early (see Escalation) if perfusion does not improve.`,
    escalation: `Escalate to PICU consultant and senior help at recognition — shock in a child deteriorates fast.
Fluid-refractory or catecholamine-dependent shock → PICU admission, arterial and central access, consider intubation with a haemodynamically careful induction.
Obstructive cause → immediate definitive procedure (pericardiocentesis, chest drain) and theatre / surgical involvement.
Refractory cardiogenic or septic shock → discuss early with an ECMO centre before multi-organ failure is established.`,
    pitfalls: `• Waiting for hypotension before treating shock — it is a pre-terminal sign in children
• Repeated fluid boluses without reassessment in cardiogenic shock or myocarditis
• Delaying vasoactives until central access is obtained
• Missing obstructive causes — always check for tamponade and tension pneumothorax in the deteriorating ventilated child
• Missing the duct-dependent neonate: check pre- and post-ductal saturations and femoral pulses`,
    sources: `Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844..
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..`
  },
  "septic-shock": {
    presentation: `Septic shock is the cardiovascular-dysfunction subset of sepsis — infection with life-threatening organ dysfunction (the Phoenix framework, adopted by the Surviving Sepsis Campaign Children 2026 update): perfusion failure despite fluid, or a vasoactive requirement.
Cold shock (more common in younger children): cool mottled peripheries, capillary refill **> 2 s**, weak pulses, narrow pulse pressure.
Warm shock: bounding pulses, flash refill, wide pulse pressure, warm peripheries — easily missed as "well perfused".
Red flags: altered consciousness, lactate **≥ 4 mmol/L**, refractory hypotension, purpuric rash (meningococcal disease).
ABCDE, sepsis-6 style bundle and senior help from the first minute.`,
    differentials: `• Hypovolaemic shock — dehydration, haemorrhage, capillary leak without infection
• Cardiogenic shock / myocarditis — sepsis and myocarditis can coexist
• Anaphylaxis — exposure history, urticaria, bronchospasm
• Adrenal crisis — refractory shock, hyponatraemia, hyperkalaemia, hypoglycaemia; consider in steroid-dependent children
• Duct-dependent lesion or obstructive shock in the neonate
• Toxic shock syndrome — rash, mucosal changes, profound vasodilatation`,
    investigations: `Blood culture before antibiotics (do not delay antibiotics **> 45 min** for investigations), lactate, gas, glucose.
FBC, U&E, LFT, coagulation, CRP/procalcitonin per local policy, group and save / cross-match.
Source hunt: urinalysis and culture, CXR, LP when stable, wound / line review, imaging as indicated.
Bedside echo to phenotype (vasodilated vs myocardial dysfunction) and guide vasoactive choice.
Serial lactate and, if a central line is in the superior vena cava, ScvO₂ — target **ScvO₂ ≥ 70%**.
Reassess fluid responsiveness and overload signs after every bolus.`,
    treatment: `1. Oxygen, IV/IO access × 2, monitoring; measure lactate early (a strong recommendation in SSC 2026) and take blood cultures before antibiotics if this causes no delay; antibiotics within **1 hour** of recognition.
2. Fluid boluses **10–20 mL/kg** balanced crystalloid, reassessing after each; up to **40–60 mL/kg in the first hour** where intensive care is available and there are no signs of overload.
3. Fluid-refractory shock → start vasoactive infusion peripherally or via IO while central access is secured.
4. Cold shock: **epinephrine 0.05–0.3 mcg/kg/min**. Warm shock: **norepinephrine 0.05–0.3 mcg/kg/min**. Titrate to perfusion, capillary refill and MAP.
5. Catecholamine-resistant shock: **hydrocortisone** stress dose (approximately **50–75 mg/m²/day** divided 6-hourly) is widely used — SSC 2026 found insufficient evidence to recommend for or against it in refractory shock; give it where adrenal insufficiency is suspected.
6. Correct glucose, ionised calcium and potassium; transfuse if haemoglobin is low with ongoing poor oxygen delivery per local threshold.
7. Source control early — drain collections, remove infected lines, surgical review where indicated.`,
    escalation: `Any child needing vasoactives → PICU; inform the consultant at recognition, not after deterioration.
Fluid- and catecholamine-refractory shock → add a second agent (e.g. vasopressin or milrinone per phenotype and local policy), arterial line, echo / POCUS-guided management (SSC 2026 conditionally supports POCUS-guided resuscitation).
Consider intubation and ventilation to reduce work of breathing and oxygen consumption — use a cautious induction with vasoactives running.
Refractory shock with worsening lactate / multi-organ failure → early ECMO centre discussion (septic shock is an accepted ECLS indication in children).
Begin individualised rehabilitation during the acute illness, and arrange post-discharge assessment for post-sepsis sequelae (new SSC 2026 recommendations).`,
    pitfalls: `• Antibiotics delayed by imaging, LP or line insertion
• Fluid overload from un-reassessed boluses — hepatomegaly and crackles are stop signs
• Treating warm shock as "well" because peripheries feel warm
• Missing meningococcal disease or a surgical source (necrotising soft tissue infection, perforated viscus)
• No stress-dose steroid considered in catecholamine-resistant shock or known adrenal suppression
• Routine procalcitonin-guided antibiotic de-escalation — SSC 2026 advises against it where antimicrobial stewardship programmes are in place`,
    sources: `Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844..
National Institute for Health and Care Excellence. Sepsis: recognition, diagnosis and early management. NICE Guideline NG51. 2016 (updated).`
  },
  "cardiogenic-shock": {
    presentation: `Pump failure: poor perfusion with signs of congestion — the child who gets worse with fluid.
Signs: tachycardia, gallop rhythm, hepatomegaly, raised JVP (older child), pulmonary oedema, cool peripheries, narrow pulse pressure.
Myocarditis often follows a viral illness: disproportionate tachycardia, chest pain, arrhythmias, low-voltage ECG, raised troponin.
Cardiomyopathy may present insidiously with failure to thrive, sweating with feeds and recurrent "chest infections".
ABCDE; sit up if in pulmonary oedema and not hypotensive; involve cardiology early.`,
    differentials: `• Viral myocarditis — most common acute cause
• Dilated / hypertrophic cardiomyopathy, including metabolic and neuromuscular causes
• Tachyarrhythmia-induced dysfunction (SVT, ectopic atrial tachycardia) or complete heart block
• Congenital lesions: ALCAPA (ischaemic ECG in an infant), severe coarctation, critical aortic stenosis
• Pericardial tamponade — muffled sounds, pulsus paradoxus, enlarged cardiac silhouette
• Sepsis with myocardial depression; severe anaemia; thyrotoxicosis`,
    investigations: `ECG — low voltage, ST changes, ischaemic pattern (ALCAPA), arrhythmia.
CXR — cardiomegaly, pulmonary oedema, pleural effusions.
Labs: troponin, BNP / NT-proBNP, lactate, gas, FBC, U&E, LFT, viral studies per cardiology.
**Urgent echocardiography** — function, effusion, coronary origins, structural lesions; this defines management.
Continuous ECG monitoring — myocarditis carries a high arrhythmia and arrest risk.
Cardiac MRI and biopsy only after stabilisation, directed by cardiology.`,
    treatment: `1. Oxygen to saturations; avoid fluid boluses — if hypovolaemia is genuinely suspected, use cautious **5–10 mL/kg** aliquots with reassessment.
2. Reduce afterload and support contractility: **milrinone 0.33–0.75 mcg/kg/min** infusion (no loading dose in shock; reduce dose in renal impairment).
3. Hypotension: add **epinephrine 0.02–0.1 mcg/kg/min** (low-dose inotropy) or norepinephrine per echo phenotype and cardiology advice.
4. Diurese pulmonary oedema: **furosemide 0.5–1 mg/kg IV** (max **40 mg** per dose) once perfusion allows.
5. Treat arrhythmias promptly (see SVT / bradycardia pathways) — rhythm may be the primary problem.
6. Non-invasive ventilation for pulmonary oedema if tolerated; intubate cautiously — positive pressure and induction agents can precipitate collapse, have vasoactives running first.`,
    escalation: `All cardiogenic shock → PICU with cardiology co-management.
Worsening lactate, refractory arrhythmia or escalating inotropes → discuss mechanical support early: VA-ECMO is the standard bridge to recovery in fulminant myocarditis.
Tamponade → immediate pericardiocentesis / surgical drainage.
Do not transport an unstable child for imaging before an echo and a support plan are in place.`,
    pitfalls: `• Standard sepsis-style fluid resuscitation worsening pulmonary oedema
• Milrinone loading dose causing profound hypotension — omit the bolus in shock
• Missing ALCAPA in an infant with "cardiomyopathy" and an ischaemic ECG
• Missing incessant tachyarrhythmia as the cause rather than the consequence
• Beta-blockers or calcium-channel blockers given for rate control in decompensated failure`,
    sources: `Law YM et al. Diagnosis and Management of Myocarditis in Children: A Scientific Statement From the American Heart Association. Circulation. 2021;144:e123-e135. DOI: 10.1161/CIR.0000000000001001. PMID: 34229446.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..
Extracorporeal Life Support Organization. ELSO Red Book. 6th ed.`
  },
  "postop-lcos": {
    presentation: `Low cardiac output syndrome: predictable nadir **6–18 hours** after cardiopulmonary bypass in neonates and infants.
Signs: tachycardia, poor perfusion, capillary refill **> 2 s**, oliguria **< 1 mL/kg/h**, rising lactate, metabolic acidosis, low mixed venous saturation.
Risk is highest after long bypass / cross-clamp times, neonatal repairs (arterial switch, Norwood, TAPVC) and residual lesions.
Often preceded by rising filling pressures with falling blood pressure and narrowing pulse pressure.
Continuous arterial, central venous and (where placed) left atrial monitoring is the early-warning system.`,
    differentials: `• Residual or undiagnosed structural lesion — the first thing to exclude with echo
• Cardiac tamponade — including late tamponade after drain removal
• Arrhythmia — JET, heart block, loss of AV synchrony after VSD / AVSD repair
• Hypovolaemia / bleeding — check drains, haemoglobin and coagulation
• Pulmonary hypertensive crisis in at-risk lesions
• Sepsis (later), adrenal insufficiency, hypothyroidism in trisomy 21`,
    investigations: `Continuous trends: arterial BP, CVP, heart rate/rhythm, urine output, core–peripheral temperature gap.
Serial gases with lactate and ScvO₂ / SvO₂ — target venous saturation **≥ 70%** (single-ventricle targets differ, see below).
**Echocardiography** for any unexplained LCOS — function, effusion, residual shunt or obstruction, coronary flow.
ECG / rhythm review and pacing-wire check; CXR for effusion, collapse and line position.
FBC, coagulation, U&E, ionised calcium, magnesium, glucose; drain volumes charted hourly.`,
    treatment: `1. Optimise preload cautiously: small **5–10 mL/kg** aliquots guided by filling pressures and echo — overfilling a post-bypass ventricle worsens output.
2. First-line inodilator: **milrinone 0.33–0.75 mcg/kg/min** (started in theatre or on arrival; no bolus if hypotensive).
3. Add low-dose **epinephrine 0.02–0.05 mcg/kg/min** for hypotension or poor contractility; norepinephrine if vasodilatation predominates.
4. Correct the milieu: ionised calcium, **magnesium**, potassium and glucose in range; keep haemoglobin per lesion-specific target.
5. Reduce oxygen consumption: adequate sedation, treat fever, consider neuromuscular blockade in severe LCOS.
6. Restore AV synchrony with pacing wires if rhythm is the problem (see JET pathway).
7. Single-ventricle (post-Norwood) physiology: target saturations **75–85%**, avoid hyperoxia and hyperventilation, which steal systemic output.`,
    escalation: `Rising lactate or escalating support despite the above → consultant cardiac intensivist and surgeon review; re-image for a residual lesion.
Consider delayed sternal closure / reopening the chest for tamponade physiology or to improve compliance.
Failure to separate from support or refractory LCOS → ECMO discussion early — post-cardiotomy ECLS outcomes are best before end-organ injury.
Any sudden deterioration: call for help, open the chest if tamponade is suspected and the team is trained — do not wait for imaging.`,
    pitfalls: `• Attributing LCOS to "just post-bypass" and missing a residual lesion or tamponade
• Chasing blood pressure with fluid in a ventricle that needs inodilatation, not volume
• Ignoring the 6–18 hour nadir — staffing and vigilance should peak then, not on arrival
• Uncorrected hypocalcaemia or hypomagnesaemia blunting inotrope response
• Hyperoxia and aggressive hyperventilation in single-ventricle physiology causing systemic steal`,
    sources: `Hoffman TM et al. Efficacy and safety of milrinone in preventing low cardiac output syndrome in infants and children after corrective surgery for congenital heart disease (PRIMACORP). Circulation. 2003;107:996-1002. DOI: 10.1161/01.CIR.0000051365.81920.28. PMID: 12600913.
Extracorporeal Life Support Organization. ELSO Red Book. 6th ed. — post-cardiotomy ECLS.`
  },
  "postop-jet": {
    presentation: `Junctional ectopic tachycardia: narrow-complex tachycardia, typically **170–260 bpm**, with AV dissociation or retrograde P waves, usually within the first **24–72 h** after congenital heart surgery.
Commonest after Tetralogy of Fallot, AVSD, VSD and arterial switch repairs.
Loss of AV synchrony plus rapid rate can drop cardiac output sharply, especially in an already low-output ventricle.
Other post-operative arrhythmias: complete heart block, SVT, atrial flutter, sinus node dysfunction.
Continuous ECG with a printed rhythm strip (and atrial wire electrogram where wires are present) makes the diagnosis.`,
    differentials: `• JET — AV dissociation, rate often gradually "warming up" and "cooling down"
• SVT (re-entrant) — abrupt onset/offset, usually responds to adenosine with termination
• Atrial flutter / ectopic atrial tachycardia — atrial wires or adenosine unmasking flutter waves help
• Sinus tachycardia — pain, fever, hypovolaemia, inadequate sedation; P wave before every QRS
• Ventricular tachycardia — wide complex; treat as VT until proven otherwise
• Electrolyte disturbance (K⁺, Mg²⁺, Ca²⁺) and inotrope excess as drivers of any of the above`,
    investigations: `12-lead ECG and long rhythm strip; atrial electrogram via temporary pacing wires if present.
Gas and electrolytes: potassium, **magnesium**, ionised calcium — correct before blaming the rhythm.
Review the inotrope chart: catecholamine dose is a common driver; wean if haemodynamics allow.
Echo if output is compromised — exclude tamponade / residual lesion as the trigger.
Continuous ST and rhythm monitoring; document rate, AV relationship and response to each intervention.`,
    treatment: `1. Reduce drivers: treat fever, pain and agitation; minimise catecholamine infusions as far as output allows.
2. Correct electrolytes: keep **potassium ≥ 4 mmol/L** and **magnesium** in the high-normal range — **magnesium sulfate 25–50 mg/kg IV** (max **2 g**) over 30–60 min.
3. Active cooling to normothermia, or mild hypothermia to about **35–36 °C** per unit protocol, slows JET and buys control.
4. **Amiodarone 5 mg/kg IV** (max **300 mg**) over 30–60 min, followed by an infusion per local protocol — first-line drug for JET.
5. Alternatives / adjuncts per cardiology: **esmolol** infusion or procainamide; oral/IV beta-blockade once output is secure.
6. Overdrive or paired pacing via temporary wires to restore AV synchrony and suppress the junctional focus.
7. If the child is haemodynamically unstable from any tachyarrhythmia, do not delay synchronised cardioversion (see SVT pathway).`,
    escalation: `JET with low cardiac output → cardiac intensivist and cardiology / electrophysiology review the same hour.
Refractory JET → combination therapy, deeper cooling per protocol, and pacing strategies; consider ECMO only if output cannot be maintained.
Complete heart block persisting beyond **7–10 days** post-operatively → permanent pacemaker discussion with cardiology.
New arrhythmia with sudden deterioration → exclude tamponade and residual lesion with urgent echo.`,
    pitfalls: `• Treating JET as SVT and giving repeated adenosine — it does not terminate JET (it may only reveal AV dissociation)
• Escalating catecholamines for the low output that JET itself is causing
• Ignoring fever — even 38 °C can sustain the rhythm
• Amiodarone bolus given too fast, causing hypotension in a post-bypass ventricle
• Forgetting the pacing wires: check thresholds and the atrial electrogram before labelling a rhythm`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — tachyarrhythmia management.`
  },
  "chylothorax": {
    presentation: `Milky pleural effluent after cardiac surgery or central line insertion, typically appearing once enteral feeds (containing fat) are established.
Drain losses can be large: hypovolaemia, lymphopenia, hypogammaglobulinaemia, malnutrition and electrolyte disturbance follow.
Diagnosis is biochemical: pleural fluid **triglycerides > 1.1 mmol/L (100 mg/dL)** and lymphocyte predominance, with chylomicrons present.
Highest risk after arch surgery, Glenn / Fontan pathways, and with central venous thrombosis or raised venous pressures (Fontan physiology tolerates it badly).
Presents as rising drain output, persistent effusion, or respiratory compromise from re-accumulation.`,
    differentials: `• Simple post-operative pleural effusion / haemothorax — triglycerides low, not lymphocyte-rich
• Empyema — turbid fluid but neutrophil-predominant, culture-positive, child septic
• Transudate from high venous pressures (Fontan failure, SVC obstruction) without a duct leak
• Central venous thrombosis causing secondary chyle leak — image the veins
• Congenital chylothorax (neonatal, non-surgical) — e.g. lymphatic dysplasia, trisomy 21`,
    investigations: `Pleural fluid: triglycerides, cholesterol, cell count and differential, chylomicrons, culture, protein.
Bloods: FBC with lymphocyte count, immunoglobulins, albumin, U&E, fat-soluble vitamin status if prolonged.
Quantify drain losses in **mL/kg/day** — output **> 10 mL/kg/day** persisting beyond about a week predicts failure of conservative management.
CXR / ultrasound for effusion size and drain position; echo for venous pressures and Fontan pathway.
Venous imaging (ultrasound / CT venogram) if thrombosis or SVC obstruction is suspected.
Dietitian review from day one — losses are a nutritional emergency, not just a surgical one.`,
    treatment: `1. Drain the effusion if respiratory compromise; replace large losses and monitor electrolytes and albumin.
2. Stop enteral long-chain fat: switch to a **medium-chain triglyceride (MCT)** based feed, or fat-free feed, per dietitian plan.
3. If output remains high, stop enteral feeds entirely and start parenteral nutrition — gut rest is the most effective conservative step.
4. **Octreotide** infusion is commonly used to reduce chyle flow; dosing regimens vary widely between units — prescribe per local cardiac unit protocol and review response over 48–72 h.
5. Replace immunoglobulin and fat-soluble vitamins if losses are prolonged; monitor lymphopenia and infection risk.
6. Treat any central venous thrombosis (anticoagulation) and optimise venous pressures — a leak will not seal against high downstream pressure.
7. Reintroduce feeds gradually (MCT first) once output is minimal for 24–48 h, watching for recurrence.`,
    escalation: `High output persisting beyond **1–2 weeks** of maximal conservative therapy, or nutritional / immunological depletion → surgical referral for thoracic duct ligation or pleurodesis.
Fontan patients with chylothorax → urgent cardiology review; consider catheter study to find and treat a pressure problem or a ligatable lymphatic channel.
Recurrent effusion with respiratory failure → re-drain, ventilatory support, and lymphatic imaging (MR lymphangiography) at a specialist centre.
Any signs of sepsis in an immunoglobulin- and lymphocyte-depleted child → treat early and aggressively.`,
    pitfalls: `• Diagnosing on appearance alone — unfed chyle is serous, not milky; send triglycerides
• Continuing full-fat feeds while "waiting to see" — output will not fall
• Forgetting the hidden losses: lymphocytes, immunoglobulin, albumin, fat-soluble vitamins
• Missing central venous thrombosis as the treatable driver
• Prolonged conservative management in a Fontan patient whose venous pressures are the real problem`,
    sources: `Mery CM et al. Incidence and treatment of chylothorax after cardiac surgery in children: analysis of a large multi-institution database. J Thorac Cardiovasc Surg. 2014;147(2):678-686.e1. PMID: 24246545.
Note: no randomised guideline exists for post-operative chylothorax management; dietary, octreotide and surgical steps reflect the practice patterns documented in the above cohort and standard paediatric cardiac surgical practice — verify against local protocol.`
  },
  "svt": {
    presentation: `Supraventricular tachycardia: abrupt-onset regular narrow-complex tachycardia, usually **> 220 bpm** in infants and **> 180 bpm** in older children, with absent / abnormal P waves.
Infants present non-specifically: poor feeding, irritability, pallor, sweating — prolonged SVT causes heart failure.
Older children report palpitations, chest discomfort, dizziness; syncope is uncommon but serious.
Key distinction at the bedside: stable vs unstable (hypotension, altered consciousness, heart failure, chest pain).
Print a rhythm strip before, during and after every intervention — it is diagnostic gold later.`,
    differentials: `• Sinus tachycardia — gradual rate change, visible P waves, identifiable cause (fever, pain, hypovolaemia)
• Atrial flutter — sawtooth flutter waves, often 2:1 conduction; consider after atrial surgery
• Ectopic atrial tachycardia — abnormal P-wave axis, incessant, can cause cardiomyopathy
• JET in the post-operative child — AV dissociation rather than 1:1 retrograde conduction
• Ventricular tachycardia — any wide-complex tachycardia is VT until proven otherwise
• Pre-excited AF (WPW) — irregular wide complex; AV nodal blockers can be dangerous, seek cardiology help`,
    investigations: `Continuous ECG and a 12-lead during the episode if the child is stable; save rhythm strips.
Bloods: gas, electrolytes (K⁺, Mg²⁺, Ca²⁺), glucose; thyroid function and echo after conversion for first episodes.
Compare the post-conversion ECG with the tachycardia ECG — look for delta waves (WPW).
Echo for function (tachycardia-induced cardiomyopathy) and structural disease.
Adenosine response is itself diagnostic: termination suggests AV-node-dependent SVT; transient block unmasks flutter / atrial tachycardia.`,
    treatment: `1. ABCDE, monitoring, IV access. Unstable at any point → go straight to step 5.
2. Stable: vagal manoeuvres first — modified Valsalva in older children; ice-cold water to the face (diving reflex) in infants.
3. **Adenosine 0.1 mg/kg IV** (max **6 mg**) rapid push with fast flush, arm raised; record a continuous strip.
4. If no response: **adenosine 0.2 mg/kg IV** (max **12 mg**); a further dose and expert help if still in SVT.
5. Unstable: **synchronised cardioversion 0.5–1 J/kg** under sedation if it does not delay the shock; if unsuccessful, **2 J/kg**.
6. Recurrent / refractory: **amiodarone 5 mg/kg IV** (max **300 mg**) over 20–60 min, or procainamide or sotalol per cardiology (2025 AHA/AAP options for refractory SVT) — do not stack agents without electrophysiology advice.
7. After conversion: 12-lead ECG, correct electrolytes, cardiology review for prophylaxis and WPW risk assessment.`,
    escalation: `Any unstable SVT → resuscitation team and cardiology immediately.
Failure of two adenosine doses or immediate recurrence → cardiology / electrophysiology before further drug stacking.
SVT with heart failure or cardiomyopathy → PICU admission and urgent rhythm control.
Wide-complex or irregular pre-excited rhythms → specialist management; avoid AV nodal blockade in pre-excited AF.`,
    pitfalls: `• Adenosine given slowly or without a fast flush — it is metabolised in seconds and simply "fails"
• No rhythm strip recorded during adenosine — the diagnostic opportunity is lost
• Verapamil in infants — can cause cardiovascular collapse; not a paediatric SVT drug
• Treating sinus tachycardia from sepsis / hypovolaemia as SVT
• Sedating for cardioversion while the unstable child waits — shock first if sedation would delay`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — tachycardia with a pulse algorithm.`
  },
  "bradycardia-block": {
    presentation: `Bradycardia with poor perfusion is a pre-arrest state in children — the commonest cause is hypoxia, not primary cardiac disease.
PALS threshold for action: heart rate **< 60 bpm** with signs of poor perfusion despite adequate oxygenation and ventilation → start CPR.
Post-operative complete heart block follows VSD, AVSD and Tetralogy repairs; congenital complete block occurs with maternal anti-Ro antibodies.
Signs: hypotension, altered consciousness, poor capillary refill, cannon A waves and variable BP in complete block.
Always ask first: is the airway open and is the child being ventilated effectively?`,
    differentials: `• Hypoxia / inadequate ventilation — the most common and most reversible cause
• Post-operative surgical heart block (oedema — may recover — vs permanent injury)
• Raised intracranial pressure — bradycardia with hypertension and irregular breathing (Cushing response)
• Drugs and toxins: beta-blockers, digoxin, clonidine; hyperkalaemia
• Hypothermia, hypothyroidism, vagal stimulation (suction, NG tube, intubation)
• Congenital complete heart block; myocarditis; long-QT / conduction disease`,
    investigations: `Continuous ECG and rhythm strip — define the block: first-degree, Mobitz I / II, or complete (AV dissociation).
12-lead ECG; in post-op patients, atrial electrogram via pacing wires clarifies AV relationship.
Gas and electrolytes — potassium, calcium, magnesium; glucose; consider toxicology / drug levels (digoxin).
Echo — function, effusion, structural disease; in congenital block, assess for hydrops history / dysfunction.
Review every drug chart line for rate-slowing agents before labelling the heart as the problem.`,
    treatment: `1. Open the airway, give high-flow oxygen, ventilate effectively — most paediatric bradycardia resolves with oxygenation.
2. Heart rate **< 60 bpm** with poor perfusion despite ventilation → start chest compressions.
3. **Epinephrine 0.01 mg/kg IV/IO** (0.1 mL/kg of 0.1 mg/mL solution; max **1 mg**) every 3–5 min while the cause is treated.
4. **Atropine 0.02 mg/kg IV** (min **0.1 mg**, max **0.5 mg** per dose) if vagal cause or primary AV block is likely — do not delay epinephrine for it.
5. No response → epinephrine infusion titrated to rate and perfusion, or transcutaneous / transvenous pacing; post-op patients: pace via temporary epicardial wires.
6. Treat the cause in parallel: hyperkalaemia protocol, rewarming, antidotes (e.g. digoxin antibodies, glucagon for beta-blocker toxicity — specialist advice), neurosurgical help for raised ICP.`,
    escalation: `Symptomatic bradycardia → resuscitation team, PICU and cardiology immediately.
Post-operative heart block → cardiac surgical and cardiology review; daily pacing-wire threshold checks while wires remain.
Block persisting **7–10 days** post-operatively, or congenital block with symptoms / ventricular dysfunction → permanent pacemaker pathway.
Refractory bradycardia with poor perfusion despite drugs and pacing → consider ECMO standby in a cardiac centre.`,
    pitfalls: `• Reaching for drugs before fixing hypoxia and ventilation
• Giving atropine in doses below the 0.1 mg minimum — paradoxical bradycardia
• Waiting for a pacer while perfusion fails — epinephrine infusion is the bridge
• Removing temporary pacing wires without checking the underlying rhythm and thresholds
• Missing hyperkalaemia or digoxin toxicity as a reversible cause`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — bradycardia with a pulse algorithm.`
  },
  "cardiac-arrest": {
    presentation: `Recognise arrest fast: unresponsive, absent or agonal breathing, no palpable central pulse (or pulse **< 60 bpm** with poor perfusion in an infant/child).
Paediatric arrest is usually asphyxial — hypoxia and respiratory failure precede it; shockable rhythms are less common than in adults.
Common rhythms: asystole and PEA predominate; VF / pulseless VT occur with cardiac disease, myocarditis, long QT, electrocution, commotio cordis.
Start CPR immediately and call the resuscitation team — outcomes depend on compression quality and early treatment of the cause (4 Hs and 4 Ts).
Attach defibrillator / monitor as soon as available without interrupting compressions.`,
    differentials: `• Hypoxia — airway obstruction, respiratory failure, displaced tracheal tube in the ventilated child
• Hypovolaemia — haemorrhage, septic / anaphylactic capillary leak
• Hypo- / hyperkalaemia and other metabolic derangement; hypoglycaemia; hypothermia
• Tamponade (post-cardiac surgery above all), tension pneumothorax, toxins, thromboembolism (4 Ts)
• Raised intracranial pressure / catastrophic neurological event as the precipitant
• Primary arrhythmia — long QT, WPW, myocarditis, cardiomyopathy, channelopathy`,
    investigations: `During CPR: continuous ECG rhythm checks every 2 min, waveform capnography (confirms tube position and CPR quality), pulse checks only at rhythm changes.
Point-of-care gas, glucose, electrolytes and haemoglobin as soon as access allows — without stopping compressions.
After ROSC (see Post-ROSC pathway): 12-lead ECG, CXR, echo, full labs, blood cultures if sepsis suspected.
In the post-cardiac-surgical child, be ready to open the chest — echo should not delay resternotomy if tamponade is likely.
Document times, rhythms, drugs and shocks contemporaneously — a scribe is part of the team.`,
    treatment: `1. Start high-quality CPR: rate **100–120/min**, depth about one-third of chest depth (approx **4 cm** infant, **5 cm** child), full recoil, minimal interruptions; ventilate with 100% oxygen. If an arterial line is in place, target diastolic BP **≥ 25 mmHg** in infants and **≥ 30 mmHg** in children ≥ 1 year during CPR (2025 AHA/AAP).
2. Non-shockable (asystole / PEA): **epinephrine 0.01 mg/kg IV/IO** (max **1 mg**) as soon as access is obtained, then every 3–5 min; hunt and treat the 4 Hs and 4 Ts.
3. Shockable (VF / pulseless VT): defibrillate **2 J/kg**, resume CPR immediately for 2 min, then **4 J/kg**; subsequent shocks **≥ 4 J/kg**, up to a maximum of **10 J/kg** (not exceeding adult dose).
4. Give epinephrine **0.01 mg/kg** (max **1 mg**) after the 3rd shock, then every 3–5 min.
5. Refractory VF / pVT: **amiodarone 5 mg/kg IV/IO** (max **300 mg**) after the 3rd shock; a second dose of **5 mg/kg** may be given after the 5th shock (lidocaine **1 mg/kg** is the alternative).
6. Secure the airway with a cuffed tracheal tube when skilled help allows; confirm with waveform capnography; once intubated, compressions are continuous with ventilation at **20–30 breaths/min**.
7. Consider reversible causes at every cycle — in post-cardiac-surgery arrest, emergency resternotomy within 5 min if no ROSC.`,
    escalation: `Call the full resuscitation team and PICU consultant at the start; assign a team leader, scribe and family liaison.
No ROSC with a potentially reversible cause → early discussion of extracorporeal CPR (ECPR) where available — in-house cardiac arrests, especially post-surgical, are the strongest indication.
Post-cardiac-surgery arrest → resternotomy trolley to the bedside immediately; open-chest CPR per unit protocol.
Decisions to stop: team-led, usually after at least 20–30 min of high-quality CPR without ROSC and no reversible cause — longer in hypothermia, toxins and ECPR candidates. A single low end-tidal CO₂ value must not by itself determine termination (2025 AHA/AAP).`,
    pitfalls: `• Pausing compressions for intubation, access or rhythm debates — quality CPR is the treatment
• Hyperventilating after intubation — it raises intrathoracic pressure and reduces coronary perfusion
• Wrong energy or unsynchronised / synchronised confusion: arrest rhythms get unsynchronised shocks
• Forgetting glucose and potassium — both are common, treatable paediatric causes
• Delayed resternotomy in the post-surgical child while waiting for imaging`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..
European Resuscitation Council Guidelines 2021: Paediatric Life Support. Resuscitation. 2021.`
  },
  "post-rosc": {
    presentation: `Return of spontaneous circulation starts a second, vulnerable phase — post-cardiac arrest syndrome: brain injury, myocardial dysfunction, systemic ischaemia–reperfusion and the original precipitating cause.
Expect labile blood pressure, arrhythmias, seizures (often subclinical) and temperature instability in the first 6–24 h.
Priorities: avoid secondary brain injury — no hypoxia, no hyperoxia, no hypotension, no hypo- or hypercapnia, no fever, no hypoglycaemia.
Myocardial stunning typically peaks early and recovers over 24–72 h if perfusion is protected.
Continuous monitoring, arterial line and neuroprotective ventilation from the moment of ROSC.`,
    differentials: `• Ongoing cause of the arrest — sepsis, arrhythmia, metabolic, surgical (tamponade / residual lesion) still needs definitive treatment
• Post-arrest myocardial dysfunction vs ongoing distributive (septic) physiology — echo separates them
• Subclinical seizures / non-convulsive status as a cause of failure to wake
• Re-arrest from untreated electrolyte disturbance, hypoxia or tube displacement
• Raised intracranial pressure after prolonged hypoxic–ischaemic injury`,
    investigations: `Continuous ECG, arterial BP, capnography, temperature; hourly urine output and neurology observations.
Gas with lactate trend, glucose, electrolytes; 12-lead ECG; CXR; echo for function and cause.
EEG monitoring (continuous where available) — treat electrographic seizures, not just clinical ones.
Neuroimaging once stable (CT acutely if a cause is sought; MRI for prognostication later, not in the first hours).
Troponin, coagulation, FBC, cultures and cause-directed tests; document arrest duration and CPR quality for prognostication.`,
    treatment: `1. Titrate oxygen to SpO₂ **94–98%** — avoid both hypoxia and prolonged 100% oxygen after ROSC.
2. Ventilate to normocapnia (PaCO₂ **4.7–6.0 kPa / 35–45 mmHg**); avoid hyperventilation unless there are signs of herniation.
3. Maintain MAP above the 10th percentile for age (2025 AHA/AAP post-arrest target) — treat hypotension early with fluid aliquots **10 mL/kg** and vasoactive infusions (epinephrine or norepinephrine per echo phenotype).
4. Active temperature control: prevent fever; target normothermia or controlled temperature per unit protocol for at least the first 24–72 h, with continuous core temperature monitoring and slow rewarming if cooled.
5. Keep glucose in the normal range (avoid hypoglycaemia absolutely); correct potassium, magnesium and calcium.
6. Treat clinical and electrographic seizures: **levetiracetam** or phenytoin per local status protocol, with EEG confirmation where possible.
7. Sedate, provide analgesia, and avoid unnecessary stimulation; involve the family early with honest, staged communication.`,
    escalation: `All post-ROSC children → PICU consultant-led care; cardiology if a cardiac cause or dysfunction is present.
Recurrent instability or refractory shock → ECMO discussion if a reversible cause remains.
Failure to wake, status epilepticus or signs of raised ICP → neurology / neurosurgery input and EEG-guided management.
Prognostication is deferred: no neuroprognostic conclusions before **72 h** and after confounders (sedation, temperature, metabolic) are cleared — involve the family and, where relevant, the organ-donation conversation only through the specialist team.`,
    pitfalls: `• Leaving the child on 100% oxygen for hours after ROSC
• Accepting "permissive" hypotension — post-arrest hypotension worsens brain injury and predicts poor outcome
• Missing non-convulsive seizures in a paralysed or sedated child
• Early, overconfident prognostication in the first 24 h
• Forgetting the original cause — the sepsis, arrhythmia or surgical problem still needs treating`,
    sources: `Topjian AA et al. Pediatric Post-Cardiac Arrest Care: A Scientific Statement From the American Heart Association. Circulation. 2019.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — post-cardiac arrest care.
Moler FW et al. Therapeutic Hypothermia after Out-of-Hospital Cardiac Arrest in Children (THAPCA). N Engl J Med. 2015.`
  },
  "ph-crisis": {
    presentation: `Pulmonary hypertensive crisis: acute rise in pulmonary vascular resistance → right ventricular failure, falling cardiac output and profound hypoxaemia, often within minutes.
Triggers: hypoxia, acidosis, pain / agitation, suctioning, intubation attempts, sepsis, and withdrawal of pulmonary vasodilator therapy.
Typical settings: post-operative congenital heart disease (AVSD, TAPVC, truncus), persistent pulmonary hypertension of the newborn, chronic lung disease with pulmonary hypertension.
Signs: sudden desaturation, systemic hypotension, raised CVP, bradycardia — bradycardia in a crisis is pre-terminal.
This is a "call for help and treat in parallel" emergency — minutes matter.
Underlying pulmonary hypertension is now defined haemodynamically as mean pulmonary artery pressure > 20 mmHg, with risk-stratified therapy per the WSPH 2024 paediatric framework; the crisis steps below are unchanged.`,
    differentials: `• Airway / ventilator problem — displaced or blocked tube, pneumothorax: always exclude first (DOPE)
• Tamponade or residual lesion in the post-operative child
• Pulmonary embolism or acute pulmonary haemorrhage
• Sepsis / anaphylaxis causing vasodilatation mistaken for a PH crisis
• Arrhythmia (JET, block) collapsing an RV-dependent circulation
• Interruption of inhaled nitric oxide or prostacyclin delivery (pump / circuit failure)`,
    investigations: `Continuous SpO₂, arterial BP and CVP trends; gas — acidosis and hypercapnia both drive PVR up.
Bedside echo: RV dilatation and dysfunction, septal flattening / D-shaped LV, tricuspid regurgitation jet, effusion.
CXR and ventilator check: tube position, pneumothorax, lung volumes (over-distension also raises PVR).
Check the iNO / prostacyclin delivery system end-to-end before assuming drug failure.
FBC, electrolytes, lactate; review sedation adequacy and recent trigger events (suction, handling, line change).`,
    treatment: `1. Call for help; give **100% oxygen** and hand-ventilate if needed — oxygen is a pulmonary vasodilator; exclude a tube / ventilator problem simultaneously.
2. Deepen sedation and analgesia immediately (e.g. opioid bolus per chart) and give neuromuscular blockade — stop all stimulation, cluster care, no suction unless essential.
3. Correct acidosis: optimise ventilation to a mild respiratory alkalosis short-term and correct metabolic acidosis; treat hypoxia, hypercapnia, hypothermia and hypocalcaemia.
4. Start or maximise **inhaled nitric oxide** — typical starting dose **20 ppm** — and confirm delivery at the patient end.
5. Support the systemic circulation to protect RV coronary perfusion: **norepinephrine** or vasopressin infusion per local protocol; avoid systemic vasodilators and avoid large fluid boluses — small **5–10 mL/kg** aliquots only if clearly underfilled.
6. Add a second pulmonary vasodilator per specialist advice (inhaled or IV prostacyclin, or enteral sildenafil when the gut works); milrinone supports the RV if systemic pressure allows.
7. Once stabilised: minimise triggers — pre-medicate before suction, maintain sedation, and wean iNO very slowly with a written plan.`,
    escalation: `Any PH crisis → consultant intensivist and cardiology / pulmonary hypertension service immediately.
Recurrent or refractory crisis → discuss inhaled prostacyclin escalation and transfer to a specialist PH / ECMO centre; VA-ECMO is the rescue for refractory RV failure.
Post-operative crisis with tamponade physiology → bedside echo and surgical review for resternotomy.
Repeated crises → catheter laboratory review for residual lesions or a treatable anatomical problem.`,
    pitfalls: `• Suctioning or agitating the child during the crisis — stimulation perpetuates it
• Stopping iNO abruptly for transport or a circuit change — rebound can be fatal
• Large fluid boluses distending a failing RV and worsening septal shift
• Dropping systemic pressure with sedative or vasodilator boluses — the RV perfuses against systemic pressure
• Missing a simple DOPE cause while escalating exotic therapy`,
    sources: `Abman SH et al. Pediatric Pulmonary Hypertension: Guidelines From the American Heart Association and American Thoracic Society. Circulation. 2015;132:2037-2099. DOI: 10.1161/CIR.0000000000000329. PMID: 26534956.
Ivy D, Rosenzweig EB, Abman SH, et al. Embracing the challenges of neonatal and paediatric pulmonary hypertension (7th World Symposium on Pulmonary Hypertension, paediatric task force). Eur Respir J. 2024;64(4):2401345. DOI: 10.1183/13993003.01345-2024. PMID: 39209483.`
  },
  "duct-dependent": {
    presentation: `The neonate whose systemic or pulmonary circulation depends on a patent ductus arteriosus — well at birth, collapsing as the duct closes, usually in the first days of life.
Duct-dependent systemic (coarctation, critical aortic stenosis, HLHS): shock, acidosis, weak / absent femoral pulses, differential saturations.
Duct-dependent pulmonary (pulmonary atresia, critical pulmonary stenosis, severe Tetralogy): profound cyanosis unresponsive to oxygen, with a quiet chest.
Mixed lesions (e.g. transposition) may show cyanosis with pulmonary overcirculation.
Any shocked or deeply cyanosed neonate: think duct, start prostaglandin, seek urgent echo — do not wait for the diagnosis to be proven.`,
    differentials: `• Sepsis — the great mimic; treat for both until proven otherwise
• Persistent pulmonary hypertension of the newborn — labile hypoxaemia, structurally normal heart
• Primary lung disease — respiratory distress syndrome, meconium aspiration, pneumonia
• Metabolic disease / inborn error — hypoglycaemia, hyperammonaemia, poor feeding and encephalopathy
• Non-accidental or accidental duct closure accelerated by maternal NSAID exposure (history)
• Obstructed total anomalous pulmonary venous connection — cyanosis with pulmonary oedema; prostaglandin does not fix it and surgery is urgent`,
    investigations: `Pre- and post-ductal saturations simultaneously (right hand and a foot) and four-limb blood pressures.
Gas with lactate, glucose, ionised calcium; blood culture and septic screen — antibiotics run alongside prostaglandin.
**Urgent echocardiography** — defines the lesion, ductal size and direction of flow; involve neonatal / cardiology teams immediately.
CXR — heart size and lung fields (e.g. "egg on side" in transposition, pulmonary oedema in obstructed TAPVC).
Continuous temperature, ECG and saturation monitoring; prostaglandin causes apnoea — airway equipment at the bedside.`,
    treatment: `1. ABCDE, oxygen titrated to the lesion once known — before diagnosis, avoid both profound hypoxia and indiscriminate 100% oxygen in a shocked neonate.
2. Start **prostaglandin E1 (alprostadil) 0.01–0.05 mcg/kg/min** IV infusion — use the higher end when the duct has already closed or saturations / perfusion are critically poor, then wean to the lowest effective dose once the duct is open.
3. Anticipate apnoea: have intubation equipment ready; electively intubate for transport, apnoea, or higher-dose infusions per local policy.
4. Expect prostaglandin side effects: apnoea, fever, flushing, hypotension — treat fever by dose review before assuming sepsis alone.
5. Correct acidosis, hypoglycaemia and hypocalcaemia; cautious **10 mL/kg** fluid aliquots for poor perfusion, reassessing — systemic duct lesions flood easily once the duct opens.
6. For single-ventricle / systemic duct physiology: target saturations **75–85%**, avoid hyperoxia and hyperventilation (they increase pulmonary steal), and keep haemoglobin adequate.
7. Arrange urgent transfer to a cardiac centre — prostaglandin buys time; it is not the treatment.`,
    escalation: `Immediate neonatal and paediatric cardiology involvement; transfer to a cardiac surgical centre as soon as prostaglandin is running.
Deterioration despite prostaglandin → check the infusion is actually running (line, dose, access), escalate the dose within range, and re-image — consider obstructed TAPVC or a restrictive atrial septum (transposition may need urgent balloon atrial septostomy).
Refractory shock / acidosis → PICU, inotropic support and ECMO-centre discussion for the peri-operative period.
Never delay prostaglandin for a lumbar puncture, imaging queue or transfer paperwork.`,
    pitfalls: `• Waiting for echo confirmation before starting prostaglandin in a collapsing neonate
• Missing apnoea after starting the infusion — the classic, predictable side effect
• Flooding a systemic duct-dependent lesion with 100% oxygen and large fluid volumes once the duct opens
• Attributing prostaglandin fever to sepsis alone, or sepsis to prostaglandin alone — cover both
• Stopping the infusion during transfer or line change — the duct can close within minutes`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885..
British National Formulary for Children (BNFc) — alprostadil (prostaglandin E1) monograph / product licence.`
  }
});
