# Compare Means Analysis Modals – Test Suite Index

This README acts as a single gateway to every Jest & React-Testing-Library test that lives inside `components/Modals/Analyze/CompareMeans/*`.  If you are looking for details on how a particular modal is validated or where to add new coverage, start here.

---

## 🗂️ Directory Map

```
components/Modals/Analyze/CompareMeans/
├─ IndependentSamplesTTest/
│  └─ __tests__/
├─ OneSampleTTest/
│  └─ __tests__/
├─ OneWayAnova/
│  └─ __tests__/
└─ PairedSamplesTTest/
   └─ __tests__/
```

Each `__tests__` folder follows the same convention: **UI tests** target the main modal component, **hook tests** isolate business logic, and **utility tests** verify pure helpers.

---

## 🔬 Independent Samples T Test
Location: `IndependentSamplesTTest/__tests__/`

| File | Focus |
|------|-------|
| `IndependentSamplesTTest.test.tsx` | Renders the dialog, variable selection, group definition, test options, OK/Cancel/Reset logic, help-tour trigger. |
| `useIndependentSamplesTTestAnalysis.test.ts` | Worker communication, result aggregation, error handling for the `useIndependentSamplesTTestAnalysis` hook. |

---

## 📊 One Sample T Test
Location: `OneSampleTTest/__tests__/`

| File | Focus |
|------|-------|
| `OneSampleTTest.test.tsx` | UI & user-flow of the One Sample T Test modal (variable selection, test value, options, help tour). |
| `useOneSampleTTestAnalysis.test.ts` | Worker exchange, test value validation, store integration. |

---

## 📈 One Way ANOVA
Location: `OneWayAnova/__tests__/`

| File | Focus |
|------|-------|
| `OneWayAnova.test.tsx` | Main modal rendering, variable selection, factor variable, post-hoc tests, validation, buttons, help tour. |
| `useOneWayAnovaAnalysis.test.ts` | Grouping by factor variables, homogeneity tests, post-hoc analysis, result formatting. |

---

## 🔗 Paired Samples T Test
Location: `PairedSamplesTTest/__tests__/`

| File | Focus |
|------|-------|
| `PairedSamplesTTest.test.tsx` | UI rendering, paired variable selection, correlation analysis, OK/Cancel/Reset flows, help tour. |
| `usePairedSamplesTTestAnalysis.test.ts` | Worker payloads, paired data validation, result parsing, error states. |

---

### Adding New Tests
1. Place the file under the appropriate modal's `__tests__` directory.
2. Update the modal-specific README **and** this central index so future contributors can find it quickly.

---

_Last updated: <!-- KEEP THIS COMMENT: the CI tool replaces it with commit SHA & date -->_
