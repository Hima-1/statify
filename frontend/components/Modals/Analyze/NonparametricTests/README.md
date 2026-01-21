# Nonparametric Tests Analysis Modals – Test Suite Index

This README acts as a single gateway to every Jest & React-Testing-Library test that lives inside `components/Modals/Analyze/NonparametricTests/*`.  If you are looking for details on how a particular modal is validated or where to add new coverage, start here.

---

## 🗂️ Directory Map

```
components/Modals/Analyze/NonparametricTests/
├─ LegacyDialogs/
│  ├─ KIndependentSamples/
│  │  └─ __tests__/
│  ├─ KRelatedSamples/
│  │  └─ __tests__/
│  ├─ OneSample/
│  │  └─ __tests__/
│  ├─ Runs/
│  │  └─ __tests__/
│  └─ TwoIndependentSamples/
│     └─ __tests__/
└─ TwoRelatedSamples/
   └─ __tests__/
```

Each `__tests__` folder follows the same convention: **UI tests** target the main modal component, **hook tests** isolate business logic, and **utility tests** verify pure helpers.

---

## 🔬 Two Independent Samples
Location: `LegacyDialogs/TwoIndependentSamples/__tests__/`

| File | Focus |
|------|-------|
| `TwoIndependentSamples.test.tsx` | Renders the dialog, variable selection, group definition, test types (Mann-Whitney U, Kolmogorov-Smirnov Z), OK/Cancel/Reset logic, help-tour trigger. |
| `useTwoIndependentSamplesAnalysis.test.ts` | Worker communication, result aggregation, error handling for the `useTwoIndependentSamplesAnalysis` hook. |

---

## 📊 K Independent Samples
Location: `LegacyDialogs/KIndependentSamples/__tests__/`

| File | Focus |
|------|-------|
| `KIndependentSamples.test.tsx` | UI & user-flow of the K Independent Samples modal (variable selection, factor variable, Kruskal-Wallis test, help tour). |
| `useKIndependentSamplesAnalysis.test.ts` | Worker exchange, grouping by factor variables, result formatting. |

---

## 🔗 K Related Samples
Location: `LegacyDialogs/KRelatedSamples/__tests__/`

| File | Focus |
|------|-------|
| `KRelatedSamples.test.tsx` | Main modal rendering, variable selection, Friedman test, validation, buttons, help tour. |
| `useKRelatedSamplesAnalysis.test.ts` | Worker communication, related samples validation, result aggregation. |

---

## 📈 One Sample
Location: `LegacyDialogs/OneSample/__tests__/`

| File | Focus |
|------|-------|
| `OneSample.test.tsx` | UI rendering, variable selection, test types (Chi-square, Kolmogorov-Smirnov), OK/Cancel/Reset flows, help tour. |
| `useOneSampleAnalysis.test.ts` | Worker payloads, test type validation, result parsing, error states. |

---

## 🔄 Runs
Location: `LegacyDialogs/Runs/__tests__/`

| File | Focus |
|------|-------|
| `Runs.test.tsx` | UI & user-flow of the Runs Test modal (variable selection, cut point definition, test options, help tour). |
| `useRunsAnalysis.test.ts` | Worker exchange, cut point validation, store integration. |

---

## 🔗 Two Related Samples
Location: `TwoRelatedSamples/__tests__/`

| File | Focus |
|------|-------|
| `TwoRelatedSamples.test.tsx` | Renders the dialog, paired variable selection, test types (Wilcoxon Signed-Rank, Sign Test), OK/Cancel/Reset logic, help-tour trigger. |
| `useTwoRelatedSamplesAnalysis.test.ts` | Worker communication, paired data validation, result aggregation, error handling. |

---

### Adding New Tests
1. Place the file under the appropriate modal's `__tests__` directory.
2. Update the modal-specific README **and** this central index so future contributors can find it quickly.

---

_Last updated: <!-- KEEP THIS COMMENT: the CI tool replaces it with commit SHA & date -->_
