# Correlate Analysis Modals – Test Suite Index

This README acts as a single gateway to every Jest & React-Testing-Library test that lives inside `components/Modals/Analyze/Correlate/*`.  If you are looking for details on how a particular modal is validated or where to add new coverage, start here.

---

## 🗂️ Directory Map

```
components/Modals/Analyze/Correlate/
└─ Bivariate/
   └─ __tests__/
```

Each `__tests__` folder follows the same convention: **UI tests** target the main modal component, **hook tests** isolate business logic, and **utility tests** verify pure helpers.

---

## 🔗 Bivariate Correlation
Location: `Bivariate/__tests__/`

| File | Focus |
|------|-------|
| `Bivariate.test.tsx` | Renders the dialog, variable selection, correlation coefficients (Pearson, Spearman, Kendall's Tau), significance tests, OK/Cancel/Reset logic, help-tour trigger. |
| `useBivariateAnalysis.test.ts` | Worker communication, result aggregation, error handling for the `useBivariateAnalysis` hook. |

---

### Adding New Tests
1. Place the file under the appropriate modal's `__tests__` directory.
2. Update the modal-specific README **and** this central index so future contributors can find it quickly.

---

_Last updated: <!-- KEEP THIS COMMENT: the CI tool replaces it with commit SHA & date -->_
