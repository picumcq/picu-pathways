"use strict";
Object.assign(SCORE_DEFS, {

  "pews": {
    formula: `Brighton PEWS = Behaviour (0–3) + Cardiovascular (0–3) + Respiratory (0–3) + 2 if nebulised bronchodilator used + 2 if persistent vomiting post-operatively. Total 0–13.`,
    note: `Score against age-appropriate ranges. Heart rate at rest (approx.): <1 yr 110–150, 1–2 yr 100–150, 2–6 yr 95–140, 6–12 yr 80–120, >12 yr 70–110 /min. Respiratory rate (approx.): <1 yr 30–40, 1–2 yr 25–35, 2–6 yr 25–30, 6–12 yr 20–25, >12 yr 15–20 /min. Cardiovascular: score 3 = tachycardia ≥20 above upper limit, bradycardia, or capillary refill ≥5 s / mottled-grey core. Respiratory: score 3 = rate ≥20 above upper limit, marked recession/grunting, or FiO2 ≥0.6 / ≥8 L/min oxygen to keep saturations ≥92%. Add 2 for continuous or frequent nebulised bronchodilator, and 2 for persistent post-operative vomiting. Escalate per local PEWS policy; this is the original Brighton score: Monaghan A, Paediatr Nurs 2005;17(1):32-35 (doi:10.7748/paed2005.02.17.1.32.c964; PMID 15751446).`,
    max: 13,
    resultLabel: "PEWS total",
    items: [
      { id: "behaviour", label: "Behaviour", type: "select",
        options: [[0, "Playing / appropriate (0)"], [1, "Sleeping (1)"], [2, "Irritable (2)"], [3, "Lethargic / confused, or reduced response to pain (3)"]] },
      { id: "cardiovascular", label: "Cardiovascular (heart rate, capillary refill, colour)", type: "select",
        options: [[0, "Pink, or capillary refill 1–2 s, heart rate in normal range (0)"], [1, "Pale, or capillary refill 3 s, or heart rate 10 above normal (1)"], [2, "Grey, or capillary refill 4 s, or heart rate 20 above normal (2)"], [3, "Grey and mottled, or capillary refill ≥5 s, or heart rate ≥30 above normal, or bradycardia (3)"]] },
      { id: "respiratory", label: "Respiratory (rate, work of breathing, oxygen need)", type: "select",
        options: [[0, "Normal rate, no recession (0)"], [1, "Rate 10 above normal, or mild recession / accessory muscle use, or FiO2 0.3 / 4 L/min oxygen (1)"], [2, "Rate 20 above normal, or moderate recession, or FiO2 0.4 / 6 L/min oxygen (2)"], [3, "Rate ≥30 above normal, or severe recession / grunting, or FiO2 ≥0.5 / ≥8 L/min oxygen (3)"]] },
      { id: "nebuliser", label: "Nebulised bronchodilator in use (continuous or frequent)", type: "select",
        options: [[0, "No (0)"], [2, "Yes (2)"]] },
      { id: "vomiting", label: "Persistent vomiting following surgery", type: "select",
        options: [[0, "No (0)"], [2, "Yes (2)"]] }
    ],
    bands: [
      [0, 2, "Routine — continue routine observations and monitoring."],
      [3, 4, "Increased observation — increase frequency of observations, inform nurse in charge / treating team."],
      [5, 6, "Urgent review — urgent review by treating team / critical care outreach; consider HDU."],
      [7, 13, "Emergency — emergency response: immediate senior / PICU review, continuous monitoring, prepare for HDU/PICU transfer."]
    ]
  },

  "westley": {
    formula: `Westley croup score = stridor + retractions + air entry + cyanosis + level of consciousness. Total 0–17.`,
    note: `Westley et al., Am J Dis Child 1978;132(5):484-487 (doi:10.1001/archpedi.1978.02120300044008; PMID 347921). For viral croup (laryngotracheitis). Score the child undisturbed where possible — agitation worsens stridor, retractions and cyanosis scores. A score ≥6 needs senior review and continuous monitoring; do not delay nebulised adrenaline or dexamethasone while scoring.`,
    max: 17,
    resultLabel: "Westley score",
    items: [
      { id: "stridor", label: "Stridor", type: "select",
        options: [[0, "None (0)"], [1, "When agitated (1)"], [2, "At rest (2)"]] },
      { id: "retractions", label: "Retractions", type: "select",
        options: [[0, "None (0)"], [1, "Mild (1)"], [2, "Moderate (2)"], [3, "Severe (3)"]] },
      { id: "airentry", label: "Air entry", type: "select",
        options: [[0, "Normal (0)"], [1, "Decreased (1)"], [2, "Markedly decreased (2)"]] },
      { id: "cyanosis", label: "Cyanosis (on room air)", type: "select",
        options: [[0, "None (0)"], [4, "With agitation (4)"], [5, "At rest (5)"]] },
      { id: "consciousness", label: "Level of consciousness", type: "select",
        options: [[0, "Normal, including sleep (0)"], [5, "Disoriented / depressed (5)"]] }
    ],
    bands: [
      [0, 2, "Mild croup — barking cough, no stridor at rest; supportive care, consider single-dose dexamethasone."],
      [3, 5, "Moderate croup — stridor at rest and retractions; dexamethasone, observe, nebulised adrenaline if not settling."],
      [6, 11, "Severe croup — marked obstruction; nebulised adrenaline, senior / PICU review, prepare for possible intubation in theatre."],
      [12, 17, "Impending respiratory failure — emergency: senior anaesthetic / ENT / PICU presence, prepare for definitive airway."]
    ]
  },

  "pram": {
    formula: `PRAM (Pediatric Respiratory Assessment Measure) = suprasternal retractions + scalene contraction + air entry + wheezing + oxygen saturation. Total 0–12.`,
    note: `Chalut et al., J Pediatr 2000;137(6):762-768 (doi:10.1067/mpd.2000.110121; PMID 11113831). For acute asthma exacerbation in children (validated mainly 2–17 years). Assess before bronchodilator where possible. Air entry and wheezing are scored on the most severely affected of the anterior and lateral chest zones. Oxygen saturation is on room air.`,
    max: 12,
    resultLabel: "PRAM score",
    items: [
      { id: "suprasternal", label: "Suprasternal retractions", type: "select",
        options: [[0, "Absent (0)"], [2, "Present (2)"]] },
      { id: "scalene", label: "Scalene muscle contraction", type: "select",
        options: [[0, "Absent (0)"], [2, "Present (2)"]] },
      { id: "airentry", label: "Air entry (worst chest zone)", type: "select",
        options: [[0, "Normal (0)"], [1, "Decreased at bases (1)"], [2, "Decreased at apex and bases (2)"], [3, "Minimal / absent (3)"]] },
      { id: "wheeze", label: "Wheezing (worst chest zone)", type: "select",
        options: [[0, "Absent (0)"], [1, "Expiratory only (1)"], [2, "Inspiratory and expiratory (2)"], [3, "Audible without stethoscope, or silent chest with minimal air entry (3)"]] },
      { id: "spo2", label: "Oxygen saturation (room air)", type: "select",
        options: [[0, "≥95% (0)"], [1, "92–94% (1)"], [2, "<92% (2)"]] }
    ],
    bands: [
      [0, 3, "Mild exacerbation — bronchodilator, consider discharge planning once sustained."],
      [4, 7, "Moderate exacerbation — repeated bronchodilator ± ipratropium, systemic corticosteroid, observe."],
      [8, 12, "Severe exacerbation — continuous nebulisation, magnesium, senior / PICU review; prepare for escalation."]
    ]
  },

  "pass": {
    formula: `PASS (Pediatric Asthma Severity Score, Gorelick 2004) = wheezing + work of breathing / accessory muscle use + prolonged expiration, each 0–2. Total 0–6.`,
    note: `Derived and validated in children 1–18 years presenting with acute asthma (Gorelick et al., Acad Emerg Med 2004;11(1):10-18; doi:10.1197/j.aem.2003.07.015; PMID 14709423). Three clinical components only, each scored 0–2; oxygen saturation is not part of the score. Use alongside saturations and response to treatment, not instead of them.`,
    max: 6,
    resultLabel: "PASS total",
    items: [
      { id: "wheezing", label: "Wheezing", type: "select",
        options: [[0, "None, or end-expiratory only (0)"], [1, "Expiratory wheeze throughout expiration (1)"], [2, "Inspiratory and expiratory wheeze, or audible without stethoscope (2)"]] },
      { id: "wob", label: "Work of breathing / accessory muscle use", type: "select",
        options: [[0, "Normal, no accessory muscle use (0)"], [1, "Mild intercostal / subcostal recession or accessory muscle use (1)"], [2, "Moderate–severe recession, tracheal tug, or head bobbing (2)"]] },
      { id: "expiration", label: "Prolonged expiration", type: "select",
        options: [[0, "Normal expiratory phase (0)"], [1, "Moderately prolonged expiration (1)"], [2, "Severely prolonged expiration (2)"]] }
    ],
    bands: [
      [0, 0, "No significant obstructive signs on these three components — interpret with saturations and overall assessment."],
      [1, 2, "Mild severity."],
      [3, 4, "Moderate severity."],
      [5, 6, "Severe — escalate treatment and involve senior / PICU early."]
    ]
  },

  "four": {
    formula: `FOUR score (Full Outline of UnResponsiveness) = Eye + Motor + Brainstem reflexes + Respiration, each 0–4. Total 0–16. Lower is worse.`,
    note: `Wijdicks et al., Ann Neurol 2005;58(4):585-593 (doi:10.1002/ana.20611; PMID 16178024). Unlike the GCS it has no verbal component, so it works in intubated patients, and it tests brainstem reflexes and breathing pattern. A total of 0 means no response in any domain — consider the brain death evaluation pathway in the right clinical context (after excluding confounders: sedation, paralysis, hypothermia, metabolic derangement). Score the best response.`,
    max: 16,
    resultLabel: "FOUR score",
    items: [
      { id: "eye", label: "Eye response", type: "select",
        options: [[4, "Eyes open, tracks or blinks to command (4)"], [3, "Eyes open but does not track (3)"], [2, "Eyes closed, opens to loud voice (2)"], [1, "Eyes closed, opens to pain (1)"], [0, "Eyes remain closed to pain (0)"]] },
      { id: "motor", label: "Motor response", type: "select",
        options: [[4, "Thumbs up / fist / peace sign to command (4)"], [3, "Localises to pain (3)"], [2, "Flexion response to pain (2)"], [1, "Extension response to pain (1)"], [0, "No response to pain, or generalised myoclonus status (0)"]] },
      { id: "brainstem", label: "Brainstem reflexes", type: "select",
        options: [[4, "Pupil and corneal reflexes present (4)"], [3, "One pupil wide and fixed (3)"], [2, "Pupil or corneal reflexes absent (2)"], [1, "Pupil and corneal reflexes absent (1)"], [0, "Pupil, corneal and cough reflexes absent (0)"]] },
      { id: "respiration", label: "Respiration", type: "select",
        options: [[4, "Not intubated, regular breathing pattern (4)"], [3, "Not intubated, Cheyne–Stokes breathing (3)"], [2, "Not intubated, irregular breathing (2)"], [1, "Intubated, breathes above the ventilator rate (1)"], [0, "Intubated, breathes at ventilator rate, or apnoea (0)"]] }
    ],
    bands: [
      [13, 16, "Relatively preserved responses — continue neuro-observations and treat the underlying cause."],
      [9, 12, "Impaired consciousness — senior review, neuroprotective measures, consider imaging / PICU."],
      [1, 8, "Severe impairment — deep coma range; urgent PICU / neurosurgical review, protect airway and brain."],
      [0, 0, "No response in any domain — exclude confounders (sedation, paralysis, hypothermia, metabolic), then consider formal brain death evaluation per local protocol."]
    ]
  },

  "comfortb": {
    formula: `COMFORT-B = alertness + calmness/agitation + respiratory response (ventilated) or crying (non-ventilated) + physical movement + muscle tone + facial tension, each 1–5. Total 6–30.`,
    note: `Behavioural scale for sedation / distress in PICU (Ambuel COMFORT, behavioural items per Ista et al., Pediatr Crit Care Med 2005;6(1):58-63; doi:10.1097/01.PCC.0000149318.40279.1A; PMID 15636661). Use the respiratory response item in ventilated children; in non-ventilated children score the same slot by crying: 1 = no crying, 2 = quietly crying / whimpering, 3 = moaning / sobbing, 4 = crying, 5 = screaming. Observe for a full 2 minutes before scoring. COMFORT-B has no pain-specific item — pair with FLACC or NRS for pain.`,
    max: 30,
    resultLabel: "COMFORT-B total",
    items: [
      { id: "alertness", label: "Alertness", type: "select",
        options: [[1, "Deeply asleep (1)"], [2, "Lightly asleep (2)"], [3, "Drowsy (3)"], [4, "Awake and alert (4)"], [5, "Hyper-alert (5)"]] },
      { id: "calmness", label: "Calmness / agitation", type: "select",
        options: [[1, "Calm (1)"], [2, "Slightly anxious (2)"], [3, "Anxious (3)"], [4, "Very anxious (4)"], [5, "Panicky (5)"]] },
      { id: "respiratory", label: "Respiratory response (ventilated) — or crying if not ventilated, see note", type: "select",
        options: [[1, "No spontaneous respiration / no coughing (1)"], [2, "Spontaneous respiration, no resistance to ventilation (2)"], [3, "Occasional cough or resistance to ventilator (3)"], [4, "Actively breathes against ventilator, regular coughing (4)"], [5, "Fights ventilator, coughing or choking (5)"]] },
      { id: "movement", label: "Physical movement", type: "select",
        options: [[1, "No movement (1)"], [2, "Occasional slight movements (2)"], [3, "Frequent slight movements (3)"], [4, "Vigorous movements of extremities only (4)"], [5, "Vigorous movements including torso and head (5)"]] },
      { id: "tone", label: "Muscle tone", type: "select",
        options: [[1, "Muscles totally relaxed, no tone (1)"], [2, "Reduced muscle tone (2)"], [3, "Normal muscle tone (3)"], [4, "Increased tone, flexion of fingers / toes (4)"], [5, "Extreme muscle rigidity, flexion of fingers / toes (5)"]] },
      { id: "facial", label: "Facial tension", type: "select",
        options: [[1, "Facial muscles totally relaxed (1)"], [2, "Facial tone normal, no tension evident (2)"], [3, "Tension evident in some facial muscles (3)"], [4, "Tension evident throughout facial muscles (4)"], [5, "Facial muscles contorted / grimacing (5)"]] }
    ],
    bands: [
      [6, 10, "Over-sedation — consider reducing sedative infusion / holding boluses, reassess."],
      [11, 22, "Adequate sedation — target range for most ventilated PICU patients."],
      [23, 30, "Under-sedation / distress — assess for pain, treat cause, adjust analgesia / sedation and reassess."]
    ]
  },

  "flacc": {
    formula: `FLACC = Face + Legs + Activity + Cry + Consolability, each 0–2. Total 0–10.`,
    note: `Merkel et al., Pediatr Nurs 1997;23(3):293-297 (PMID 9220806), for procedural / post-operative pain in children 2 months–7 years who cannot self-report; a revised version (r-FLACC) individualises descriptors for children with cognitive impairment. Observe for 1–5 minutes. Score what you see, then treat and re-score.`,
    max: 10,
    resultLabel: "FLACC total",
    items: [
      { id: "face", label: "Face", type: "select",
        options: [[0, "No particular expression or smile (0)"], [1, "Occasional grimace or frown, withdrawn, disinterested (1)"], [2, "Frequent–constant quivering chin, clenched jaw (2)"]] },
      { id: "legs", label: "Legs", type: "select",
        options: [[0, "Normal position or relaxed (0)"], [1, "Uneasy, restless, tense (1)"], [2, "Kicking, or legs drawn up (2)"]] },
      { id: "activity", label: "Activity", type: "select",
        options: [[0, "Lying quietly, normal position, moves easily (0)"], [1, "Squirming, shifting back and forth, tense (1)"], [2, "Arched, rigid or jerking (2)"]] },
      { id: "cry", label: "Cry", type: "select",
        options: [[0, "No cry, awake or asleep (0)"], [1, "Moans or whimpers, occasional complaint (1)"], [2, "Crying steadily, screams or sobs, frequent complaints (2)"]] },
      { id: "consolability", label: "Consolability", type: "select",
        options: [[0, "Content, relaxed (0)"], [1, "Reassured by occasional touching / hugging / talking, distractible (1)"], [2, "Difficult to console or comfort (2)"]] }
    ],
    bands: [
      [0, 0, "Comfortable — no pain behaviour observed."],
      [1, 3, "Mild pain / discomfort — non-pharmacological measures, consider simple analgesia."],
      [4, 6, "Moderate pain — give analgesia and re-score after it takes effect."],
      [7, 10, "Severe pain — prompt analgesia, senior review if not settling, look for a cause."]
    ]
  },

  "capd": {
    formula: `CAPD (Cornell Assessment of Pediatric Delirium, Traube 2014): 8 items. Items 1–4 are positive behaviours scored Never = 4 → Always = 0. Items 5–8 are negative behaviours, reverse-scored (Never = 0 → Always = 4). Total 0–32; ≥9 = delirium present.`,
    note: `Traube et al., Crit Care Med 2014;42(3):656-663 (doi:10.1097/CCM.0b013e3182a66b76; PMID 24145848). Score over the whole shift / observation period, with input from the bedside nurse and parents — a single snapshot under-scores. Items 1–4 below show their final points directly. Items 5–8 are entered on the same Never→Always scale and are REVERSED by the calculator (so for items 5–8, Never counts 0 and Always counts 4). Developmental anchor points matter in infants — judge against the child's baseline, and ask the parents. Validated from 0–21 years, including developmentally delayed children.`,
    resultLabel: "CAPD total",
    items: [
      { id: "eyecontact", label: "Item 1 — Makes eye contact with the caregiver (Never = 4, Always = 0)", type: "select",
        options: [[4, "Never (4)"], [3, "Rarely (3)"], [2, "Sometimes (2)"], [1, "Often (1)"], [0, "Always (0)"]] },
      { id: "purposeful", label: "Item 2 — Actions are purposeful (Never = 4, Always = 0)", type: "select",
        options: [[4, "Never (4)"], [3, "Rarely (3)"], [2, "Sometimes (2)"], [1, "Often (1)"], [0, "Always (0)"]] },
      { id: "aware", label: "Item 3 — Aware of his/her surroundings (Never = 4, Always = 0)", type: "select",
        options: [[4, "Never (4)"], [3, "Rarely (3)"], [2, "Sometimes (2)"], [1, "Often (1)"], [0, "Always (0)"]] },
      { id: "communicates", label: "Item 4 — Communicates needs and wants (Never = 4, Always = 0)", type: "select",
        options: [[4, "Never (4)"], [3, "Rarely (3)"], [2, "Sometimes (2)"], [1, "Often (1)"], [0, "Always (0)"]] },
      { id: "restless", label: "Item 5 — Restless (REVERSE-scored: Never counts 0, Always counts 4)", type: "select",
        options: [[4, "Never (scores 0)"], [3, "Rarely (scores 1)"], [2, "Sometimes (scores 2)"], [1, "Often (scores 3)"], [0, "Always (scores 4)"]] },
      { id: "inconsolable", label: "Item 6 — Inconsolable (REVERSE-scored: Never counts 0, Always counts 4)", type: "select",
        options: [[4, "Never (scores 0)"], [3, "Rarely (scores 1)"], [2, "Sometimes (scores 2)"], [1, "Often (scores 3)"], [0, "Always (scores 4)"]] },
      { id: "underactive", label: "Item 7 — Underactive: very little movement while awake (REVERSE-scored: Never counts 0, Always counts 4)", type: "select",
        options: [[4, "Never (scores 0)"], [3, "Rarely (scores 1)"], [2, "Sometimes (scores 2)"], [1, "Often (scores 3)"], [0, "Always (scores 4)"]] },
      { id: "slowresponse", label: "Item 8 — Takes a long time to respond to interactions (REVERSE-scored: Never counts 0, Always counts 4)", type: "select",
        options: [[4, "Never (scores 0)"], [3, "Rarely (scores 1)"], [2, "Sometimes (scores 2)"], [1, "Often (scores 3)"], [0, "Always (scores 4)"]] }
    ],
    compute: function (v) {
      var keys = ["eyecontact", "purposeful", "aware", "communicates", "restless", "inconsolable", "underactive", "slowresponse"];
      var missing = [];
      for (var i = 0; i < keys.length; i++) {
        if (v[keys[i]] === null || v[keys[i]] === undefined) missing.push(keys[i]);
      }
      if (missing.length) {
        return { lines: ["Score all 8 items to get a CAPD total."] };
      }
      var total = v.eyecontact + v.purposeful + v.aware + v.communicates
        + (4 - v.restless) + (4 - v.inconsolable) + (4 - v.underactive) + (4 - v.slowresponse);
      var lines = [
        "Items 1–4 as selected: " + (v.eyecontact + v.purposeful + v.aware + v.communicates) + " points.",
        "Items 5–8 after reversal: " + ((4 - v.restless) + (4 - v.inconsolable) + (4 - v.underactive) + (4 - v.slowresponse)) + " points."
      ];
      var verdict = total >= 9
        ? "CAPD ≥9 — delirium present. Start the delirium bundle: treat causes (pain, sepsis, electrolytes, drugs), day–night routine, mobilise, family presence, review anticholinergics / benzodiazepines."
        : "CAPD <9 — delirium not detected on this assessment. Keep screening each shift; hypoactive delirium is easy to miss.";
      return { total: total, max: 32, lines: lines, verdict: verdict };
    }
  },

  "wat1": {
    formula: `WAT-1 (Withdrawal Assessment Tool-1, Franck 2008): 10 items scored 0/1 from chart review and observation, plus time-to-calm scored 0/1/2. Total 0–12; ≥3 = withdrawal present.`,
    note: `Franck et al., Pediatr Crit Care Med 2008;9(6):573-580 (doi:10.1097/PCC.0b013e31818c8328; PMID 18838937). For iatrogenic withdrawal (opioids / benzodiazepines) in PICU. Items cover the previous 12 hours: check the chart for loose stools, vomiting and temperature, then do the 2-minute observation with a pre-stimulus SBS (State Behavioral Scale) score, a stimulus (voice, then touch) for startle and tone, and a post-stimulus time-to-calm. Start scoring once weaning begins; score twice daily. WAT-1 ≥3 has ~87% sensitivity / 88% specificity for withdrawal.`,
    max: 12,
    resultLabel: "WAT-1 total",
    items: [
      { id: "stools", label: "Loose / watery stools in the last 12 h", type: "check" },
      { id: "vomiting", label: "Vomiting, retching or gagging in the last 12 h", type: "check" },
      { id: "temperature", label: "Temperature >37.8 °C in the last 12 h", type: "check" },
      { id: "state", label: "State behaviour: SBS ≥ +1 (restless / agitated) pre-stimulus, or difficult to rouse", type: "check" },
      { id: "tremors", label: "Tremors (any, spontaneous or on stimulus)", type: "check" },
      { id: "sweating", label: "Sweating observed", type: "check" },
      { id: "movements", label: "Uncoordinated or repetitive movements (head turning, leg / arm flailing, torso arching)", type: "check" },
      { id: "yawning", label: "Yawning or sneezing (≥1 episode)", type: "check" },
      { id: "startle", label: "Startle to touch (moderate / severe)", type: "check" },
      { id: "tone", label: "Increased muscle tone", type: "check" },
      { id: "calm", label: "Time to calm after stimulus", type: "select",
        options: [[0, "Calms in <2 min (0)"], [1, "Calms in 2–5 min (1)"], [2, "Takes >5 min to calm (2)"]] }
    ],
    bands: [
      [0, 2, "Below threshold — withdrawal not indicated; continue the weaning plan and re-score twice daily."],
      [3, 12, "WAT-1 ≥3 — withdrawal present. Slow or hold the wean, consider a rescue dose / weaning-plan review, treat symptoms and re-score."]
    ]
  },

  "pards-sev": {
    formula: `PALICC-2 (2023) oxygenation indices: OI = mean airway pressure × FiO2 × 100 / PaO2 · OSI = mean airway pressure × FiO2 × 100 / SpO2 · P/F = PaO2 / FiO2 · S/F = SpO2 / FiO2 (FiO2 as a fraction).`,
    note: `Emeriaud et al. (PALICC-2), Pediatr Crit Care Med 2023;24(2):143-168 (doi:10.1097/PCC.0000000000003147; PMID 36661420). Enter FiO2 as a percentage (21–100). PaO2 is optional — without it, OSI and S/F are used. OSI and S/F are only valid when SpO2 ≤97%; above that the oxyhaemoglobin curve is flat and the indices underestimate severity. PARDS oxygenation severity is graded on invasive ventilation with PEEP ≥5 cmH2O. On full-face NIV CPAP/BiPAP ≥5 cmH2O, P/F ≤300 or S/F ≤264 defines possible (at-risk) PARDS. HFNC and other support do not meet PALICC-2 oxygenation criteria — indices are shown for information only. Always interpret with imaging (new infiltrate/s) and the absence of cardiac failure / fluid overload as the full explanation.`,
    resultLabel: "Oxygenation indices",
    items: [
      { id: "support", label: "Respiratory support type", type: "select",
        options: [[0, "Invasive mechanical ventilation (IMV), PEEP ≥5 cmH2O"], [1, "NIV — full-face CPAP / BiPAP ≥5 cmH2O"], [2, "HFNC or other support (not classifiable by PALICC-2 oxygenation criteria)"]] },
      { id: "mapaw", label: "Mean airway pressure (cmH2O)", type: "number", hint: "From the ventilator. Needed for OI / OSI." },
      { id: "fio2", label: "FiO2 (%)", type: "number", hint: "21–100." },
      { id: "pao2", label: "PaO2 (mmHg) — optional", type: "number", hint: "Arterial gas. Leave blank to use OSI / S/F." },
      { id: "spo2", label: "SpO2 (%)", type: "number", hint: "At the same time as the FiO2 / pressure above." }
    ],
    compute: function (v) {
      var lines = [];
      if (v.fio2 === null || v.fio2 === undefined || v.fio2 <= 0) {
        return { lines: ["Enter FiO2 (%) to calculate the oxygenation indices."] };
      }
      var f = v.fio2 / 100;
      var hasPao2 = v.pao2 !== null && v.pao2 !== undefined && v.pao2 > 0;
      var hasSpo2 = v.spo2 !== null && v.spo2 !== undefined && v.spo2 > 0;
      var hasMap = v.mapaw !== null && v.mapaw !== undefined && v.mapaw > 0;
      var oi = null, osi = null, pf = null, sf = null;
      if (hasPao2) pf = v.pao2 / f;
      if (hasSpo2) sf = v.spo2 / f;
      if (hasMap && hasPao2) oi = v.mapaw * f * 100 / v.pao2;
      if (hasMap && hasSpo2) osi = v.mapaw * f * 100 / v.spo2;
      function r1(x) { return Math.round(x * 10) / 10; }
      if (oi !== null) lines.push("OI = " + r1(oi));
      if (osi !== null) lines.push("OSI = " + r1(osi));
      if (pf !== null) lines.push("P/F = " + Math.round(pf));
      if (sf !== null) lines.push("S/F = " + Math.round(sf));
      if (!hasMap) lines.push("Mean airway pressure not entered — OI / OSI cannot be calculated.");
      if (!hasPao2 && !hasSpo2) lines.push("Enter PaO2 or SpO2 to calculate an index.");
      if (hasSpo2 && v.spo2 > 97 && (osi !== null || sf !== null)) {
        lines.push("Warning: SpO2 >97% — OSI and S/F are not valid above 97% (flat part of the dissociation curve); use PaO2-based OI / P/F if available.");
      }
      var verdict = "";
      if (v.support === 0) {
        if (oi !== null) {
          if (oi >= 16) verdict = "Severe PARDS (OI ≥16) — PALICC-2, on IMV with PEEP ≥5.";
          else if (oi >= 4) verdict = "Mild / moderate PARDS (OI 4 to <16) — PALICC-2 grades mild and moderate together by OI. Confirm PEEP ≥5 and the clinical / imaging criteria.";
          else verdict = "Oxygenation criterion not met (OI <4) — does not meet PARDS oxygenation threshold on IMV.";
        } else if (osi !== null) {
          if (v.spo2 > 97) verdict = "OSI not valid at SpO2 >97% — obtain a PaO2 and grade by OI.";
          else if (osi >= 12) verdict = "Severe PARDS (OSI ≥12) — PALICC-2, on IMV with PEEP ≥5.";
          else if (osi >= 5) verdict = "Mild / moderate PARDS (OSI 5 to <12) — PALICC-2, on IMV with PEEP ≥5.";
          else verdict = "Oxygenation criterion not met (OSI <5) — does not meet PARDS oxygenation threshold on IMV.";
        } else {
          verdict = "Cannot grade: enter mean airway pressure plus PaO2 (for OI) or SpO2 (for OSI).";
        }
      } else if (v.support === 1) {
        var nivMet = (pf !== null && pf <= 300) || (sf !== null && v.spo2 <= 97 && sf <= 264);
        if (pf === null && sf === null) {
          verdict = "Cannot assess: enter PaO2 (for P/F) or SpO2 (for S/F).";
        } else if (nivMet) {
          verdict = "Possible / at-risk PARDS on NIV (P/F ≤300 or S/F ≤264) with full-face CPAP / BiPAP ≥5 cmH2O — PALICC-2. Monitor closely; severity grading by OI / OSI applies once invasively ventilated.";
        } else if (sf !== null && v.spo2 > 97 && pf === null) {
          verdict = "S/F not valid at SpO2 >97% — obtain a PaO2 and assess by P/F.";
        } else {
          verdict = "NIV oxygenation criterion not met (P/F >300 and S/F >264).";
        }
      } else {
        verdict = "HFNC / other support: PALICC-2 oxygenation criteria for PARDS require IMV, or full-face NIV ≥5 cmH2O for possible PARDS. Indices above are for information and trending only.";
      }
      return { lines: lines, verdict: verdict };
    }
  }

});
