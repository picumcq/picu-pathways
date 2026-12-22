# PICU Pathways — Phase 2 Content Spec (read fully before writing)

You are writing clinical content files for a pediatric intensive care reference app.
The app is a DRAFT pending the owner's clinical review — but content must still be
accurate, guideline-grounded, and written to a bedside-usable standard.

## File format (exact)

Each content file is plain JavaScript, loaded after data.js. Use ONLY these patterns:

### Pathways
```js
/* PICU Pathways — Phase 2 content: <Batch name> */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "pathway-id": {
    presentation: `...`,
    differentials: `...`,
    investigations: `...`,
    treatment: `...`,
    escalation: `...`,
    pitfalls: `...`,
    sources: `...`
  }
});
```

### Drugs
```js
"use strict";
Object.assign(DRUG_CONTENT, {
  "drug-id": { dosePerKg: 0.01, infusion: `...`, preparation: `...`, renal: `...`, contraindications: `...`, sideEffects: `...` }
});
```
- `dosePerKg` is a NUMBER (single standard dose or typical starting rate). The full range
  goes in the `infusion` / `preparation` text. Do NOT change `doseUnit` (already set in data.js).
- If a drug's dose is genuinely contested with no defensible single value, set
  `dosePerKg: null` and put the full dosing discussion in the text fields.

### Scores / criteria
```js
"use strict";
Object.assign(SCORE_DEFS, {
  "score-id": {
    formula: `Short formula / structure line shown above the form.`,
    note: `Caveats, age bands, how to use.`,
    max: 17,                       // optional, for sum scores
    resultLabel: "Total score",    // optional
    items: [
      { id: "stridor", label: "Stridor", type: "select",
        options: [[0, "None (0)"], [1, "When agitated (1)"], [2, "At rest (2)"]] },
      { id: "fever5", label: "Fever ≥ 5 days", type: "check" },
      { id: "map", label: "Mean arterial pressure (mmHg)", type: "number", hint: "..." }
    ],
    // EITHER bands (for sum scores):
    bands: [[0, 2, "Mild — ..."], [3, 5, "Moderate — ..."]],
    // OR a compute function (for checklists / formula scores):
    compute: function (v) {
      // v maps item id -> number (selects/checks) or number|null (number inputs)
      return { total: 3, lines: ["line shown under the total"], verdict: "Interpretation text" };
    }
  }
});
```
- Select option values are the POINTS for that option (unless compute uses them raw).
- In labels, put the points in brackets at the end, e.g. "At rest (2)".
- `compute` may return `{ total, max, lines: [...], verdict: "..." }` — total/lines/verdict all optional.
- Handle null number inputs gracefully (ask for the missing value in a line, no NaN).

## Text formatting inside pathway sections

- One statement per line. The renderer turns lines into paragraphs/list items.
- Lines starting with `• ` become bullets. Lines starting with `1. `, `2. ` … become numbered steps.
- `**text**` renders bold. Use bold for drug names, doses, and threshold values.
- Use backtick template strings. NEVER use a backtick or `${` inside the text.
- Plain ASCII where possible except standard symbols: → ≥ ≤ · × ⁺ ⁻ ₂ (subscripts ok).

## Clinical style rules (pathways)

Model: the adult "ICU Clinical Pathways" site — tight, structured, bedside. NOT textbook prose.
- Presentation: 3–5 lines — who gets it, key signs, severity markers, immediate ABCDE note.
- Differentials: 4–8 bullets, most dangerous / most common first.
- Investigations: 4–7 lines — bedside first, then labs/imaging, with decision thresholds.
- Immediate Treatment: 5–9 NUMBERED steps, in the order you would do them.
  **Bold every drug dose.** All doses per kg (with max dose where one exists),
  fluids in mL/kg, energies in J/kg, infusion rates in mcg/kg/min.
- Escalation: 3–5 lines — triggers and destination (HDU/PICU/theatre/ECMO centre…).
- Pitfalls: 3–5 bullets — classic errors and missed diagnoses.
- Sources: 1–3 lines — the actual guideline / reference used, with year
  (e.g. "Surviving Sepsis Campaign International Guidelines for Children, 2020").
- Length: roughly 60–140 words per section (treatment up to ~180). Tight beats complete.

## Accuracy rules

- Follow current international guidelines and standard PICU references only
  (SSC Children 2020, PALICC-2 2023, Brain Trauma Foundation 2019, AHA PALS 2020,
  KDIGO, ISPAD 2022 for DKA, AHA/CDC criteria, ELSO Red Book, standard pediatric
  pharmacology / Lexicomp-style dosing).
- NO invented doses. If you are not confident of a specific number, state the
  approach and the threshold qualitatively rather than fabricating a value.
- Every drug dose must be weight-based. State max doses for bolus drugs.
- Write in English. Use generic drug names.

## After writing your file

Run: `node --check <your file>` — it must pass. Then load-test:
`node -e "global.PATHWAY_CONTENT={};global.DRUG_CONTENT={};global.SCORE_DEFS={};require('<abs path>');console.log(Object.keys(global.PATHWAY_CONTENT).length)"`
(adjust registry name to your file) and report the count of ids you filled.
