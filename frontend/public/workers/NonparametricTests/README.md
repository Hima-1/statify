# Arsitektur & Panduan Worker Nonparametric Tests

Dokumen ini menjelaskan arsitektur dan cara penggunaan sistem *Web Worker* untuk analisis statistik nonparametrik—meliputi prosedur `Mann-Whitney U`, `Wilcoxon Signed-Rank`, `Kruskal-Wallis`, `Friedman`, `Sign Test`, `Runs Test`, dan `Goodness of Fit`.

## Perubahan Arsitektur (2025-07)
Sejak refaktor terbaru, semua jenis analisis nonparametrik menggunakan satu *worker* terpusat:

| Tipe Analisis | Worker Script |
| ------------- | ------------- |
| Mann-Whitney U Test | `/workers/NonparametricTests/manager.js` |
| Wilcoxon Signed-Rank Test | `/workers/NonparametricTests/manager.js` |
| Kruskal-Wallis Test | `/workers/NonparametricTests/manager.js` |
| Friedman Test | `/workers/NonparametricTests/manager.js` |
| Sign Test | `/workers/NonparametricTests/manager.js` |
| Runs Test | `/workers/NonparametricTests/manager.js` |
| Goodness of Fit Test | `/workers/NonparametricTests/manager.js` |
| Kolmogorov-Smirnov Test | `/workers/NonparametricTests/manager.js` |

---

## Cara Menggunakan Worker

### 1. Inisiasi Worker
Contoh inisialisasi *worker* untuk analisis nonparametrik di dalam React Hook atau komponen:

```javascript
// Workers are created directly (not using pooled worker client)
const worker = new Worker('/workers/NonparametricTests/manager.js', { type: 'module' });
```

### 2. Mengirim Tugas Analisis
Gunakan `worker.postMessage()` sesuai format masing-masing analisis.

#### Two Independent Samples (Mann-Whitney U, Kolmogorov-Smirnov Z)
```javascript
worker.postMessage({
  analysisType: ['twoIndependentSamples'],
  variable1: { name: "Score", measure: "scale", type: "numeric" },
  data1: [85, 90, 78, 92, 88, 75, 82, 79, 85, 90],
  variable2: { name: "Group", measure: "nominal" },
  data2: [1, 1, 1, 1, 1, 2, 2, 2, 2, 2],
  options: {
    group1: 1,
    group2: 2,
    testType: { 
      mannWhitneyU: true, 
      kolmogorovSmirnovZ: true 
    }
  }
});
```

#### Two Related Samples (Wilcoxon Signed-Rank, Sign Test)
```javascript
worker.postMessage({
  analysisType: ['twoRelatedSamples'],
  variable1: { name: "PreTest", measure: "scale", type: "numeric" },
  variable2: { name: "PostTest", measure: "scale", type: "numeric" },
  data1: [75, 80, 85, 70, 90],
  data2: [80, 85, 90, 75, 95],
  options: {
    testType: { 
      wilcoxonSignedRank: true, 
      signTest: true 
    }
  }
});
```

#### K Independent Samples (Kruskal-Wallis)
```javascript
worker.postMessage({
  analysisType: ['kIndependentSamples'],
  variable1: { name: "Score", measure: "scale", type: "numeric" },
  data1: [85, 90, 78, 92, 88, 75, 82, 79, 85, 90, 95, 88],
  variable2: { name: "Treatment", measure: "nominal" },
  data2: [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3],
  options: {
    testType: { kruskalWallis: true },
    minimum: 1,
    maximum: 3
  }
});
```

#### K Related Samples (Friedman)
```javascript
worker.postMessage({
  analysisType: ['kRelatedSamples'],
  batchVariable: { name: "Subject", measure: "nominal" },
  batchData: ["S1", "S2", "S3", "S4", "S5"],
  variable: { name: "Time", measure: "scale", type: "numeric" },
  data: [75, 80, 85, 70, 90, 80, 85, 90, 75, 95, 85, 90, 95, 80, 100],
  options: {
    testType: { friedman: true }
  }
});
```

#### Chi-Square Test
```javascript
worker.postMessage({
  analysisType: ['chiSquare'],
  variable1: { name: "Category", measure: "nominal", type: "string" },
  data1: ["A", "A", "A", "A", "A", "B", "B", "B", "B", "B", "C", "C", "C", "C", "C"],
  options: {
    testType: { chiSquare: true },
    expectedValues: [5, 5, 5] // Expected frequencies for each category
  }
});
```

#### Runs Test
```javascript
worker.postMessage({
  analysisType: ['runs'],
  variable1: { name: "Sequence", measure: "scale", type: "numeric" },
  data1: [1, 0, 1, 1, 0, 0, 1, 0, 1, 1],
  options: {
    cutPoint: { median: true, mode: false, mean: false, custom: false },
    customValue: 0,
    displayStatistics: { descriptive: false, quartiles: false }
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

### `analysisType: ['twoIndependentSamples']`
```json
{
  "status": "success",
  "variableName": "Score - Group",
  "results": {
    "variable1": { "name": "Score", "label": "Score", "measure": "scale" },
    "variable2": { "name": "Group", "label": "Group", "measure": "nominal" },
    "frequenciesRanks": {
      "group1": { "N": 5, "MeanRank": 6.8, "SumOfRanks": 34.0 },
      "group2": { "N": 5, "MeanRank": 4.2, "SumOfRanks": 21.0 }
    },
    "testStatisticsMannWhitneyU": {
      "U": 6.0,
      "UPrime": 19.0,
      "Z": -1.26,
      "pValue": 0.21
    },
    "testStatisticsKolmogorovSmirnovZ": {
      "Z": 1.5,
      "pValue": 0.12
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

### `analysisType: ['twoRelatedSamples']`
```json
{
  "status": "success",
  "variableName": "PreTest - PostTest",
  "results": {
    "variable1": { "name": "PreTest", "label": "PreTest", "measure": "scale" },
    "variable2": { "name": "PostTest", "label": "PostTest", "measure": "scale" },
    "ranksFrequencies": {
      "negativeRanks": { "N": 0, "MeanRank": 0, "SumOfRanks": 0 },
      "positiveRanks": { "N": 5, "MeanRank": 3.0, "SumOfRanks": 15.0 },
      "ties": { "N": 0 }
    },
    "testStatisticsWilcoxon": {
      "W": 15.0,
      "Z": 2.02,
      "pValue": 0.043
    },
    "testStatisticsSign": {
      "S": 5,
      "pValue": 0.031
    },
    "metadata": {
      "hasInsufficientData": false,
      "insufficientType": [],
      "variableName": "PreTest",
      "variableLabel": "PreTest"
    }
  }
}
```

### `analysisType: ['kIndependentSamples']`
```json
{
  "status": "success",
  "variableName": "Score - Treatment",
  "results": {
    "variable1": { "name": "Score", "label": "Score", "measure": "scale" },
    "ranks": {
      "group1": { "N": 4, "MeanRank": 7.5, "SumOfRanks": 30.0 },
      "group2": { "N": 4, "MeanRank": 4.5, "SumOfRanks": 18.0 },
      "group3": { "N": 4, "MeanRank": 10.0, "SumOfRanks": 40.0 }
    },
    "testStatisticsKruskalWallisH": {
      "H": 4.50,
      "df": 2,
      "pValue": 0.105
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

### `analysisType: ['kRelatedSamples']`
```json
{
  "status": "success",
  "variableName": "Time",
  "results": {
    "ranks": {
      "variable1": { "N": 5, "MeanRank": 1.0 },
      "variable2": { "N": 5, "MeanRank": 2.0 },
      "variable3": { "N": 5, "MeanRank": 3.0 }
    },
    "frequencies": {
      "variable1": { "N": 5 },
      "variable2": { "N": 5 },
      "variable3": { "N": 5 }
    },
    "testStatistics": {
      "chiSquare": 10.0,
      "df": 2,
      "pValue": 0.007
    },
    "metadata": {
      "hasInsufficientData": false,
      "insufficientType": [],
      "variableName": "Time",
      "variableLabel": "Time"
    }
  }
}
```

### `analysisType: ['chiSquare']`
```json
{
  "status": "success",
  "variableName": "Category",
  "results": {
    "variable1": { "name": "Category", "label": "Category", "measure": "nominal" },
    "frequencies": [
      { "category": "A", "observed": 5, "expected": 5 },
      { "category": "B", "observed": 5, "expected": 5 },
      { "category": "C", "observed": 5, "expected": 5 }
    ],
    "testStatistics": {
      "chiSquare": 0.0,
      "df": 2,
      "pValue": 1.0
    },
    "metadata": {
      "hasInsufficientData": false,
      "insufficientType": [],
      "variableName": "Category",
      "variableLabel": "Category"
    }
  }
}
```

### `analysisType: ['runs']`
```json
{
  "status": "success",
  "variableName": "Sequence",
  "results": {
    "variable1": { "name": "Sequence", "label": "Sequence", "measure": "nominal" },
    "runsTest": {
      "runsCount": 7,
      "expectedRuns": 6.0,
      "varianceRuns": 2.5,
      "Z": 0.63,
      "pValue": 0.53
    },
    "metadata": {
      "hasInsufficientData": false,
      "insufficientType": [],
      "variableName": "Sequence",
      "variableLabel": "Sequence"
    }
  }
}
```

---

## Prinsip Desain Utama

1. **Modularitas & Enkapsulasi**: Setiap jenis analisis nonparametrik dienkapsulasi dalam `Class` kalkulatornya sendiri.
2. **Efisiensi Memori**: Menggunakan algoritma yang efisien untuk perhitungan statistik nonparametrik, dengan penanganan data yang optimal.
3. **Komposisi > Pewarisan**: Kalkulator yang lebih kompleks menggunakan komponen yang lebih sederhana secara internal.
4. **Controller Terpusat**: `manager.js` bertindak sebagai *entry point* tunggal untuk semua permintaan analisis nonparametrik.
5. **Constructor Terstandarisasi**: Semua kelas kalkulator menerima satu objek `payload` di `constructor`-nya.

## Struktur Direktori

```
NonparametricTests/
├── libs/
│   ├── mannWhitneyU.js         # Class MannWhitneyUCalculator
│   ├── wilcoxonSignedRank.js   # Class WilcoxonSignedRankCalculator
│   ├── kruskalWallis.js        # Class KruskalWallisCalculator
│   ├── friedman.js             # Class FriedmanCalculator
│   ├── signTest.js             # Class SignTestCalculator
│   ├── runsTest.js             # Class RunsTestCalculator
│   ├── goodnessOfFit.js        # Class GoodnessOfFitCalculator
│   ├── kolmogorovSmirnov.js    # Class KolmogorovSmirnovCalculator
│   └── utils.js                # Fungsi utilitas bersama
├── manager.js                  # Entry point/controller utama untuk worker
└── README.md                   # Dokumentasi ini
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

1. **Buat Kalkulator Baru**: Buat file baru di `libs/`, misalnya `mcnemarTest.js`, berisi `class McNemarTestCalculator`.
2. **Daftarkan di Manager**: Tambahkan entri baru ke `CALCULATOR_MAP` di `manager.js`.
3. **Panggil dari Main Thread**: Anda sekarang dapat memanggil worker dengan `analysisType: 'mcnemar-test'`.

Sistem ini dirancang untuk menjadi sangat mudah diperluas sambil menjaga basis kode tetap bersih dan terorganisir.
