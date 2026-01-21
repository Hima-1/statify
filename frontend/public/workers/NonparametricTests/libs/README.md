# NonparametricTests Libraries

Direktori ini berisi kelas-kelas kalkulator untuk berbagai jenis uji statistik nonparametrik. Setiap kelas dirancang untuk menangani jenis uji yang spesifik tanpa mengasumsikan distribusi data tertentu.

## Struktur File

### `twoIndependentSamples.js`
**Class:** `TwoIndependentSamplesCalculator`

Kalkulator untuk uji nonparametrik dua sampel independen, termasuk Mann-Whitney U, Kolmogorov-Smirnov Z, Moses Extreme Reactions, dan Wald-Wolfowitz Runs.

**Fitur:**
- Mann-Whitney U test
- Kolmogorov-Smirnov Z test
- Moses Extreme Reactions test
- Wald-Wolfowitz Runs test
- Statistik deskriptif untuk setiap kelompok
- Ranking dan sum of ranks
- Frequencies dan ranks analysis

**Constructor:**
```javascript
constructor({ variable1, data1, variable2, data2, options = {} }) {
  // variable1: objek definisi variabel dependen
  // data1: array data variabel dependen
  // variable2: objek definisi variabel grouping
  // data2: array data variabel grouping
  // options: { group1, group2, testType }
}
```

**Methods:**
- `getN()` - Mendapatkan total N
- `getGroup1N()`, `getGroup2N()` - Mendapatkan N untuk setiap kelompok
- `getFrequenciesRanks()` - Menghitung frequencies dan ranks
- `getTestStatisticsMannWhitneyU()` - Menghitung statistik Mann-Whitney U
- `getTestStatisticsKolmogorovSmirnovZ()` - Menghitung statistik Kolmogorov-Smirnov Z
- `getOutput()` - Mengambil semua hasil statistik

---

### `twoRelatedSamples.js`
**Class:** `TwoRelatedSamplesCalculator`

Kalkulator untuk uji nonparametrik dua sampel berpasangan, termasuk Wilcoxon Signed-Rank test dan Sign test.

**Fitur:**
- Wilcoxon Signed-Rank test
- Sign test
- Statistik deskriptif untuk perbedaan berpasangan
- Positive dan negative ranks
- Ties handling
- Frequencies analysis

**Constructor:**
```javascript
constructor({ variable1, data1, variable2, data2, options = {} }) {
  // variable1: objek definisi variabel pertama
  // data1: array data variabel pertama
  // variable2: objek definisi variabel kedua
  // data2: array data variabel kedua
  // options: { testType }
}
```

**Methods:**
- `getFrequencies()` - Menghitung frequencies
- `getTestStatisticsWilcoxonSignedRank()` - Menghitung statistik Wilcoxon Signed-Rank
- `getTestStatisticsSignTest()` - Menghitung statistik Sign Test
- `getOutput()` - Mengambil semua hasil statistik

---

### `kIndependentSamples.js`
**Class:** `KIndependentSamplesCalculator`

Kalkulator untuk uji nonparametrik k sampel independen, termasuk Kruskal-Wallis test.

**Fitur:**
- Kruskal-Wallis test
- Statistik deskriptif untuk setiap kelompok
- Overall ranking
- H-statistik dan chi-square
- Frequencies dan ranks analysis

**Constructor:**
```javascript
constructor({ variable1, data1, variable2, data2, options = {} }) {
  // variable1: objek definisi variabel dependen
  // data1: array data variabel dependen
  // variable2: objek definisi variabel grouping
  // data2: array data variabel grouping
  // options: { testType }
}
```

**Methods:**
- `getFrequenciesRanks()` - Menghitung frequencies dan ranks
- `getTestStatisticsKruskalWallis()` - Menghitung statistik Kruskal-Wallis
- `getOutput()` - Mengambil semua hasil statistik

---

### `kRelatedSamples.js`
**Class:** `KRelatedSamplesCalculator`

Kalkulator untuk uji nonparametrik k sampel berpasangan, termasuk Friedman test.

**Fitur:**
- Friedman test
- Statistik deskriptif untuk setiap variabel
- Ranking per subject
- Chi-square statistik
- Frequencies analysis

**Constructor:**
```javascript
constructor({ variable, data, options = {} }) {
  // variable: array objek definisi variabel
  // data: array of arrays data untuk setiap variabel
  // options: { testType }
}
```

**Methods:**
- `getFrequencies()` - Menghitung frequencies
- `getTestStatisticsFriedman()` - Menghitung statistik Friedman
- `getOutput()` - Mengambil semua hasil statistik

---

### `runs.js`
**Class:** `RunsTestCalculator`

Kalkulator untuk uji runs yang menguji randomness dalam sequence data.

**Fitur:**
- Runs test untuk binary data
- Runs test untuk continuous data (median split)
- Z-statistik
- Exact dan asymptotic p-values
- Runs count dan expected runs

**Constructor:**
```javascript
constructor({ variable, data, options = {} }) {
  // variable: objek definisi variabel
  // data: array data variabel
  // options: { testType, splitMethod }
}
```

**Methods:**
- `getTestStatisticsRuns()` - Menghitung statistik runs test
- `getOutput()` - Mengambil semua hasil statistik

---

### `chiSquare.js`
**Class:** `ChiSquareTestCalculator`

Kalkulator untuk uji chi-square, termasuk Goodness of Fit test dan Test of Independence.

**Fitur:**
- Goodness of Fit test
- Test of Independence (contingency table)
- Chi-square statistik
- Degrees of freedom
- Expected frequencies
- Frequencies analysis

**Constructor:**
```javascript
constructor({ variable, data, options = {} }) {
  // variable: objek definisi variabel
  // data: array data variabel
  // options: { testType, expectedValues }
}
```

**Methods:**
- `getFrequencies()` - Menghitung frequencies
- `getTestStatisticsChiSquare()` - Menghitung statistik chi-square
- `getOutput()` - Mengambil semua hasil statistik

---

### `descriptiveStatistics.js`
**Class:** `DescriptiveStatisticsCalculator`

Kalkulator untuk statistik deskriptif nonparametrik yang digunakan oleh uji-uji lain.

**Fitur:**
- Median dan quartiles
- Percentiles
- Mode
- Range dan interquartile range
- Skewness dan kurtosis (nonparametric)
- Outlier detection

**Constructor:**
```javascript
constructor({ variable, data, options = {} }) {
  // variable: objek definisi variabel
  // data: array data variabel
  // options: { statisticsOptions }
}
```

**Methods:**
- `getDescriptiveStatistics()` - Menghitung statistik deskriptif
- `getOutput()` - Mengambil semua hasil statistik

---

### `utils.js`
**File:** Utilitas bersama

Berisi fungsi-fungsi utilitas yang digunakan oleh semua kalkulator dalam direktori ini.

**Fungsi Utama:**
- `checkIsMissing(value, missing, isNumericType)` - Memeriksa missing values
- `isNumeric(value)` - Memeriksa apakah nilai numerik
- `rankData(values)` - Mengkonversi data ke ranking
- `handleTies(ranks)` - Menangani ties dalam ranking
- `calculateMedian(values)` - Menghitung median
- `calculatePercentile(values, p)` - Menghitung percentile
- `calculateChiSquare(observed, expected)` - Menghitung chi-square
- `calculateZScore(statistic, expected, stdError)` - Menghitung z-score

## Prinsip Desain

1. **Konsistensi Interface**: Semua kelas kalkulator mengikuti pola yang sama:
   - Constructor menerima objek dengan struktur yang konsisten
   - Method `getOutput()` mengembalikan hasil lengkap
   - Error handling yang konsisten
   - Memoization untuk optimasi performa

2. **Modularitas**: Setiap kelas menangani satu jenis uji spesifik

3. **Reusability**: Fungsi utilitas dapat digunakan oleh semua kalkulator

4. **Performance**: Algoritma yang efisien dengan memoization

5. **Accuracy**: Implementasi yang akurat sesuai dengan standar statistik nonparametrik

## Penggunaan

Setiap kelas kalkulator dapat digunakan secara independen atau melalui manager:

```javascript
// Penggunaan langsung
const calculator = new TwoIndependentSamplesCalculator({
  variable1: { name: "Score", measure: "scale" },
  data1: [85, 90, 78, 92, 88, 75, 82, 79, 85, 90],
  variable2: { name: "Group", measure: "nominal" },
  data2: ["A", "A", "A", "A", "A", "B", "B", "B", "B", "B"],
  options: { 
    group1: "A", 
    group2: "B", 
    testType: { mannWhitneyU: true } 
  }
});
const results = calculator.getOutput();

// Penggunaan melalui manager (direkomendasikan)
// Lihat README.md di direktori parent
```

## Output Format

Setiap uji nonparametrik mengembalikan struktur hasil yang konsisten:

### Two Independent Samples (Mann-Whitney U, Kolmogorov-Smirnov Z)
```javascript
{
  variable1: { name, label, measure },
  variable2: { name, label, measure },
  frequenciesRanks: {
    group1: { N, MeanRank, SumOfRanks },
    group2: { N, MeanRank, SumOfRanks }
  },
  testStatisticsMannWhitneyU: {
    U: 6.0,
    UPrime: 19.0,
    Z: -1.26,
    pValue: 0.21
  },
  testStatisticsKolmogorovSmirnovZ: {
    Z: 1.5,
    pValue: 0.12
  },
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variableName: string,
    variableLabel: string
  }
}
```

### Two Related Samples (Wilcoxon Signed-Rank, Sign Test)
```javascript
{
  variable1: { name, label, measure },
  variable2: { name, label, measure },
  frequencies: {
    negativeRanks: { N, MeanRank, SumOfRanks },
    positiveRanks: { N, MeanRank, SumOfRanks },
    ties: { N }
  },
  testStatisticsWilcoxonSignedRank: {
    Z: -2.02,
    pValue: 0.043
  },
  testStatisticsSignTest: {
    S: 5,
    pValue: 0.031
  },
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variableName: string,
    variableLabel: string
  }
}
```

### K Independent Samples (Kruskal-Wallis)
```javascript
{
  variable1: { name, label, measure },
  variable2: { name, label, measure },
  frequenciesRanks: {
    group1: { N, MeanRank, SumOfRanks },
    group2: { N, MeanRank, SumOfRanks },
    group3: { N, MeanRank, SumOfRanks }
  },
  testStatisticsKruskalWallis: {
    H: 4.50,
    df: 2,
    pValue: 0.105
  },
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variableName: string,
    variableLabel: string
  }
}
```

### K Related Samples (Friedman)
```javascript
{
  variable: [{ name, label, measure }],
  frequencies: {
    variable1: { N, MeanRank },
    variable2: { N, MeanRank },
    variable3: { N, MeanRank }
  },
  testStatisticsFriedman: {
    chiSquare: 10.0,
    df: 2,
    pValue: 0.007
  },
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variableName: string,
    variableLabel: string
  }
}
```

### Runs Test
```javascript
{
  variable: { name, label, measure },
  testStatisticsRuns: {
    runsCount: 7,
    expectedRuns: 6.0,
    varianceRuns: 2.5,
    Z: 0.63,
    pValue: 0.53
  },
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variableName: string,
    variableLabel: string
  }
}
```

### Chi-Square Test
```javascript
{
  variable: { name, label, measure },
  frequencies: [
    { category: "A", observed: 25, expected: 25 },
    { category: "B", observed: 30, expected: 25 },
    { category: "C", observed: 20, expected: 25 }
  ],
  testStatisticsChiSquare: {
    chiSquare: 2.0,
    df: 2,
    pValue: 0.368
  },
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variableName: string,
    variableLabel: string
  }
}
```

## Testing

Setiap kelas kalkulator memiliki unit tests di direktori `__tests__/` yang memastikan:
- Akurasi perhitungan nonparametrik
- Penanganan edge cases (ties, small samples)
- Validasi input
- Konsistensi output
- Penanganan missing values

## Extensibility

Untuk menambah uji nonparametrik baru:
1. Buat file baru dengan pola yang sama
2. Implementasikan interface yang konsisten
3. Tambahkan unit tests
4. Daftarkan di manager parent

## Best Practices

1. **Pemilihan Uji Nonparametrik**:
   - Mann-Whitney U: Dua sampel independen
   - Wilcoxon Signed-Rank: Dua sampel berpasangan
   - Kruskal-Wallis: K sampel independen
   - Friedman: K sampel berpasangan
   - Runs Test: Randomness testing
   - Chi-square: Categorical data

2. **Interpretasi Hasil**:
   - Perhatikan signifikansi statistik
   - Pertimbangkan effect size
   - Evaluasi asumsi yang diperlukan

3. **Penanganan Data**:
   - Periksa missing values
   - Validasi tipe data
   - Pertimbangkan ties dalam ranking
