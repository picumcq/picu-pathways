/* PICU Pathways — Phase 2 content: Vasoactive, resuscitation, sedation & NMB drugs */
"use strict";
Object.assign(DRUG_CONTENT, {
  "epinephrine-inf": { dosePerKg: 0.1,
    infusion: `Start **0.1 mcg/kg/min**; usual range **0.05–1 mcg/kg/min**, titrated to perfusion, blood pressure and lactate clearance.
Low doses give mainly beta (inotropy/chronotropy) effects; higher doses add alpha vasoconstriction.
Higher rates in arrest-refractory or catecholamine-resistant shock only per consultant.
Central access preferred; a dilute peripheral infusion via a large vein is acceptable short-term while central access is secured — watch the site closely for extravasation.`,
    preparation: `Standardised concentration commonly **0.05–0.1 mg/mL** (e.g. 5–10 mg in 100 mL, or per local standardised chart) in 0.9% sodium chloride or 5% dextrose.
Peripheral infusions should use the more dilute end (0.05 mg/mL) through a large vein; central infusions may use higher concentrations per local policy.
Protect from light where local policy requires; label as a high-alert infusion and run on a dedicated line/lumen where possible.`,
    renal: `No renal dose adjustment — hepatically/plasma metabolised (MAO/COMT) with inactive metabolites; dose is titrated to effect in renal failure.`,
    contraindications: `No absolute contraindication in shock or resuscitation.
Cautions: uncorrected tachyarrhythmia, phaeochromocytoma, and extravasation risk with peripheral use.
Correct hypoxia, acidosis and hypovolaemia in parallel — response is blunted while these persist.`,
    sideEffects: `Tachycardia and tachyarrhythmias, hypertension, myocardial ischaemia at high doses.
Hyperglycaemia, hyperlactataemia (beta-2 effect — do not misread as worsening shock alone), hypokalaemia.
Extravasation causes tissue necrosis; splanchnic and digital ischaemia at high/prolonged doses.`,
    source: `DailyMed: EPINEPHRINE injection — US FDA product label, Fresenius Kabi USA, LLC, label updated 2026.` },
  "norepinephrine": { dosePerKg: 0.1,
    infusion: `Start **0.1 mcg/kg/min**; usual range **0.05–1 mcg/kg/min**, occasionally up to **2 mcg/kg/min** per consultant, titrated to age-appropriate MAP and perfusion.
Predominantly alpha-1 vasoconstriction with modest beta-1 inotropy — first-line vasopressor for fluid-refractory warm/distributive (e.g. septic) shock.
Central access preferred; dilute peripheral infusion via a large proximal vein is acceptable short-term with close site monitoring.`,
    preparation: `Standardised concentration commonly **0.05–0.1 mg/mL** (e.g. 5–10 mg in 100 mL, or per local standardised chart) in 5% dextrose or 0.9% sodium chloride.
Use the dilute end (0.05 mg/mL) peripherally; higher concentrations centrally per local policy.
High-alert infusion — dedicated line/lumen where possible; do not co-infuse with alkaline solutions (e.g. sodium bicarbonate) in the same line.`,
    renal: `No renal dose adjustment — rapidly metabolised (MAO/COMT) to inactive metabolites; titrate to effect.`,
    contraindications: `No absolute contraindication in distributive shock once hypovolaemia is being corrected.
Cautions: uncorrected hypovolaemia (worsens tissue ischaemia), extravasation, and use in phaeochromocytoma without alpha blockade.
Avoid abrupt interruption — rebound hypotension.`,
    sideEffects: `Hypertension, reflex bradycardia, arrhythmias.
Extravasation necrosis (treat with local phentolamine per local policy).
Peripheral, splanchnic and renal ischaemia at high/prolonged doses; hyperglycaemia.`,
    source: `DailyMed: NOREPINEPHRINE BITARTRATE injection — US FDA product label, Gland Pharma Limited, revised 2023.` },
  "dopamine": { dosePerKg: 10,
    infusion: `Usual range **5–20 mcg/kg/min**; **10 mcg/kg/min** is a typical starting rate, titrated to perfusion and blood pressure.
Effects are dose-related but overlap in children: beta inotropy predominates at mid-range doses, alpha vasoconstriction at higher doses.
Note: Surviving Sepsis Campaign (Children, 2026) prefers epinephrine or norepinephrine over dopamine where available; dopamine remains an option when those are not available or for bradycardic shock.`,
    preparation: `Standardised concentration commonly **1.6 mg/mL** (e.g. 160 mg in 100 mL, or per local standardised chart) in 0.9% sodium chloride or 5% dextrose.
Central access preferred; short-term peripheral use via a large vein with close site monitoring.
High-alert infusion; incompatible with alkaline solutions in the same line.`,
    renal: `No renal dose adjustment — metabolised by MAO/COMT to inactive metabolites.
There is no renal-protective ("renal dose") dopamine — low-dose dopamine does not prevent or treat acute kidney injury and should not be used for that purpose.`,
    contraindications: `Avoid in phaeochromocytoma and in uncorrected ventricular fibrillation / tachyarrhythmias.
Cautions: hypovolaemia (correct in parallel), and extravasation risk.
Use with care in cardiogenic shock with tachycardia — epinephrine or dobutamine/milrinone may be preferred per consultant.`,
    sideEffects: `Tachycardia and tachyarrhythmias (more arrhythmogenic than epinephrine/norepinephrine), hypertension.
Extravasation necrosis, digital/gangrenous ischaemia at high doses.
Suppresses pituitary hormones with prolonged use; hyperglycaemia.`,
    source: `DailyMed: DOPAMINE HYDROCHLORIDE injection — US FDA product label, Hospira, Inc., label updated 2026.` },
  "dobutamine": { dosePerKg: 10,
    infusion: `Usual range **2.5–20 mcg/kg/min**; **10 mcg/kg/min** is a typical working rate, titrated to cardiac output, perfusion and filling pressures.
Predominantly beta-1 inotrope with beta-2 vasodilation — suited to cardiogenic / low cardiac output shock with adequate or high blood pressure.
May drop blood pressure if the child is hypovolaemic or vasodilated; combine with a vasopressor per consultant in that case.`,
    preparation: `Standardised concentration commonly **1–2 mg/mL** (e.g. 250 mg in 250 mL, or per local standardised chart) in 0.9% sodium chloride or 5% dextrose.
Can be given peripherally short-term via a large vein; central access preferred for prolonged/high-dose use.
High-alert infusion; pink discoloration of solution does not indicate loss of potency.`,
    renal: `No renal dose adjustment — hepatically conjugated to inactive metabolites; titrate to effect.`,
    contraindications: `Avoid in obstructive physiology where inotropy/vasodilation worsens the gradient (e.g. severe dynamic LVOT obstruction / hypertrophic obstructive cardiomyopathy) unless directed by a consultant/cardiologist.
Cautions: hypovolaemia, tachyarrhythmias, hypotension.`,
    sideEffects: `Tachycardia and ectopy/arrhythmias, hypotension from vasodilation.
Increased myocardial oxygen demand — ischaemia risk in compromised myocardium.
Hypokalaemia, hyperglycaemia; tolerance (tachyphylaxis) with prolonged use.`,
    source: `DailyMed: DOBUTAMINE injection — US FDA product label, Hospira, Inc., label updated 2024.` },
  "milrinone": { dosePerKg: 0.5,
    infusion: `Usual infusion range **0.33–0.75 mcg/kg/min**; **0.5 mcg/kg/min** is a typical starting rate, titrated to cardiac output and blood pressure.
Phosphodiesterase-3 inhibitor: inotropy, lusitropy and systemic/pulmonary vasodilation ("inodilator") — used in low cardiac output syndrome, post-cardiac surgery, and pulmonary hypertension with RV dysfunction.
**Do NOT give a loading bolus in shock.** If a loading dose is used at all in a euvolaemic, normotensive child: **25–50 mcg/kg slowly over 30–60 min** with caution and consultant direction, because of vasodilatory hypotension.
Onset and offset are slow (half-life hours, longer in renal failure) — changes take time to wash out.`,
    preparation: `Standardised concentration commonly **0.2 mg/mL** (e.g. 20 mg in 100 mL, or per local standardised chart) in 0.9% sodium chloride or 5% dextrose.
Central access preferred; peripheral use short-term via a large vein per local policy.
Do not mix with furosemide in the same line (precipitates).`,
    renal: `**Renally cleared — reduce the dose in renal impairment** and expect a prolonged effect after stopping.
In significant renal impairment use the low end of the range (e.g. start 0.25–0.33 mcg/kg/min) and titrate slowly per consultant; accumulation causes prolonged vasodilation and hypotension.`,
    contraindications: `Avoid in hypotensive or hypovolaemic shock without vasopressor support and consultant direction.
Cautions: severe obstructive valvular disease, arrhythmias, thrombocytopenia, renal impairment.`,
    sideEffects: `Hypotension (vasodilation) — the commonest problem, especially with a loading dose or renal impairment.
Tachyarrhythmias including ventricular ectopy, headache.
Thrombocytopenia with prolonged use; hypokalaemia.`,
    source: `DailyMed: MILRINONE LACTATE injection — US FDA product label, Hospira, Inc., label updated 2025.` },
  "vasopressin": { dosePerKg: 0.001,
    infusion: `Usual range **0.0005–0.002 units/kg/min**; **0.001 units/kg/min** is a typical starting rate.
V1-receptor vasoconstrictor used as an adjunct in catecholamine-resistant vasodilatory (septic) shock, post-cardiotomy vasoplegia, and in pulmonary hypertension where systemic pressure must be raised without raising PVR as much.
Dose is usually NOT titrated minute-to-minute like catecholamines; adjust in small steps per consultant and wean catecholamines first where appropriate.`,
    preparation: `Standardised dilute concentration per local chart (commonly prepared as units/mL, e.g. 20 units in 100 mL = 0.2 units/mL, in 0.9% sodium chloride or 5% dextrose).
Central access preferred; high-alert infusion on a dedicated line/lumen where possible.
Check the units on the prescription carefully — dosing errors with units vs milliunits are a known harm.`,
    renal: `No renal dose adjustment — metabolised by tissue vasopressinases (liver/kidney) with a short half-life; titrate to effect.
Note its separate antidiuretic (V2) effect: urine output may fall and sodium must be monitored.`,
    contraindications: `No absolute contraindication as an adjunct in refractory vasodilatory shock.
Cautions: hyponatraemia / water retention, ischaemic heart or gut, digital ischaemia, and extravasation.
Use with care where cardiac output is dependent on afterload being low (severe myocardial dysfunction) — per consultant.`,
    sideEffects: `Hyponatraemia and water retention (V2 effect), decreased urine output.
Splanchnic, digital and myocardial ischaemia at higher doses; skin necrosis with extravasation.
Bradycardia, hypertension; rebound hypotension if stopped abruptly after prolonged use.`,
    source: `DailyMed: VASOSTRICT (vasopressin injection) — US FDA product label, Par Health USA, LLC, label updated 2026.` },
  "epinephrine-bolus": { dosePerKg: 0.01,
    infusion: `In cardiac arrest: **0.01 mg/kg IV/IO (0.1 mL/kg of 0.1 mg/mL = 1:10,000 solution), max 1 mg**, repeated every **3–5 min** during CPR (AHA PALS).
Give as early as possible in non-shockable rhythms; follow with a flush and continue high-quality CPR.
Endotracheal dosing is unreliable and not recommended when IV/IO access is available (if used, 0.1 mg/kg of 1 mg/mL per PALS).
For anaphylaxis the first-line route is IM (0.01 mg/kg of 1 mg/mL, max 0.5 mg) — IV boluses are for arrest/peri-arrest and consultant-directed use only; small titrated IV boluses (e.g. 1 mcg/kg) may be used by experts for peri-arrest hypotension.`,
    preparation: `Use the **0.1 mg/mL (1:10,000)** prefilled syringe / ampoule for IV/IO arrest dosing: dose volume = **0.1 mL/kg**.
Do not confuse with the **1 mg/mL (1:1,000)** ampoule used for IM anaphylaxis and nebulisation — a tenfold error is a classic harm; check concentration out loud before drawing up.
Draw up and label at the start of every resuscitation.`,
    renal: `No renal dose adjustment — single resuscitation doses are given regardless of renal function.`,
    contraindications: `**No absolute contraindication in cardiac arrest.**
Cautions outside arrest: tachyarrhythmias, severe hypertension, phaeochromocytoma — use titrated expert dosing, never a full arrest bolus, in a perfusing child.`,
    sideEffects: `Tachycardia, severe hypertension and arrhythmias after ROSC, myocardial ischaemia.
Hyperglycaemia, hyperlactataemia, hypokalaemia.
Extravasation necrosis; dosing/concentration errors are the main real-world harm.`,
    source: `DailyMed: EPINEPHRINE injection, 1 mg/10 mL (0.1 mg/mL) prefilled syringe — US FDA product label, Henry Schein, Inc., label updated 2026. Arrest dosing as stated follows AHA PALS.` },
  "adenosine": { dosePerKg: 0.1,
    infusion: `For SVT: first dose **0.1 mg/kg rapid IV push, max 6 mg**; if ineffective, second dose **0.2 mg/kg rapid IV push, max 12 mg** (AHA PALS).
Give as fast as possible into the vein closest to the heart, immediately followed by a rapid saline flush and limb elevation — the half-life is under 10 seconds.
Record a continuous ECG/rhythm strip during administration; have resuscitation equipment ready.
Not an infusion drug; do not give by slow push or it will be metabolised before reaching the heart.`,
    preparation: `Supplied as **3 mg/mL** solution; draw up the calculated dose plus a separate saline flush syringe (two-syringe or stopcock technique) before giving.
Use a large proximal vein (antecubital preferred); a central line needs a smaller effective transit time but the same dose.
Dose may need to be higher in children taking theophylline/caffeine, and lower in those on dipyridamole or with a transplanted (denervated) heart — per consultant/cardiology.`,
    renal: `No renal dose adjustment — rapidly taken up by red cells and endothelium and deaminated; effect is independent of renal or hepatic function.`,
    contraindications: `Avoid in second/third-degree AV block or sick sinus syndrome without a pacemaker, and in known adenosine hypersensitivity.
Cautions: asthma (can provoke bronchospasm — cardiology/consultant decision in SVT), wide-complex or irregular tachycardias where the diagnosis is uncertain (seek cardiology advice; adenosine can precipitate VF in pre-excited AF).`,
    sideEffects: `Transient flushing, chest tightness, dyspnoea, sense of doom — warn the conscious child/carer it feels unpleasant for a few seconds.
Brief asystole/high-grade AV block, hypotension.
Bronchospasm; may unmask pre-excitation. Effects usually resolve within seconds.`,
    source: `DailyMed: ADENOSINE injection, USP (3 mg/mL) — US FDA product label, Sagent Pharmaceuticals.` },
  "amiodarone": { dosePerKg: 5,
    infusion: `**5 mg/kg per dose, max 300 mg/dose; max 15 mg/kg/day.**
In VF / pulseless VT: give as an IV/IO push during CPR (after the third shock per PALS), may repeat once.
For perfusing tachyarrhythmias (e.g. SVT/VT with pulses): give the same dose slowly **over 20–60 min** to avoid hypotension, with cardiology/consultant input.
A maintenance infusion may follow per consultant/cardiology (dose per local protocol); monitor ECG, BP and QTc throughout.`,
    preparation: `Standard ampoules **150 mg/3 mL (50 mg/mL)**; dilute in 5% dextrose (not 0.9% sodium chloride for infusion, per product literature) to a concentration per local chart.
Central access preferred for infusions (phlebitis peripherally); use an in-line filter where local policy requires.
Incompatible with many drugs in the same line — check before co-infusion.`,
    renal: `No renal dose adjustment — hepatically metabolised (CYP3A4) with a very long half-life; not dialysable.
In hepatic impairment, reduce maintenance dosing and monitor closely per consultant (loading dose in arrest is unchanged).`,
    contraindications: `**No absolute contraindication in VF/pulseless VT arrest.**
Cautions in perfusing rhythms: cardiogenic shock/hypotension, marked bradycardia or AV block, prolonged QT, severe hepatic impairment.
Many interactions (raises digoxin, warfarin and phenytoin levels; additive QT prolongation and bradycardia with other agents).`,
    sideEffects: `Hypotension (rate-related, from the diluent) — slow the infusion in perfusing rhythms; bradycardia and AV block; QT prolongation.
With longer use: thyroid dysfunction, hepatic injury, pulmonary toxicity, corneal deposits.
Phlebitis peripherally; extravasation injury.`,
    source: `DailyMed: AMIODARONE HYDROCHLORIDE injection — US FDA product label, Fresenius Kabi USA, LLC, label updated 2025. Paediatric arrest dosing as stated follows AHA PALS.` },
  "fentanyl": { dosePerKg: 1,
    infusion: `Bolus **1 mcg/kg** IV (range **0.5–2 mcg/kg**), given slowly; repeat/titrate to effect.
Infusion **1–3 mcg/kg/h**, up to **5 mcg/kg/h** for deep analgesia/sedation in the ventilated child.
Preferred opioid in haemodynamic instability and raised ICP (minimal histamine release).
Tolerance and dependence develop within days — plan weaning after prolonged use (typically > 5 days).`,
    preparation: `Standard ampoules **100 mcg/2 mL (50 mcg/mL)**; for infusion commonly diluted to a standardised concentration per local chart (e.g. 1000 mcg in 50 mL = 20 mcg/mL) in 0.9% sodium chloride or 5% dextrose.
High-alert controlled drug — independent double-check of dose and pump programming.
Have naloxone and airway support available whenever boluses are given to a non-ventilated child.`,
    renal: `No dose adjustment for single boluses; metabolites are inactive, so fentanyl is the preferred opioid in renal impairment.
With prolonged infusions in renal failure, still titrate to effect and watch for accumulation of parent drug with hepatic dysfunction.`,
    contraindications: `No absolute contraindication in the monitored PICU setting.
Cautions: non-ventilated child without immediate airway support, raised ICP without ventilation, severe hepatic impairment, and concurrent sedatives (synergistic respiratory depression).`,
    sideEffects: `Respiratory depression and apnoea (dose/rate related); **chest wall rigidity** with rapid large boluses — treat by stopping, ventilating, and giving naloxone and/or a neuromuscular blocker per consultant.
Bradycardia and mild hypotension, nausea/vomiting, ileus, urinary retention.
Tolerance, dependence and withdrawal with prolonged infusion.`,
    source: `DailyMed: FENTANYL CITRATE injection — US FDA product label, Hospira, Inc.` },
  "midazolam": { dosePerKg: 0.1,
    infusion: `Bolus **0.1 mg/kg** IV (range **0.05–0.1 mg/kg**, max commonly 5 mg/dose in PICU practice per local policy), repeated/titrated to effect.
Infusion **0.05–0.2 mg/kg/h**, titrated to a validated sedation score; use the lowest effective rate.
Accumulates with prolonged infusion (context-sensitive half-life lengthens) — daily review, consider sedation holds/weaning per unit protocol, and expect delayed waking after long infusions.
Also used IV/buccal/intranasal for seizures per local status epilepticus protocol (separate dosing).`,
    preparation: `Standard ampoules commonly **5 mg/5 mL (1 mg/mL)** or 10 mg/2 mL (5 mg/mL) — check which concentration is in hand; for infusion dilute to a standardised concentration per local chart in 0.9% sodium chloride or 5% dextrose.
High-alert controlled drug — independent double-check.
Flumazenil is rarely appropriate in PICU (seizure/withdrawal risk) — reversal is by stopping the drug and supporting the airway, per consultant.`,
    renal: `**Caution: the active metabolite (1-hydroxymidazolam glucuronide) accumulates in renal failure**, causing prolonged sedation — reduce infusion rate, review daily, and expect delayed waking.
Also accumulates in hepatic failure and with CYP3A4 inhibitors (e.g. macrolides, azole antifungals); reduce dose in hepatic impairment.`,
    contraindications: `No absolute contraindication in the monitored, ventilated PICU patient.
Cautions: non-ventilated child without airway support, acute narrow-angle glaucoma (product literature), severe hepatic impairment, and known benzodiazepine hypersensitivity.`,
    sideEffects: `Respiratory depression/apnoea and hypotension, especially with opioids or in hypovolaemia.
Paradoxical agitation, tolerance, dependence and benzodiazepine withdrawal (agitation, tremor, seizures) after prolonged use — wean gradually.
Prolonged sedation from metabolite accumulation in renal/hepatic failure.`,
    source: `DailyMed: MIDAZOLAM injection — US FDA product label, Hospira, Inc., revised 2024.` },
  "morphine": { dosePerKg: 0.1,
    infusion: `Bolus **0.1 mg/kg** IV (range 0.05–0.1 mg/kg in the opioid-naive or unstable child), repeated/titrated to effect.
Infusion **10–30 mcg/kg/h (0.01–0.03 mg/kg/h)** for analgesia/sedation in the ventilated child.
Oral/enteral morphine is used for weaning and step-down analgesia per unit protocol.
Plan tapering after prolonged use to avoid withdrawal (monitor with a validated withdrawal score).`,
    preparation: `Standard ampoules commonly **10 mg/mL** (also 1 mg/mL presentations exist) — check concentration carefully; for infusion dilute to a standardised concentration per local chart (e.g. 50 mg in 50 mL = 1 mg/mL) in 0.9% sodium chloride or 5% dextrose.
High-alert controlled drug — independent double-check of dose and pump settings.
Have naloxone available for a non-ventilated child receiving boluses.`,
    renal: `**Reduce the dose in renal impairment** — the active metabolite morphine-6-glucuronide (M6G) accumulates and causes prolonged sedation and respiratory depression.
Use smaller boluses / lower infusion rates with longer intervals, or switch to fentanyl, per consultant. No adjustment needed for a single small bolus.`,
    contraindications: `No absolute contraindication in the monitored PICU setting.
Cautions: respiratory depression without airway support, ileus/GI obstruction, raised ICP in the non-ventilated child, severe hepatic impairment, and haemodynamic instability (histamine release) — fentanyl may be preferred there.`,
    sideEffects: `Respiratory depression, sedation, nausea/vomiting, constipation/ileus, urinary retention, pruritus.
Hypotension and bradycardia (histamine release, worse with rapid bolus).
Tolerance, dependence and withdrawal with prolonged use; metabolite accumulation in renal failure.`,
    source: `DailyMed: MORPHINE SULFATE injection — US FDA product label, Hospira, Inc., revised 2021.` },
  "ketamine": { dosePerKg: 1.5,
    infusion: `IV bolus **1.5 mg/kg** for RSI / procedural sedation (range **1–2 mg/kg IV**); IM dose 4–5 mg/kg when IV access is unavailable (per local procedural sedation protocol).
Sedation/analgesia infusion: commonly **0.1–0.5 mg/kg/h** as an adjunct in the ventilated child (per consultant/local protocol).
Bronchodilation infusion in severe asthma: loading 0.5–1 mg/kg followed by **0.5–2 mg/kg/h** per consultant/local protocol, with benzodiazepine cover for emergence phenomena.
Dissociative agent: maintains airway reflexes and blood pressure better than most sedatives, but apnoea still occurs — full monitoring and airway skills are mandatory.`,
    preparation: `Standard ampoules commonly **10 mg/mL** or **50 mg/mL** — check the concentration; the 50 mg/mL vial is a recognised source of tenfold errors.
For infusion dilute to a standardised concentration per local chart in 0.9% sodium chloride or 5% dextrose.
Draw up an antisialagogue (e.g. glycopyrrolate) and a benzodiazepine where local procedural protocol requires them.`,
    renal: `No renal dose adjustment for single boluses; the active metabolite norketamine is renally excreted, so with prolonged infusions in renal failure titrate to effect and watch for prolonged sedation.
Reduce dose in significant hepatic impairment (hepatic metabolism).`,
    contraindications: `Cautions rather than absolutes in modern PICU practice: raised ICP is no longer an absolute contraindication, but use per consultant with controlled ventilation and normocapnia.
Avoid where increased secretions/sympathetic surge would be harmful without cover: severe hypertension, aortic dissection/aneurysm, acute globe injury (raised intraocular pressure), and active psychosis.
Laryngospasm risk is higher in infants and with airway procedures/secretions.`,
    sideEffects: `Emergence phenomena (hallucinations, agitation) — less in children, reduced by benzodiazepines; hypersalivation.
Laryngospasm and apnoea (uncommon but real), transient nystagmus, vomiting.
Hypertension and tachycardia; may cause hypotension in the catecholamine-depleted critically ill child (direct myocardial depression unmasked).`,
    source: `DailyMed: KETALAR (ketamine hydrochloride) injection — US FDA product label, Henry Schein, Inc. (repackaged label), label updated 2026.` },
  "rocuronium": { dosePerKg: 1.2,
    infusion: `RSI dose **1.2 mg/kg** IV (onset ~60 s). Standard intubation dose **0.6 mg/kg** IV (onset 1–2 min). Duration 30–60 min, longer in infants and in hepatic/renal impairment.
Infusion **0.3–0.6 mg/kg/h**, titrated to train-of-four (aim 1–2 twitches) and clinical need; use the lowest rate, with daily review — prolonged blockade needs adequate sedation/analgesia first (paralysis masks pain and seizures).
Redose boluses 0.15–0.3 mg/kg as required per local practice.`,
    preparation: `Standard ampoules **50 mg/5 mL (10 mg/mL)**; for infusion dilute to a standardised concentration per local chart (e.g. 200 mg in 100 mL) in 0.9% sodium chloride or 5% dextrose.
Store refrigerated per product literature; label clearly as a neuromuscular blocker (a never-event risk if given to a non-ventilated patient).
**Reversal: sugammadex** — 2 mg/kg for moderate block, 4 mg/kg for deep block, **16 mg/kg for immediate reversal** of an RSI dose (per product literature/consultant). Neostigmine only reverses shallow block.`,
    renal: `No adjustment for a single intubating dose. Rocuronium is mainly hepatically/biliary cleared, but clearance falls and duration prolongs in renal (and hepatic) failure — extend infusion intervals, use train-of-four monitoring, and prefer the low end of the infusion range.`,
    contraindications: `Known hypersensitivity to rocuronium or other aminosteroid blockers; no absolute contraindication for RSI in a child who needs a secured airway.
Cautions: difficult airway where waking the child is the rescue plan (consider sugammadex availability), burns/denervation states, neuromuscular disease, hepatic or renal impairment (prolonged block).`,
    sideEffects: `Prolonged paralysis (especially with infusions, organ failure, steroids and aminoglycosides — critical illness myopathy risk).
Anaphylaxis (rocuronium is among the commoner NMB causes), transient tachycardia/hypertension at RSI doses.
Awareness if sedation is inadequate — never paralyse without sedation/analgesia in a child who can perceive.`,
    source: `DailyMed: ROCURONIUM BROMIDE injection — US FDA product label, Civica, Inc., label updated 2025.` }
});
