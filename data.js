/* PICU Pathways — structured data
   Phase 1 built the catalogue/framework below. Phase 2 clinical content
   lives in content/*.js and is merged in via the registries at the bottom
   of this file (PATHWAY_CONTENT / DRUG_CONTENT / SCORE_DEFS).
   Everything remains DRAFT pending the owner's clinical review. */

"use strict";

/* ---------- Pathway template (fixed) ---------- */
const PATHWAY_SECTIONS = [
  { key: "presentation",    title: "Presentation",            icon: "◉" },
  { key: "differentials",   title: "Differentials",           icon: "≣" },
  { key: "investigations",  title: "Investigations",          icon: "🔍" },
  { key: "treatment",       title: "Immediate Treatment",     icon: "⚡" },
  { key: "escalation",      title: "Escalation",              icon: "⬆" },
  { key: "pitfalls",        title: "⚠ Pitfalls",              icon: "⚠" },
  { key: "sources",         title: "Sources",                 icon: "📖" }
];

const PLACEHOLDER_TEXT =
  "Content in preparation. This section will be drafted from the source texts " +
  "(Fuhrman & Zimmerman, Rogers, ELSO Red Book and current guidelines) and " +
  "published only after clinical review. Do not use as a clinical reference yet.";

/* ---------- Systems & pathways (full catalogue from PLAN.md) ---------- */
/* star = first-release pilot group */
const SYSTEMS = [
  { id: "respiratory",    name: "Respiratory",            icon: "🫁" },
  { id: "cardiovascular", name: "Cardiovascular",         icon: "❤️" },
  { id: "neurology",      name: "Neurology",              icon: "🧠" },
  { id: "renal",          name: "Renal, Fluids & Electrolytes", icon: "💧" },
  { id: "endocrine",      name: "Endocrine & Metabolic",  icon: "🧪" },
  { id: "infectious",     name: "Infectious",             icon: "🦠" },
  { id: "trauma",         name: "Trauma & Environmental", icon: "🚑" },
  { id: "gi",             name: "GI & Hepatic",           icon: "🫘" },
  { id: "hemeonc",        name: "Hematology & Oncology",  icon: "🩸" },
  { id: "toxicology",     name: "Toxicology",             icon: "☠️" },
  { id: "support",        name: "Support & Transport",    icon: "🛟" }
];

const PATHWAYS = [
  /* Respiratory */
  { id: "resp-failure",        system: "respiratory", star: true,  title: "Respiratory Failure & Escalation of Support (HFNC → CPAP/NIV → Intubation)" },
  { id: "bronchiolitis",       system: "respiratory", star: true,  title: "Bronchiolitis" },
  { id: "status-asthmaticus",  system: "respiratory", star: true,  title: "Status Asthmaticus" },
  { id: "pards",               system: "respiratory", star: true,  title: "pARDS (Pediatric Acute Respiratory Distress Syndrome)" },
  { id: "upper-airway",        system: "respiratory", star: false, title: "Upper Airway Obstruction — Croup & Epiglottitis" },
  { id: "foreign-body",        system: "respiratory", star: false, title: "Foreign Body Aspiration" },
  { id: "pneumonia-empyema",   system: "respiratory", star: false, title: "Complicated Pneumonia & Empyema" },
  { id: "rsi-airway",          system: "respiratory", star: false, title: "Rapid Sequence Intubation & Airway Emergencies" },
  { id: "pertussis",           system: "respiratory", star: false, title: "Pertussis in Infants" },
  { id: "tension-pneumothorax", system: "respiratory", star: false, title: "Tension Pneumothorax & Chest Drain Emergencies" },
  { id: "bacterial-tracheitis", system: "respiratory", star: false, title: "Bacterial Tracheitis" },
  { id: "aspiration-pneumonitis", system: "respiratory", star: false, title: "Aspiration Pneumonitis & Aspiration Pneumonia" },
  /* Cardiovascular */
  { id: "undifferentiated-shock", system: "cardiovascular", star: true,  title: "Undifferentiated Shock" },
  { id: "septic-shock",           system: "cardiovascular", star: true,  title: "Septic Shock" },
  { id: "cardiogenic-shock",      system: "cardiovascular", star: true,  title: "Cardiogenic Shock & Myocarditis" },
  { id: "postop-lcos",            system: "cardiovascular", star: true,  title: "Post-op Cardiac: Low Cardiac Output Syndrome" },
  { id: "postop-jet",             system: "cardiovascular", star: true,  title: "Post-op Cardiac: JET & Post-operative Arrhythmias" },
  { id: "chylothorax",            system: "cardiovascular", star: false, title: "Chylothorax after Cardiac Surgery" },
  { id: "svt",                    system: "cardiovascular", star: false, title: "SVT" },
  { id: "bradycardia-block",      system: "cardiovascular", star: false, title: "Bradycardia & Complete Heart Block" },
  { id: "cardiac-arrest",         system: "cardiovascular", star: false, title: "Cardiac Arrest & PALS Algorithms" },
  { id: "post-rosc",              system: "cardiovascular", star: false, title: "Post-ROSC Care" },
  { id: "ph-crisis",              system: "cardiovascular", star: false, title: "Pulmonary Hypertension Crisis" },
  { id: "duct-dependent",         system: "cardiovascular", star: false, title: "Duct-Dependent Lesions & Prostaglandin Emergencies" },
  { id: "kawasaki",               system: "cardiovascular", star: false, title: "Kawasaki Disease" },
  { id: "cardiac-tamponade",      system: "cardiovascular", star: false, title: "Cardiac Tamponade" },
  { id: "pulmonary-embolism",     system: "cardiovascular", star: false, title: "Pulmonary Embolism" },
  { id: "hypertensive-emergency", system: "cardiovascular", star: false, title: "Hypertensive Emergency" },
  /* Neurology */
  { id: "severe-tbi",          system: "neurology", star: true,  title: "Severe TBI & Raised ICP" },
  { id: "status-epilepticus",  system: "neurology", star: true,  title: "Status Epilepticus" },
  { id: "encephalopathy-coma", system: "neurology", star: false, title: "Acute Encephalopathy & Coma" },
  { id: "meningitis",          system: "neurology", star: false, title: "Meningitis & Encephalitis" },
  { id: "peds-stroke",         system: "neurology", star: false, title: "Pediatric Stroke" },
  { id: "gbs-weakness",        system: "neurology", star: false, title: "Guillain–Barré & Neuromuscular Weakness" },
  { id: "brain-death-pathway", system: "neurology", star: false, title: "Brain Death Determination" },
  { id: "sedation-delirium",   system: "neurology", star: true,  title: "Sedation, Analgesia, Withdrawal & Delirium" },
  { id: "vp-shunt-emergencies", system: "neurology", star: false, title: "VP Shunt Emergencies" },
  { id: "pres",                system: "neurology", star: false, title: "PRES (Posterior Reversible Encephalopathy Syndrome)" },
  { id: "status-dystonicus",   system: "neurology", star: false, title: "Status Dystonicus" },
  { id: "botulism",            system: "neurology", star: false, title: "Infant Botulism & Botulism" },
  /* Renal, fluids & electrolytes */
  { id: "aki-crrt",            system: "renal", star: true,  title: "AKI & CRRT" },
  { id: "severe-dehydration",  system: "renal", star: false, title: "Severe Dehydration & Hypovolemic Shock" },
  { id: "hyperkalemia",        system: "renal", star: false, title: "Hyperkalemia & Electrolyte Emergencies" },
  { id: "hyponatremia-siadh",  system: "renal", star: false, title: "Hyponatremia, SIADH & Diabetes Insipidus" },
  { id: "rhabdomyolysis",      system: "renal", star: false, title: "Rhabdomyolysis" },
  /* Endocrine & metabolic */
  { id: "dka",                 system: "endocrine", star: true,  title: "Diabetic Ketoacidosis (DKA)" },
  { id: "hypoglycemia",        system: "endocrine", star: false, title: "Hypoglycemia" },
  { id: "adrenal-crisis",      system: "endocrine", star: false, title: "Adrenal Crisis" },
  { id: "hyperammonemia",      system: "endocrine", star: false, title: "Hyperammonemia & Inborn Errors of Metabolism" },
  { id: "dka-cerebral-edema",  system: "endocrine", star: false, title: "Cerebral Edema in DKA" },
  { id: "euglycemic-dka-hhs",  system: "endocrine", star: false, title: "Euglycemic DKA & HHS" },
  { id: "thyroid-storm",       system: "endocrine", star: false, title: "Thyroid Storm" },
  { id: "refeeding-syndrome",  system: "endocrine", star: false, title: "Refeeding Syndrome" },
  /* Infectious */
  { id: "febrile-infant",      system: "infectious", star: true,  title: "Febrile Young Infant & Occult Sepsis" },
  { id: "toxic-shock",         system: "infectious", star: false, title: "Toxic Shock Syndrome" },
  { id: "misc-pathway",        system: "infectious", star: false, title: "MIS-C" },
  { id: "dengue-malaria",      system: "infectious", star: false, title: "Severe Dengue & Malaria (Travel / Imported)" },
  { id: "meningococcal",       system: "infectious", star: false, title: "Meningococcal Disease & Purpura Fulminans" },
  { id: "invasive-fungal",     system: "infectious", star: false, title: "Invasive Fungal Infection in the Immunocompromised" },
  { id: "tetanus",             system: "infectious", star: false, title: "Tetanus" },
  /* Trauma & environmental */
  { id: "trauma-survey",       system: "trauma", star: true,  title: "Trauma Primary Survey & Massive Transfusion" },
  { id: "burns",               system: "trauma", star: false, title: "Burns & Inhalation Injury" },
  { id: "drowning",            system: "trauma", star: false, title: "Drowning" },
  { id: "non-accidental-trauma", system: "trauma", star: false, title: "Non-Accidental Trauma — Recognition & Safeguarding" },
  { id: "scorpion-envenomation", system: "trauma", star: false, title: "Scorpion Envenomation" },
  { id: "snake-bite",          system: "trauma", star: false, title: "Snake Bite Envenoming" },
  { id: "heat-stroke",         system: "trauma", star: false, title: "Heat Stroke" },
  { id: "electrical-injury",   system: "trauma", star: false, title: "Electrical Injury" },
  /* GI & hepatic */
  { id: "acute-liver-failure", system: "gi", star: true,  title: "Acute Liver Failure" },
  { id: "upper-gi-bleed",      system: "gi", star: false, title: "Upper GI Bleeding" },
  { id: "severe-pancreatitis", system: "gi", star: false, title: "Severe Acute Pancreatitis" },
  { id: "surgical-abdomen",    system: "gi", star: false, title: "Bowel Obstruction & Surgical Abdomen" },
  { id: "necrotizing-enterocolitis", system: "gi", star: false, title: "Necrotizing Enterocolitis (Post-op & PICU Care)" },
  /* Hematology & oncology */
  { id: "sickle-cell",         system: "hemeonc", star: false, title: "Sickle Cell: Acute Chest Syndrome & Stroke" },
  { id: "tumor-lysis",         system: "hemeonc", star: false, title: "Tumor Lysis Syndrome" },
  { id: "leukostasis",         system: "hemeonc", star: false, title: "Leukostasis" },
  { id: "dic",                 system: "hemeonc", star: false, title: "DIC & Coagulopathy in Sepsis" },
  { id: "febrile-neutropenia", system: "hemeonc", star: false, title: "Febrile Neutropenia" },
  { id: "hlh-mas",             system: "hemeonc", star: false, title: "HLH & Macrophage Activation Syndrome" },
  { id: "cart-crs-icans",      system: "hemeonc", star: false, title: "CAR-T Cell Therapy: CRS & ICANS" },
  { id: "oncologic-emergencies", system: "hemeonc", star: false, title: "Oncologic Emergencies: SVC Syndrome & Spinal Cord Compression" },
  { id: "splenic-sequestration", system: "hemeonc", star: false, title: "Splenic Sequestration (Sickle Cell)" },
  /* Toxicology */
  { id: "poisoned-child",      system: "toxicology", star: false, title: "Approach to the Poisoned Child" },
  { id: "high-risk-poisonings", system: "toxicology", star: false, title: "High-Risk Poisonings & Antidotes (Paracetamol, Salicylate, TCA, Iron, CO)" },
  { id: "organophosphate-poisoning", system: "toxicology", star: false, title: "Organophosphate Poisoning" },
  { id: "co-methemoglobinemia", system: "toxicology", star: false, title: "Carbon Monoxide & Methemoglobinemia" },
  { id: "cyanide-poisoning",   system: "toxicology", star: false, title: "Cyanide Poisoning" },
  { id: "serotonin-nms",       system: "toxicology", star: false, title: "Serotonin Syndrome & Neuroleptic Malignant Syndrome" },
  { id: "malignant-hyperthermia", system: "toxicology", star: false, title: "Malignant Hyperthermia" },
  /* Support & transport */
  { id: "ecmo",                system: "support", star: true,  title: "ECMO — Indications, Cannulation & Referral" },
  { id: "transfusion",         system: "support", star: false, title: "Transfusion Thresholds & Blood Products" },
  { id: "transport",           system: "support", star: false, title: "Transport of the Critically Ill Child" },
  { id: "transfusion-reactions", system: "support", star: false, title: "Transfusion Reactions (incl. TRALI & TACO)" }
];

/* ---------- Drug library (framework) ---------- */
/* dosePerKg etc. are null here; verified values are merged in from
   DRUG_CONTENT (content/d-*.js) at boot. The UI calculates live from
   dosePerKg × the header weight. */
const DRUG_PENDING = "Pending source verification & clinical review";

const DRUGS = [
  { id: "epinephrine-inf",  name: "Epinephrine (infusion)",      category: "Vasoactive",        highAlert: true,  dosePerKg: null, doseUnit: "mcg/kg/min", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "norepinephrine",   name: "Norepinephrine",              category: "Vasoactive",        highAlert: true,  dosePerKg: null, doseUnit: "mcg/kg/min", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "dopamine",         name: "Dopamine",                    category: "Vasoactive",        highAlert: true,  dosePerKg: null, doseUnit: "mcg/kg/min", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "dobutamine",       name: "Dobutamine",                  category: "Vasoactive",        highAlert: true,  dosePerKg: null, doseUnit: "mcg/kg/min", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "milrinone",        name: "Milrinone",                   category: "Vasoactive",        highAlert: true,  dosePerKg: null, doseUnit: "mcg/kg/min", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "vasopressin",      name: "Vasopressin",                 category: "Vasoactive",        highAlert: true,  dosePerKg: null, doseUnit: "units/kg/min", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "epinephrine-bolus", name: "Epinephrine (IV bolus)",     category: "Resuscitation",     highAlert: true,  dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "adenosine",        name: "Adenosine",                   category: "Resuscitation",     highAlert: false, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "amiodarone",       name: "Amiodarone",                  category: "Resuscitation",     highAlert: true,  dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "fentanyl",         name: "Fentanyl",                    category: "Sedation & Analgesia", highAlert: true, dosePerKg: null, doseUnit: "mcg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "midazolam",        name: "Midazolam",                   category: "Sedation & Analgesia", highAlert: true, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "morphine",         name: "Morphine",                    category: "Sedation & Analgesia", highAlert: true, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "ketamine",         name: "Ketamine",                    category: "Sedation & Analgesia", highAlert: false, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "rocuronium",       name: "Rocuronium",                  category: "Neuromuscular Blockade", highAlert: true, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "levetiracetam",    name: "Levetiracetam",               category: "Anticonvulsants",   highAlert: false, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "fosphenytoin",     name: "Fosphenytoin",                category: "Anticonvulsants",   highAlert: true,  dosePerKg: null, doseUnit: "mg PE/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "mannitol",         name: "Mannitol",                    category: "Neuro / Osmotherapy", highAlert: true, dosePerKg: null, doseUnit: "g/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "hypertonic-saline", name: "Hypertonic Saline 3%",       category: "Neuro / Osmotherapy", highAlert: true, dosePerKg: null, doseUnit: "mL/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "calcium-gluconate", name: "Calcium Gluconate",          category: "Electrolytes & Antidotes", highAlert: true, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "sodium-bicarbonate", name: "Sodium Bicarbonate",       category: "Electrolytes & Antidotes", highAlert: true, dosePerKg: null, doseUnit: "mEq/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "dextrose",         name: "Dextrose 10%",                category: "Electrolytes & Antidotes", highAlert: false, dosePerKg: null, doseUnit: "mL/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "insulin",          name: "Insulin (infusion)",          category: "Endocrine",         highAlert: true,  dosePerKg: null, doseUnit: "units/kg/h", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "hydrocortisone",   name: "Hydrocortisone",              category: "Endocrine",         highAlert: false, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "magnesium",        name: "Magnesium Sulfate",           category: "Electrolytes & Antidotes", highAlert: true, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "salbutamol",       name: "Salbutamol (IV / nebulised)", category: "Respiratory",       highAlert: true,  dosePerKg: null, doseUnit: "mcg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "ceftriaxone",      name: "Ceftriaxone",                 category: "Antimicrobials",    highAlert: false, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "vancomycin",       name: "Vancomycin",                  category: "Antimicrobials",    highAlert: true,  dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null },
  { id: "meropenem",        name: "Meropenem",                   category: "Antimicrobials",    highAlert: false, dosePerKg: null, doseUnit: "mg/kg", infusion: null, preparation: null, renal: null, contraindications: null, sideEffects: null }
];

/* ---------- Calculators (working) ---------- */
/* The 6 original calculators have bespoke UIs (CALC_META in app.js).
   The full formula library (LIB_CALCS, content/c-lib-*.js) is data-driven
   and grouped by CALC_GROUPS below. */
const CALC_GROUPS = [
  { id: "respiratory",    name: "Respiratory",              icon: "lungs" },
  { id: "cardiovascular", name: "Cardiovascular",           icon: "heart" },
  { id: "infusions",      name: "Infusions & Drug Math",    icon: "syringe" },
  { id: "fluids",         name: "Fluids & Electrolytes",    icon: "droplet" },
  { id: "renal",          name: "Renal",                    icon: "kidney" },
  { id: "acidbase",       name: "Acid–Base",                icon: "scale" },
  { id: "neuro",          name: "Neuro & Sedation",         icon: "brain" },
  { id: "nutrition",      name: "Nutrition",                icon: "nutrition" },
  { id: "hematology",     name: "Hematology",               icon: "blood" },
  { id: "resuscitation",  name: "Resuscitation",            icon: "bolt" }
];

const CALCULATORS = [
  { id: "pgcs",    group: "neuro",         name: "Pediatric GCS",            blurb: "Eye + verbal (pediatric) + motor, with severity band" },
  { id: "fluids",  group: "fluids",        name: "Maintenance Fluids (Holliday–Segar)", blurb: "mL/day and mL/h from weight (4-2-1)" },
  { id: "abg",     group: "acidbase",      name: "ABG Interpreter + Anion Gap", blurb: "Primary disorder, compensation check, corrected AG" },
  { id: "energy",  group: "resuscitation", name: "Defibrillation & Cardioversion Energy", blurb: "Joules by weight (PALS)" },
  { id: "ett",     group: "resuscitation", name: "ETT Size & Depth",         blurb: "Cuffed / uncuffed ID and oral depth by age & weight" },
  { id: "calcium", group: "fluids",        name: "Corrected Calcium",        blurb: "Albumin-corrected total calcium (mmol/L or mg/dL)" }
];

/* ---------- Scores & diagnostic criteria (catalogue) ---------- */
/* Interactive definitions are merged in from SCORE_DEFS (content/s-*.js). */
const SCORES = [
  /* Severity / organ dysfunction scores */
  { id: "phoenix",   kind: "score", name: "Phoenix Sepsis Criteria",        source: "Schlapbach et al., JAMA 2024;331(8):665-674 (doi:10.1001/jama.2024.0179; PMID 38245889); Sanchez-Pinto et al., JAMA 2024;331(8):675-686 (doi:10.1001/jama.2024.0196; PMID 38245897)", formula: null },
  { id: "psofa",     kind: "score", name: "pSOFA",                          source: "Matics & Sanchez-Pinto, JAMA Pediatr 2017;171(10):e172352 (doi:10.1001/jamapediatrics.2017.2352; PMID 28783810)", formula: null },
  { id: "pelod2",    kind: "score", name: "PELOD-2",                        source: "Leteurtre et al., Crit Care Med 2013;41(7):1761-1773 (doi:10.1097/CCM.0b013e31828a2bbd; PMID 23685639)", formula: null },
  { id: "pim3",      kind: "score", name: "PIM3",                           source: "Straney et al., Pediatr Crit Care Med 2013;14(7):673-681 (doi:10.1097/PCC.0b013e31829760cf; PMID 23863821)", formula: null },
  { id: "pews",      kind: "score", name: "Brighton PEWS",                  source: "Monaghan, Paediatr Nurs 2005;17(1):32-35 (doi:10.7748/paed2005.02.17.1.32.c964; PMID 15751446)", formula: null },
  { id: "pards-sev", kind: "score", name: "PARDS Severity (OI / OSI / P–F / S–F)", source: "Emeriaud et al. (PALICC-2), Pediatr Crit Care Med 2023;24(2):143-168 (doi:10.1097/PCC.0000000000003147; PMID 36661420)",
    formula: "OI = (mean airway pressure × FiO₂ × 100) ÷ PaO₂ · OSI = (mean airway pressure × FiO₂ × 100) ÷ SpO₂ · P/F = PaO₂ ÷ FiO₂ · S/F = SpO₂ ÷ FiO₂" },
  { id: "westley",   kind: "score", name: "Westley Croup Score",            source: "Westley et al., Am J Dis Child 1978;132(5):484-487 (doi:10.1001/archpedi.1978.02120300044008; PMID 347921)", formula: null },
  { id: "pram",      kind: "score", name: "PRAM (Pediatric Respiratory Assessment Measure)", source: "Chalut et al., J Pediatr 2000;137(6):762-768 (doi:10.1067/mpd.2000.110121; PMID 11113831)", formula: null },
  { id: "pass",      kind: "score", name: "PASS (Pediatric Asthma Severity Score)", source: "Gorelick et al., Acad Emerg Med 2004;11(1):10-18 (doi:10.1197/j.aem.2003.07.015; PMID 14709423)", formula: null },
  { id: "four",      kind: "score", name: "FOUR Score",                     source: "Wijdicks et al., Ann Neurol 2005;58(4):585-593 (doi:10.1002/ana.20611; PMID 16178024)", formula: null },
  { id: "comfortb",  kind: "score", name: "COMFORT-B",                      source: "Ista et al., Pediatr Crit Care Med 2005;6(1):58-63 (doi:10.1097/01.PCC.0000149318.40279.1A; PMID 15636661)", formula: null },
  { id: "flacc",     kind: "score", name: "FLACC Pain Scale",               source: "Merkel et al., Pediatr Nurs 1997;23(3):293-297 (PMID 9220806)", formula: null },
  { id: "capd",      kind: "score", name: "CAPD (Cornell Assessment of Pediatric Delirium)", source: "Traube et al., Crit Care Med 2014;42(3):656-663 (doi:10.1097/CCM.0b013e3182a66b76; PMID 24145848)", formula: null },
  { id: "wat1",      kind: "score", name: "WAT-1 (Withdrawal Assessment Tool)", source: "Franck et al., Pediatr Crit Care Med 2008;9(6):573-580 (doi:10.1097/PCC.0b013e31818c8328; PMID 18838937)", formula: null },
  /* Diagnostic criteria checklists */
  { id: "kawasaki",     kind: "criteria", name: "Kawasaki Disease Criteria (AHA)",   source: "Jone et al., Circulation 2024;150(23):e481-e500 (doi:10.1161/CIR.0000000000001295; PMID 39534969), updating McCrindle et al., Circulation 2017;135(17):e927-e999 (doi:10.1161/CIR.0000000000000484; PMID 28356445) (AHA Scientific Statements)", formula: null },
  { id: "misc-crit",    kind: "criteria", name: "MIS-C Case Definition (CDC)",       source: "CSTE/CDC MIS-C surveillance case definition, effective 1 Jan 2023 (CDC: cdc.gov/mis/hcp/case-definition-reporting)", formula: null },
  { id: "hlh2004",      kind: "criteria", name: "HLH-2004 Criteria",                 source: "Henter et al., Pediatr Blood Cancer 2007;48(2):124-131 (doi:10.1002/pbc.21039; PMID 16937360)", formula: null },
  { id: "jones",        kind: "criteria", name: "Jones Criteria (Revised)",          source: "Gewitz et al., Circulation 2015;131(20):1806-1818 (doi:10.1161/CIR.0000000000000205; PMID 25908771) (AHA)", formula: null },
  { id: "kdigo",        kind: "criteria", name: "AKI Staging — KDIGO / pRIFLE",      source: "KDIGO AKI Work Group, Kidney Int Suppl 2012;2(1):1-138 (doi:10.1038/kisup.2012.1); Akcan-Arikan et al. (pRIFLE), Kidney Int 2007;71(10):1028-1035 (doi:10.1038/sj.ki.5002231; PMID 17396113)", formula: null },
  { id: "isth-dic",     kind: "criteria", name: "ISTH DIC Score",                    source: "Taylor et al., Thromb Haemost 2001;86(5):1327-1330 (PMID 11816725) (ISTH SSC)", formula: null },
  { id: "cairo-bishop", kind: "criteria", name: "Cairo–Bishop Tumor Lysis Criteria", source: "Cairo & Bishop, Br J Haematol 2004;127(1):3-11 (doi:10.1111/j.1365-2141.2004.05094.x; PMID 15384972)", formula: null },
  { id: "brain-death-crit", kind: "criteria", name: "Brain Death Criteria (Pediatric)", source: "Nakagawa et al., Pediatrics 2011;128(3):e720-e740 (doi:10.1542/peds.2011-1511; PMID 21873704); updated by Greer et al., Neurology 2023;101(24):1112-1132 (doi:10.1212/WNL.0000000000207740; PMID 37821233)", formula: null }
];

/* ---------- Shared UI strings ---------- */
const DISCLAIMER =
  "Educational decision support only. This app does not replace clinical judgement " +
  "or local protocols. Always verify doses, contraindications and allergies against " +
  "your local formulary before prescribing.";

const DRAFT_BANNER = "DRAFT — pending clinical review. Not for clinical use.";

/* ---------- Phase 2 content registries (populated by content/*.js) ---------- */
/* PATHWAY_CONTENT[id] = { presentation, differentials, investigations,
   treatment, escalation, pitfalls, sources }
   DRUG_CONTENT[id]    = { dosePerKg, infusion, preparation, renal,
   contraindications, sideEffects }
   SCORE_DEFS[id]      = interactive score / criteria definition
   (see content/SPEC.md for the exact formats) */
const PATHWAY_CONTENT = {};
const DRUG_CONTENT = {};
const SCORE_DEFS = {};
