# Arsitektur & Panduan Worker Correlate

Dokumen ini menjelaskan arsitektur dan cara penggunaan sistem *Web Worker* untuk analisis korelasi—meliputi prosedur `Pearson Correlation`, `Spearman Correlation`, `Kendall's Tau`, dan `Partial Correlation`.

## Perubahan Arsitektur (2025-07)
Sejak refaktor terbaru, semua jenis analisis korelasi menggunakan satu *worker* terpusat:

| Tipe Analisis | Worker Script |
| ------------- | ------------- |
| Bivariate Correlation (Pearson, Spearman, Kendall's Tau, Partial) | `/workers/Correlate/manager.js` |

---

## Cara Menggunakan Worker

### 1. Inisiasi Worker
Contoh inisialisasi *worker* untuk analisis korelasi di dalam React Hook atau komponen:

```javascript
// Workers are created directly (not using pooled worker client)
const worker = new Worker('/workers/Correlate/manager.js', { type: 'module' });
```

### 2. Mengirim Tugas Analisis
Gunakan `worker.postMessage()` sesuai format masing-masing analisis.

#### Bivariate Correlation (Pearson, Spearman, Kendall's Tau, Partial)
```javascript
worker.postMessage({
  analysisType: 'bivariate',
  variable: [
    { name: "Age", measure: "scale", type: "numeric" },
    { name: "Income", measure: "scale", type: "numeric" },
    { name: "Education", measure: "scale", type: "numeric" }
  ],
  data: [
    [25, 30, 35, 40, 45],
    [30000, 45000, 55000, 65000, 75000],
    [12, 14, 16, 18, 20]
  ],
  options: {
    correlationCoefficient: { 
      pearson: true, 
      spearman: true, 
      kendallsTauB: true 
    },
    testOfSignificance: true,
    flagSignificantCorrelations: true,
    statisticsOptions: { 
      meansAndStandardDeviations: true 
    },
    partialCorrelationKendallsTauB: true,
    missingValuesOptions: { 
      excludeCasesListwise: true 
    },
    controlVariables: [
      { name: "Education", measure: "scale", type: "numeric" }
    ],
    controlData: [
      [12, 14, 16, 18, 20]
    ]
  }
});
```

### 3. Menerima Hasil
```javascript
worker.onmessage = async (event) => {
  const { variableName, results, status, error } = event.data;
  
  if (status === 'success') {
    // Process results
    console.log('Analysis completed for:', variableName);
    console.log('Results:', results);
    
    // Check for insufficient data warnings
    if (results.metadata && Array.isArray(results.metadata)) {
      results.metadata.forEach(meta => {
        if (meta.hasInsufficientData) {
          console.warn(`Insufficient data for ${meta.variableName}: ${meta.insufficientType.join(', ')}`);
        }
      });
    }
  } else {
    console.error('Worker error:', error);
  }
};
```

---

## Struktur Hasil Analisis

### `analysisType: 'bivariate'` (Pearson, Spearman, Kendall's Tau, Partial Correlation)
```json
{
  "status": "success",
  "variableName": "bivariate",
  "results": {
    "descriptiveStatistics": [
      { "variable": "Age", "N": 5, "Mean": 35.0, "StdDev": 7.91 },
      { "variable": "Income", "N": 5, "Mean": 56000.0, "StdDev": 17748.33 },
      { "variable": "Education", "N": 5, "Mean": 16.0, "StdDev": 3.16 }
    ],
    "correlation": [
      {
        "variable1": "Age",
        "variable2": "Income",
        "pearsonCorrelation": { 
          "correlation": 0.98, 
          "significance": 0.003, 
          "N": 5 
        },
        "kendallsTauBCorrelation": { 
          "correlation": 0.95, 
          "significance": 0.008, 
          "N": 5 
        },
        "spearmanCorrelation": { 
          "correlation": 0.96, 
          "significance": 0.005, 
          "N": 5 
        }
      }
    ],
    "partialCorrelation": [
      {
        "controlVariable": "Education",
        "variable1": "Age",
        "variable2": "Income",
        "partialCorrelation": {
          "correlation": 0.85,
          "pValue": 0.012,
          "df": 1
        }
      }
    ],
    "matrixValidation": {
      "hasInvalidCorrelations": false,
      "hasInvalidNs": false,
      "invalidCorrelations": [],
      "invalidNs": []
    },
    "metadata": [
      {
        "hasInsufficientData": false,
        "insufficientType": [],
        "variableLabel": "Age",
        "variableName": "Age",
        "totalData": 5,
        "validData": 5
      }
    ]
  }
}
```

---

## Prinsip Desain Utama

1. **Modularitas & Enkapsulasi**: Setiap jenis analisis korelasi dienkapsulasi dalam `Class` kalkulatornya sendiri.
2. **Efisiensi Memori**: Menggunakan algoritma yang efisien untuk perhitungan korelasi, dengan penanganan data yang optimal.
3. **Komposisi > Pewarisan**: Kalkulator yang lebih kompleks menggunakan komponen yang lebih sederhana secara internal.
4. **Controller Terpusat**: `manager.js` bertindak sebagai *entry point* tunggal untuk semua permintaan analisis korelasi.
5. **Constructor Terstandarisasi**: Semua kelas kalkulator menerima satu objek `payload` di `constructor`-nya.

## Struktur Direktori

```
Correlate/
├── libs/
│   ├── bivariate.js             # Class BivariateCalculator (handles all correlation types)
│   └── utils.js                 # Fungsi utilitas bersama
├── manager.js                   # Entry point/controller utama untuk worker
└── README.md                    # Dokumentasi ini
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

1. **Buat Kalkulator Baru**: Buat file baru di `libs/`, misalnya `canonicalCorrelation.js`, berisi `class CanonicalCorrelationCalculator`.
2. **Daftarkan di Manager**: Tambahkan entri baru ke `CALCULATOR_MAP` di `manager.js`.
3. **Panggil dari Main Thread**: Anda sekarang dapat memanggil worker dengan `analysisType: 'canonical-correlation'`.

Sistem ini dirancang untuk menjadi sangat mudah diperluas sambil menjaga basis kode tetap bersih dan terorganisir.
