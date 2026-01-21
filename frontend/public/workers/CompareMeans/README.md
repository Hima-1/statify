# Arsitektur & Panduan Worker Compare Means

Dokumen ini menjelaskan arsitektur dan cara penggunaan sistem *Web Worker* untuk analisis perbandingan rata-rata—meliputi prosedur `One Sample T Test`, `Independent Samples T Test`, `Paired Samples T Test`, `One Way ANOVA`, dan post-hoc tests.

## Perubahan Arsitektur (2025-07)
Sejak refaktor terbaru, semua jenis analisis perbandingan rata-rata menggunakan satu *worker* terpusat:

| Tipe Analisis | Worker Script |
| ------------- | ------------- |
| One Sample T Test | `/workers/CompareMeans/manager.js` |
| Independent Samples T Test | `/workers/CompareMeans/manager.js` |
| Paired Samples T Test | `/workers/CompareMeans/manager.js` |
| One Way ANOVA | `/workers/CompareMeans/manager.js` |
| Post-hoc Tests (Tukey, Duncan, etc.) | `/workers/CompareMeans/manager.js` |

---

## Cara Menggunakan Worker

### 1. Inisiasi Worker
Contoh inisialisasi *worker* untuk analisis Compare Means di dalam React Hook atau komponen:

```javascript
// Workers are created directly (not using pooled worker client)
const worker = new Worker('/workers/CompareMeans/manager.js', { type: 'module' });
```

### 2. Mengirim Tugas Analisis
Gunakan `worker.postMessage()` sesuai format masing-masing analisis.

#### One Sample T Test
```javascript
worker.postMessage({
  analysisType: ['oneSampleTTest'],
  variable1: { name: "Age", measure: "scale", type: "numeric" },
  data1: [25, 30, 35, 40, 45],
  options: {
    testValue: 30,
    confidenceLevel: 0.95,
    estimateEffectSize: false
  }
});
```

#### Independent Samples T Test
```javascript
worker.postMessage({
  analysisType: ['independentSamplesTTest'],
  variable1: { name: "Score", measure: "scale", type: "numeric" },
  data1: [85, 90, 78, 92, 88, 75, 82, 79, 85, 90],
  variable2: { name: "Group", measure: "nominal" },
  data2: [1, 1, 1, 1, 1, 2, 2, 2, 2, 2],
  options: {
    defineGroups: { useSpecifiedValues: true, cutPoint: false },
    group1: 1,
    group2: 2,
    cutPointValue: null,
    estimateEffectSize: false
  }
});
```

#### Paired Samples T Test
```javascript
worker.postMessage({
  analysisType: ['pairedSamplesTTest'],
  variable1: { name: "PreTest", measure: "scale", type: "numeric" },
  variable2: { name: "PostTest", measure: "scale", type: "numeric" },
  data1: [75, 80, 85, 70, 90],
  data2: [80, 85, 90, 75, 95],
  pair: 1,
  options: {
    estimateEffectSize: false,
    calculateStandardizer: { standardDeviation: true }
  }
});
```

#### One Way ANOVA
```javascript
worker.postMessage({
  analysisType: ['oneWayAnova'],
  variable1: { name: "Score", measure: "scale", type: "numeric" },
  data1: [85, 90, 78, 92, 88, 75, 82, 79, 85, 90, 95, 88],
  variable2: { name: "Treatment", measure: "nominal" },
  data2: [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3],
  options: {
    equalVariancesAssumed: { tukey: true, duncan: true },
    statisticsOptions: { descriptive: true, homogeneityOfVariance: true },
    estimateEffectSize: false
  }
});
```

### 3. Menerima Hasil
```javascript
worker.onmessage = async (event) => {
  const { variableName, results, status, error } = event.data;
  
  if (status === 'success') {
    // Process results based on analysis type
    console.log('Analysis completed for:', variableName);
    console.log('Results:', results);
    
    // Check for insufficient data warnings
    if (results.metadata && results.metadata.hasInsufficientData) {
      console.warn(`Insufficient data for ${results.metadata.variableName}: ${results.metadata.insufficientType.join(', ')}`);
    }
  } else {
    console.error('Worker error:', error);
  }
};
```

---

## Struktur Hasil Analisis

### `analysisType: ['oneSampleTTest']`
```json
{
  "status": "success",
  "variableName": "Age",
  "results": {
    "variable1": { "name": "Age", "label": "Age", "measure": "scale" },
    "oneSampleStatistics": {
      "N": 5,
      "Mean": 35.0,
      "StdDev": 7.91,
      "SEMean": 3.54
    },
    "oneSampleTest": {
      "T": 1.41,
      "DF": 4,
      "PValue": 0.23,
      "MeanDifference": 5.0,
      "Lower": 25.1,
      "Upper": 44.9
    },
    "metadata": {
      "hasInsufficientData": false,
      "variableName": "Age",
      "variableLabel": "Age",
      "insufficientType": []
    }
  }
}
```

### `analysisType: ['independentSamplesTTest']`
```json
{
  "status": "success",
  "variableName": "Score",
  "results": {
    "variable1": { "name": "Score", "label": "Score", "measure": "scale" },
    "groupStatistics": {
      "group1": { "label": "A", "N": 5, "Mean": 86.0, "StdDev": 5.48, "SEMean": 2.45 },
      "group2": { "label": "B", "N": 5, "Mean": 82.2, "StdDev": 6.22, "SEMean": 2.78 }
    },
    "independentSamplesTest": {
      "levene": { "F": 1.29, "Sig": 0.29 },
      "equalVariances": {
        "t": 1.08,
        "df": 8,
        "sig": 0.31,
        "meanDifference": 3.8,
        "stdErrorDifference": 3.52,
        "confidenceInterval": { "lower": -4.1, "upper": 11.7 }
      },
      "unequalVariances": {
        "t": 1.08,
        "df": 7.8,
        "sig": 0.31,
        "meanDifference": 3.8,
        "stdErrorDifference": 3.52,
        "confidenceInterval": { "lower": -4.2, "upper": 11.8 }
      }
    },
    "metadata": {
      "hasInsufficientData": false,
      "insufficientType": [],
      "variableName": "Score",
      "variableLabel": "Score"
    }
  }
}
```

### `analysisType: ['pairedSamplesTTest']`
```json
{
  "status": "success",
  "variableName": "PreTest-PostTest",
  "results": {
    "variable1": { "name": "PreTest", "label": "PreTest", "measure": "scale" },
    "variable2": { "name": "PostTest", "label": "PostTest", "measure": "scale" },
    "pairedSamplesStatistics": {
      "group1": { "label": "PreTest", "N": 5, "Mean": 80.0, "StdDev": 7.91, "SEMean": 3.54 },
      "group2": { "label": "PostTest", "N": 5, "Mean": 85.0, "StdDev": 7.91, "SEMean": 3.54 }
    },
    "pairedSamplesCorrelation": {
      "correlationLabel": "PreTest & PostTest",
      "N": 5,
      "Correlation": 0.95,
      "correlationPValue": 0.013
    },
    "pairedSamplesTest": {
      "label": "Paired Differences",
      "Mean": -5.0,
      "StdDev": 2.24,
      "SEMean": 1.0,
      "LowerCI": -7.9,
      "UpperCI": -2.1,
      "t": -5.0,
      "df": 4,
      "pValue": 0.007
    },
    "metadata": {
      "pair": 1,
      "hasInsufficientData": false,
      "insufficientType": [],
      "variable1Label": "PreTest",
      "variable1Name": "PreTest",
      "variable2Label": "PostTest",
      "variable2Name": "PostTest"
    }
  }
}
```

### `analysisType: ['oneWayAnova']`
```json
{
  "status": "success",
  "variableName": "Score",
  "results": {
    "variable1": { "name": "Score", "label": "Score", "measure": "scale" },
    "oneWayAnova": {
      "sumOfSquares": { "between": 200.17, "within": 200.0, "total": 400.17 },
      "degreesOfFreedom": { "between": 2, "within": 9, "total": 11 },
      "meanSquare": { "between": 100.08, "within": 22.22 },
      "F": 4.50,
      "Sig": 0.044
    },
    "descriptives": [
      { "group": "A", "N": 4, "Mean": 86.25, "StdDev": 5.56, "StdError": 2.78, "LowerCI": 78.5, "UpperCI": 94.0 },
      { "group": "B", "N": 4, "Mean": 82.0, "StdDev": 6.32, "StdError": 3.16, "LowerCI": 73.2, "UpperCI": 90.8 },
      { "group": "C", "N": 4, "Mean": 91.0, "StdDev": 3.56, "StdError": 1.78, "LowerCI": 86.2, "UpperCI": 95.8 }
    ],
    "homogeneityOfVariances": [
      { "statistic": 0.45, "df1": 2, "df2": 9, "Sig": 0.65 }
    ],
    "multipleComparisons": [
      {
        "group1": "A",
        "group2": "B",
        "meanDifference": 4.25,
        "stdError": 3.33,
        "Sig": 0.45,
        "lowerCI": -4.1,
        "upperCI": 12.6
      }
    ],
    "homogeneousSubsets": [
      {
        "method": "Tukey HSD",
        "subsets": [
          { "group": "B", "N": 4, "subset": 1 },
          { "group": "A", "N": 4, "subset": 1 },
          { "group": "C", "N": 4, "subset": 2 }
        ]
      }
    ],
    "metadata": {
      "hasInsufficientData": false,
      "insufficientType": [],
      "variable1Label": "Score",
      "variable2Label": "Treatment",
      "variable1Name": "Score",
      "variable2Name": "Treatment"
    }
  }
}
```

---

## Prinsip Desain Utama

1. **Modularitas & Enkapsulasi**: Setiap jenis analisis perbandingan rata-rata dienkapsulasi dalam `Class` kalkulatornya sendiri.
2. **Efisiensi Memori**: Menggunakan algoritma yang efisien untuk perhitungan statistik, dengan penanganan data yang optimal.
3. **Komposisi > Pewarisan**: Kalkulator yang lebih kompleks menggunakan komponen yang lebih sederhana secara internal.
4. **Controller Terpusat**: `manager.js` bertindak sebagai *entry point* tunggal untuk semua permintaan analisis perbandingan rata-rata.
5. **Constructor Terstandarisasi**: Semua kelas kalkulator menerima satu objek `payload` di `constructor`-nya.

## Struktur Direktori

```
CompareMeans/
├── libs/
│   ├── oneSampleTTest.js    # Class OneSampleTTestCalculator
│   ├── independentTTest.js  # Class IndependentTTestCalculator
│   ├── pairedTTest.js       # Class PairedTTestCalculator
│   ├── oneWayAnova.js       # Class OneWayAnovaCalculator
│   ├── postHoc.js           # Class PostHocCalculator (Tukey, Duncan, etc.)
│   └── utils.js             # Fungsi utilitas bersama
├── manager.js               # Entry point/controller utama untuk worker
└── README.md                # Dokumentasi ini
```

## Alur Kerja Analisis

1. **Main Thread**: Membuat `Worker` baru dari `manager.js`.
2. **Main Thread**: Mengirim pesan ke worker via `postMessage` dengan `analysisType` dan `payload` data.
3. **Worker (`manager.js`)**: `onmessage` handler menerima data.
4. **Worker (`manager.js`)**: Memilih `Class` kalkulator yang benar berdasarkan `analysisType`.
5. **Worker (`manager.js`)**: Membuat instance dari `Class` kalkulator, meneruskan seluruh `payload`.
6. **Worker (Kalkulator)**: Metode `getStatistics()` dipanggil untuk melakukan perhitungan inti.
7. **Worker (`manager.js`)**: Membungkus hasil dalam objek `{ status: 'success', ... }` dan mengirimkannya kembali.
8. **Main Thread**: Menerima hasil atau error dan memperbarui UI.

## Cara Memperluas Sistem

1. **Buat Kalkulator Baru**: Buat file baru di `libs/`, misalnya `repeatedMeasuresAnova.js`, berisi `class RepeatedMeasuresAnovaCalculator`.
2. **Daftarkan di Manager**: Tambahkan entri baru ke `CALCULATOR_MAP` di `manager.js`.
3. **Panggil dari Main Thread**: Anda sekarang dapat memanggil worker dengan `analysisType: 'repeated-measures-anova'`.

Sistem ini dirancang untuk menjadi sangat mudah diperluas sambil menjaga basis kode tetap bersih dan terorganisir.
