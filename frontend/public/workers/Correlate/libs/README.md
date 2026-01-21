# Correlate Libraries

Direktori ini berisi kelas-kelas kalkulator untuk berbagai jenis analisis korelasi. Setiap kelas dirancang untuk menangani jenis korelasi yang spesifik dengan antarmuka yang konsisten.

## Struktur File

### `bivariate.js`
**Class:** `BivariateCalculator`

Kalkulator utama untuk berbagai jenis korelasi bivariat yang dapat menangani Pearson, Spearman, Kendall's Tau-b, dan Partial Correlation.

**Fitur:**
- Pearson Correlation (korelasi linear)
- Spearman Correlation (korelasi rank)
- Kendall's Tau-b (korelasi ordinal)
- Partial Correlation (korelasi parsial)
- Descriptive statistics (means and standard deviations)
- Significance testing
- Flag significant correlations
- Missing value handling (listwise/pairwise deletion)
- Control variables support

**Constructor:**
```javascript
constructor({ variable, data, options = {} }) {
  // variable: array objek definisi variabel
  // data: array of arrays data untuk setiap variabel
  // options: { 
  //   correlationCoefficient, testOfSignificance, 
  //   flagSignificantCorrelations, statisticsOptions,
  //   partialCorrelationKendallsTauB, missingValuesOptions,
  //   controlVariables, controlData 
  // }
}
```

**Methods:**
- `getDescriptiveStatistics()` - Menghitung statistik deskriptif
- `getPearsonCorrelation(variable1, variable2)` - Menghitung korelasi Pearson
- `getSpearmanCorrelation(variable1, variable2)` - Menghitung korelasi Spearman
- `getKendallsTauBCorrelation(variable1, variable2)` - Menghitung korelasi Kendall's Tau-b
- `getPartialCorrelation(variable1, variable2, controlVariable)` - Menghitung korelasi parsial
- `getOutput()` - Mengambil semua hasil statistik

**Jenis Analisis yang Didukung:**

#### Pearson Correlation
- Korelasi linear antara dua variabel interval/rasio
- Mengasumsikan linearitas dan normalitas
- Rumus: r = Σ(x-x̄)(y-ȳ) / √[Σ(x-x̄)² × Σ(y-ȳ)²]

#### Spearman Correlation
- Korelasi rank antara dua variabel ordinal
- Tidak mengasumsikan linearitas atau normalitas
- Menggunakan ranking data

#### Kendall's Tau-b
- Korelasi ordinal yang mengukur concordance
- Lebih robust terhadap outliers
- Cocok untuk data ordinal
- Menangani ties dengan benar

#### Partial Correlation
- Korelasi antara dua variabel dengan mengontrol variabel ketiga
- Menghilangkan pengaruh variabel kontrol
- Berguna untuk analisis multivariat

---

### `utils.js`
**File:** Utilitas bersama

Berisi fungsi-fungsi utilitas yang digunakan oleh semua kalkulator dalam direktori ini.

**Fungsi Utama:**
- `checkIsMissing(value, missing, isNumericType)` - Memeriksa missing values
- `isNumeric(value)` - Memeriksa apakah nilai numerik
- `calculateMean(values)` - Menghitung rata-rata
- `calculateStdDev(values, mean)` - Menghitung standar deviasi
- `calculateCovariance(x, y, xMean, yMean)` - Menghitung kovarian
- `calculateCorrelation(covariance, xStdDev, yStdDev)` - Menghitung korelasi
- `rankData(values)` - Mengkonversi data ke ranking
- `calculatePartialCorrelation(r12, r13, r23)` - Menghitung korelasi parsial
- `calculateSignificance(r, n, correlationType)` - Menghitung signifikansi

## Prinsip Desain

1. **Konsistensi Interface**: Semua kelas kalkulator mengikuti pola yang sama:
   - Constructor menerima objek dengan struktur yang konsisten
   - Method `getOutput()` mengembalikan hasil lengkap
   - Error handling yang konsisten
   - Memoization untuk optimasi performa

2. **Modularitas**: Setiap jenis korelasi dapat dihitung secara independen

3. **Reusability**: Fungsi utilitas dapat digunakan oleh semua kalkulator

4. **Performance**: Algoritma yang efisien dengan memoization

5. **Accuracy**: Implementasi yang akurat sesuai dengan standar statistik

## Penggunaan

Setiap kelas kalkulator dapat digunakan secara independen atau melalui manager:

```javascript
// Penggunaan langsung
const calculator = new BivariateCalculator({
  variable: [
    { name: "Age", measure: "scale" },
    { name: "Income", measure: "scale" }
  ],
  data: [
    [25, 30, 35, 40, 45],
    [30000, 45000, 55000, 65000, 75000]
  ],
  options: {
    correlationCoefficient: { pearson: true },
    testOfSignificance: true,
    statisticsOptions: { meansAndStandardDeviations: true }
  }
});
const results = calculator.getOutput();

// Penggunaan melalui manager (direkomendasikan)
// Lihat README.md di direktori parent
```

## Output Format

Setiap analisis korelasi mengembalikan struktur hasil yang konsisten:

```javascript
{
  descriptiveStatistics: [
    { variable: "Age", N: 5, Mean: 35.0, StdDev: 7.91 }
  ],
  correlation: [
    {
      variable1: "Age",
      variable2: "Income",
      pearsonCorrelation: { 
        correlation: 0.98, 
        significance: 0.003, 
        N: 5 
      },
      kendallsTauBCorrelation: { 
        correlation: 0.95, 
        significance: 0.008, 
        N: 5 
      },
      spearmanCorrelation: { 
        correlation: 0.96, 
        significance: 0.005, 
        N: 5 
      }
    }
  ],
  partialCorrelation: [
    {
      controlVariable: "Education",
      variable1: "Age",
      variable2: "Income",
      partialCorrelation: 0.85
    }
  ],
  matrixValidation: {
    hasInvalidCorrelations: boolean,
    hasInvalidNs: boolean,
    invalidCorrelations: array,
    invalidNs: array
  },
  metadata: [
    {
      hasInsufficientData: boolean,
      insufficientType: array,
      variableLabel: string,
      variableName: string,
      totalData: number,
      validData: number
    }
  ]
}
```

## Testing

Setiap kelas kalkulator memiliki unit tests di direktori `__tests__/` yang memastikan:
- Akurasi perhitungan korelasi
- Penanganan edge cases (perfect correlation, no correlation)
- Validasi input
- Konsistensi output
- Penanganan missing values

## Extensibility

Untuk menambah jenis korelasi baru:
1. Tambahkan method baru di `BivariateCalculator`
2. Implementasikan algoritma korelasi yang sesuai
3. Tambahkan unit tests
4. Update dokumentasi

## Best Practices

1. **Pemilihan Jenis Korelasi**:
   - Pearson: Data interval/rasio, linear relationship
   - Spearman: Data ordinal, monotonic relationship
   - Kendall: Data ordinal, robust terhadap outliers
   - Partial: Mengontrol variabel ketiga

2. **Interpretasi Hasil**:
   - Perhatikan signifikansi statistik
   - Pertimbangkan effect size
   - Evaluasi asumsi yang diperlukan

3. **Penanganan Data**:
   - Periksa missing values
   - Validasi tipe data
   - Pertimbangkan outliers
   - Pilih missing value strategy (listwise vs pairwise)
