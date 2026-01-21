# CompareMeans Libraries

Direktori ini berisi kelas-kelas kalkulator untuk berbagai jenis analisis perbandingan rata-rata. Setiap kelas dirancang untuk menangani jenis analisis statistik yang spesifik dengan antarmuka yang konsisten.

## Struktur File

### `oneSampleTTest.js`
**Class:** `OneSampleTTestCalculator`

Kalkulator untuk uji t satu sampel yang membandingkan rata-rata sampel dengan nilai hipotesis.

**Fitur:**
- Perhitungan statistik deskriptif (N, Mean, StdDev, SEMean)
- Uji t statistik dengan degrees of freedom
- Confidence interval untuk mean difference
- P-value calculation
- Test value customization
- Missing value handling

**Constructor:**
```javascript
constructor({ variable1, data1, options = {} }) {
  // variable1: objek definisi variabel
  // data1: array data untuk variabel
  // options: { testValue, confidenceLevel, estimateEffectSize }
}
```

**Methods:**
- `getN()` - Mendapatkan total N
- `getValidN()` - Mendapatkan jumlah data valid
- `getOneSampleStatistics()` - Menghitung statistik deskriptif
- `getOneSampleTest()` - Menghitung hasil uji t-test
- `getOutput()` - Mengambil semua hasil statistik

---

### `independentSamplesTTest.js`
**Class:** `IndependentSamplesTTestCalculator`

Kalkulator untuk uji t sampel independen yang membandingkan rata-rata dua kelompok yang tidak saling berhubungan.

**Fitur:**
- Statistik deskriptif untuk setiap kelompok
- Group definition (specified values atau cut point)
- Levene's test untuk homogenitas varian
- Uji t dengan asumsi varian sama dan tidak sama
- Confidence interval untuk perbedaan mean


**Constructor:**
```javascript
constructor({ variable1, data1, variable2, data2, options = {} }) {
  // variable1: objek definisi variabel dependen
  // data1: array data variabel dependen
  // variable2: objek definisi variabel grouping
  // data2: array data variabel grouping
  // options: { defineGroups, group1, group2, cutPointValue, estimateEffectSize }
}
```

**Methods:**
- `getGroupStatistics()` - Menghitung statistik untuk setiap kelompok
- `getLevenesTest()` - Menghitung Levene's test
- `getIndependentSamplesTest()` - Menghitung hasil uji t-test
- `getOutput()` - Mengambil semua hasil statistik

---

### `pairedSamplesTTest.js`
**Class:** `PairedSamplesTTestCalculator`

Kalkulator untuk uji t sampel berpasangan yang membandingkan rata-rata dua kelompok yang saling berhubungan.

**Fitur:**
- Statistik deskriptif untuk setiap variabel
- Paired differences calculation
- Correlation analysis
- Uji t untuk perbedaan mean
- Confidence interval untuk mean difference

**Constructor:**
```javascript
constructor({ variable1, data1, variable2, data2, options = {} }) {
  // variable1: objek definisi variabel pertama
  // data1: array data variabel pertama
  // variable2: objek definisi variabel kedua
  // data2: array data variabel kedua
  // options: { confidenceLevel, estimateEffectSize }
}
```

**Methods:**
- `getStatistics()` - Menghitung statistik deskriptif untuk kedua variabel
- `getCorrelations()` - Menghitung korelasi antara variabel
- `getPairedSamplesTest()` - Menghitung hasil uji t-test berpasangan
- `getOutput()` - Mengambil semua hasil statistik

---

### `oneWayAnova.js`
**Class:** `OneWayAnovaCalculator`

Kalkulator untuk analisis varians satu arah (One-Way ANOVA) yang membandingkan rata-rata lebih dari dua kelompok.

**Fitur:**
- Statistik deskriptif untuk setiap kelompok dan total
- ANOVA table (sum of squares, degrees of freedom, mean squares)
- F-statistik dan p-value
- Homogeneity of variance tests
- Post-hoc tests (Tukey, Duncan)
- Homogeneous subsets

**Constructor:**
```javascript
constructor({ variable1, data1, variable2, data2, options = {} }) {
  // variable1: objek definisi variabel dependen
  // data1: array data variabel dependen
  // variable2: objek definisi variabel faktor
  // data2: array data variabel faktor
  // options: { statisticsOptions, equalVariancesAssumed, estimateEffectSize }
}
```

**Methods:**
- `groupDataByFactor()` - Mengelompokkan data berdasarkan faktor
- `calculateDescriptiveStatistics()` - Menghitung statistik deskriptif
- `calculateHomogeneityOfVariance()` - Menghitung uji homogenitas varian
- `calculateAnovaStatistics()` - Menghitung statistik ANOVA
- `calculateTukeyHSD()` - Menghitung post-hoc Tukey
- `calculateHomogeneousSubsets()` - Menghitung homogeneous subsets
- `getOutput()` - Mengambil semua hasil statistik

---

### `utils.js`
**File:** Utilitas bersama

Berisi fungsi-fungsi utilitas yang digunakan oleh semua kalkulator dalam direktori ini.

**Fungsi Utama:**
- `checkIsMissing(value, missing, isNumericType)` - Memeriksa missing values
- `isNumeric(value)` - Memeriksa apakah nilai numerik
- `calculateMean(values)` - Menghitung rata-rata
- `calculateStdDev(values, mean)` - Menghitung standar deviasi
- `calculateStdError(stdDev, n)` - Menghitung standar error
- `calculateConfidenceInterval(mean, stdError, confidenceLevel, df)` - Menghitung confidence interval
- `calculateEffectSize(mean1, mean2, pooledStdDev)` - Menghitung Cohen's d

## Prinsip Desain

1. **Konsistensi Interface**: Semua kelas kalkulator mengikuti pola yang sama:
   - Constructor menerima objek dengan struktur yang konsisten
   - Method `getOutput()` mengembalikan hasil lengkap
   - Error handling yang konsisten
   - Memoization untuk optimasi performa

2. **Modularitas**: Setiap kelas menangani satu jenis analisis spesifik

3. **Reusability**: Fungsi utilitas dapat digunakan oleh semua kalkulator

4. **Performance**: Algoritma yang efisien dengan memoization

5. **Accuracy**: Implementasi yang akurat sesuai dengan standar statistik

## Penggunaan

Setiap kelas kalkulator dapat digunakan secara independen atau melalui manager:

```javascript
// Penggunaan langsung
const calculator = new OneSampleTTestCalculator({
  variable1: { name: "Age", measure: "scale" },
  data1: [25, 30, 35, 40, 45],
  options: { testValue: 30, confidenceLevel: 0.95 }
});
const results = calculator.getOutput();

// Penggunaan melalui manager (direkomendasikan)
// Lihat README.md di direktori parent
```

## Output Format

Setiap kalkulator mengembalikan struktur hasil yang konsisten:

### One Sample T Test
```javascript
{
  variable1: { name, label, measure },
  oneSampleStatistics: { N, Mean, StdDev, SEMean },
  oneSampleTest: { T, DF, PValue, MeanDifference, Lower, Upper },
  metadata: {
    hasInsufficientData: boolean,
    variableName: string,
    variableLabel: string,
    insufficientType: array
  }
}
```

### Independent Samples T Test
```javascript
{
  variable1: { name, label, measure },
  groupStatistics: {
    group1: { label, N, Mean, StdDev, SEMean },
    group2: { label, N, Mean, StdDev, SEMean }
  },
  independentSamplesTest: {
    levene: { F, Sig },
    equalVariances: {
      t, df, sig, meanDifference, stdErrorDifference,
      confidenceInterval: { lower, upper }
    },
    unequalVariances: {
      t, df, sig, meanDifference, stdErrorDifference,
      confidenceInterval: { lower, upper }
    }
  },
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variableName: string,
    variableLabel: string
  }
}
```

### Paired Samples T Test
```javascript
{
  variable1: { name, label, measure },
  variable2: { name, label, measure },
  pairedSamplesStatistics: {
    group1: { label, N, Mean, StdDev, SEMean },
    group2: { label, N, Mean, StdDev, SEMean }
  },
  pairedSamplesCorrelation: {
    correlationLabel, N, Correlation, correlationPValue
  },
  pairedSamplesTest: {
    label, Mean, StdDev, SEMean, LowerCI, UpperCI, t, df, pValue
  },
  metadata: {
    pair: string,
    hasInsufficientData: boolean,
    insufficientType: array,
    variable1Label: string,
    variable1Name: string,
    variable2Label: string,
    variable2Name: string
  }
}
```

### One Way ANOVA
```javascript
{
  variable1: { name, label, measure },
  oneWayAnova: {
    sumOfSquares: { between, within, total },
    degreesOfFreedom: { between, within, total },
    meanSquare: { between, within },
    F, Sig
  },
  descriptives: [
    { group, N, Mean, StdDev, StdError, LowerCI, UpperCI }
  ],
  homogeneityOfVariances: [
    { statistic, df1, df2, Sig }
  ],
  multipleComparisons: [
    { group1, group2, meanDifference, stdError, Sig, lowerCI, upperCI }
  ],
  homogeneousSubsets: [
    { method, subsets: [{ group, N, subset }] }
  ],
  metadata: {
    hasInsufficientData: boolean,
    insufficientType: array,
    variable1Label: string,
    variable2Label: string,
    variable1Name: string,
    variable2Name: string
  }
}
```

## Testing

Setiap kelas kalkulator memiliki unit tests di direktori `__tests__/` yang memastikan:
- Akurasi perhitungan
- Penanganan edge cases
- Validasi input
- Konsistensi output
- Penanganan missing values

## Extensibility

Untuk menambah kalkulator baru:
1. Buat file baru dengan pola yang sama
2. Implementasikan interface yang konsisten
3. Tambahkan unit tests
4. Daftarkan di manager parent
