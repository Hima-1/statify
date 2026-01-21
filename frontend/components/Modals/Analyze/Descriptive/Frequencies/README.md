# Fitur Analisis: Frequencies

Dokumen ini memberikan panduan lengkap mengenai fungsionalitas, komponen, dan detail teknis dari fitur "Frequencies".

## 1. Gambaran Umum

Fitur "Frequencies" digunakan untuk menghasilkan tabel frekuensi dan statistik deskriptif dasar untuk variabel. Ini adalah salah satu metode analisis paling fundamental untuk memahami distribusi nilai dalam data Anda.

Antarmuka fitur ini dibagi menjadi tiga tab utama untuk konfigurasi yang terperinci:
-   **Tab Variabel**: Memilih variabel yang akan dianalisis dan opsi untuk menampilkan tabel frekuensi.
-   **Tab Statistik**: Memilih berbagai statistik deskriptif, dari tendensi sentral hingga dispersi dan distribusi.
-   **Tab Grafik**: Mengonfigurasi pembuatan grafik visual seperti bar chart, pie chart, atau histogram.

## 2. Komponen Antarmuka & Fungsionalitas

### a. Tab Variabel (Variables)

-   **Variable(s)**: Daftar utama tempat pengguna menempatkan variabel yang ingin dianalisis.
-   **Display frequency tables**: Opsi ini (aktif secara default) mengontrol apakah tabel frekuensi yang merinci setiap nilai, hitungannya, dan persentasenya akan ditampilkan di output.

### b. Tab Statistik (Statistics)

Tab ini menyediakan kontrol granular atas statistik yang akan dihitung.
-   **Percentile Values**:
    -   `Quartiles`: Menghitung persentil ke-25, ke-50, dan ke-75.
    -   `Cut points`: Membagi data menjadi N kelompok yang sama besar.
    -   `Percentiles`: Memungkinkan pengguna untuk menentukan persentil kustom (misalnya, 10, 90).
-   **Central Tendency**:
    -   `Mean`: Rata-rata aritmatika.
    -   `Median`: Nilai tengah.
    -   `Mode`: Nilai yang paling sering muncul.
    -   `Sum`: Jumlah total semua nilai.
-   **Dispersion**:
    -   `Std. deviation`: Simpangan baku.
    -   `Variance`: Varians.
    -   `Range`: Rentang antara nilai maksimum dan minimum.
    -   `Minimum` dan `Maximum`: Nilai terendah dan tertinggi.
    -   `S. E. mean`: Standard Error dari Mean.
-   **Distribution**:
    -   `Skewness`: Ukuran kemiringan distribusi.
    -   `Kurtosis`: Ukuran keruncingan distribusi.

### c. Tab Grafik (Charts)

-   **Chart Type**: Memungkinkan pengguna memilih jenis visualisasi:
    -   `Bar charts`
    -   `Pie charts`
    -   `Histograms` (biasanya untuk variabel kontinu)
-   **Chart Values**: Menentukan apakah grafik akan didasarkan pada `Frequencies` (jumlah absolut) atau `Percentages`.
-   **Show normal curve on histogram**: Opsi khusus untuk menempatkan kurva normal di atas histogram guna membandingkan distribusi data dengan distribusi normal.

## 3. Alur Kerja Analisis

1.  Pengguna memilih satu atau lebih variabel di tab "Variables".
2.  Pengguna dapat menonaktifkan "Display frequency tables" jika hanya menginginkan statistik atau grafik.
3.  Di tab "Statistics" dan "Charts", pengguna memilih output tambahan yang diinginkan.
4.  Setelah menekan "OK", `useFrequenciesAnalysis` hook dipicu.
5.  Hook mengirimkan data variabel yang relevan dan semua opsi yang dipilih ke Web Worker.
6.  Web Worker menghitung semua statistik yang diminta dan membuat data tabel frekuensi.
7.  Setelah selesai, hasil mentah dikembalikan ke main thread.
8.  Fungsi `formatters` mengubah data menjadi tabel statistik dan tabel frekuensi yang terstruktur.
9.  `chartProcessor` membuat data yang diperlukan untuk rendering grafik.
10. Semua output yang telah diformat disimpan ke `ResultStore` dan ditampilkan kepada pengguna.

## 4. Detail Teknis

-   **Arsitektur Hook**: Fungsionalitas sangat modular, dipisahkan menjadi beberapa custom hook (`useVariableSelection`, `useStatisticsSettings`, `useChartsSettings`, `useDisplaySettings`, `useFrequenciesAnalysis`) untuk kejelasan dan kemudahan pengelolaan.
-   **Analisis Latar Belakang**: Semua perhitungan intensif dilakukan di Web Worker untuk memastikan UI tetap responsif.

## 5. Rencana Pengembangan (Future Enhancements)

-   **Penyempurnaan Grafik**: Mengimplementasikan rendering aktual untuk grafik yang dipilih (Bar, Pie, Histogram) menggunakan komponen `Chart.js`.
-   **Validasi Input**: Memberikan validasi input yang lebih baik di tab Statistik, misalnya, untuk nilai persentil.
-   **Pengurutan Tabel Frekuensi**: Menambahkan opsi untuk mengurutkan tabel frekuensi berdasarkan nilai (naik/turun) atau frekuensi (naik/turun).

# Komponen Frequencies - Dokumentasi Developer

Dokumen ini memberikan panduan komprehensif untuk developer yang bekerja dengan komponen Frequencies, termasuk penjelasan arsitektur kode, alur data, dan implementasi teknis.

## 1. Gambaran Umum Komponen

Komponen Frequencies adalah modal dialog/sidebar untuk melakukan analisis frekuensi dengan statistik deskriptif. Komponen ini terdiri dari beberapa bagian utama:

```typescript
// Struktur utama komponen
Frequencies (Modal Container)
├── FrequenciesContent (State Manager & Layout)
    ├── VariablesTab (Variable Selection)
    ├── StatisticsTab (Statistics Configuration)
    ├── ChartsTab (Chart Configuration)
    └── Action Buttons (Reset, Cancel, OK)
```

## 2. Arsitektur & Alur Data

### 2.1 Struktur File

```
frontend/components/Modals/Analyze/Descriptive/Frequencies/
├── index.tsx              # Komponen utama & container
├── types.ts               # TypeScript interfaces
├── exports.ts             # Export utilities
├── VariablesTab.tsx       # Tab pemilihan variabel
├── StatisticsTab.tsx      # Tab konfigurasi statistik
├── ChartsTab.tsx          # Tab konfigurasi grafik
├── hooks/                 # Custom hooks untuk state management
│   ├── index.ts
│   ├── useVariableSelection.ts
│   ├── useStatisticsSettings.ts
│   ├── useChartsSettings.ts
│   ├── useDisplaySettings.ts
│   ├── useFrequenciesAnalysis.ts
│   └── useTourGuide.ts
├── utils/                 # Utility functions
│   ├── index.ts
│   ├── formatters.ts
│   ├── frequencyFormatter.ts
│   ├── statisticsFormatter.ts
│   └── chartProcessor.ts
└── __tests__/            # Unit & integration tests
```

### 2.2 Alur Data Utama

```mermaid
graph TD
    A[User Interaction] --> B[FrequenciesContent]
    B --> C{Active Tab}
    C -->|Variables| D[VariablesTab + useVariableSelection]
    C -->|Statistics| E[StatisticsTab + useStatisticsSettings]
    C -->|Charts| F[ChartsTab + useChartsSettings]

    D --> G[useFrequenciesAnalysis.runAnalysis]
    E --> G
    F --> G

    G --> H[Create Web Worker]
    H --> I[Worker Input Preparation]
    I --> J[Web Worker Processing]
    J --> K[Worker Result]
    K --> L[Result Formatting]
    L --> M[Store to ResultStore]
    M --> N[Navigate to Results Page]
```

## 3. Komponen Utama

### 3.1 FrequenciesContent (`index.tsx`)

Komponen utama yang mengelola state global dan layout:

```typescript
const FrequenciesContent = ({
    onClose,
    containerType = "dialog"
}: BaseModalProps) => {
    // State management melalui custom hooks
    const variableSelection = useVariableSelection();
    const statisticsSettings = useStatisticsSettings();
    const chartsSettings = useChartsSettings();
    const displaySettings = useDisplaySettings();

    // Analysis hook - titik koordinasi utama
    const { isLoading, errorMsg, runAnalysis, cancelAnalysis } =
        useFrequenciesAnalysis({
            selectedVariables: variableSelection.selectedVariables,
            showFrequencyTables: displaySettings.showFrequencyTables,
            // ... konfigurasi lainnya
            onClose
        });

    // Persistensi state menggunakan IndexedDB
    React.useEffect(() => {
        const stateToSave = {
            selectedVariables: variableSelection.selectedVariables,
            showFrequencyTables: displaySettings.showFrequencyTables,
            // ... state lainnya
        };
        saveFormData("Frequencies", stateToSave).catch(console.error);
    }, [/* dependencies */]);
};
```

**Fitur Utama:**
- **State Management**: Menggunakan custom hooks untuk memisahkan concern
- **Persistency**: Auto-save state ke IndexedDB saat berubah
- **Tour Guide**: Sistem bantuan interaktif untuk user
- **Responsive**: Mendukung dialog dan sidebar layout

### 3.2 VariablesTab (`VariablesTab.tsx`)

Menangani pemilihan variabel menggunakan VariableListManager:

```typescript
const VariablesTab: FC<VariablesTabProps> = ({
    variableSelection,
    displaySettings
}) => {
    const {
        availableVariables,
        selectedVariables,
        moveToSelectedVariables,
        moveToAvailableVariables
    } = variableSelection;

    // Adaptasi untuk VariableListManager
    const targetLists: TargetListConfig[] = [{
        id: 'selected',
        title: 'Variable(s):',
        variables: selectedVariables,
        height: '300px',
        draggableItems: true,
        droppable: true
    }];

    return (
        <VariableListManager
            availableVariables={availableVariables}
            targetLists={targetLists}
            variableIdKey="id"
            onMoveVariable={handleMoveVariable}
            renderListFooter={renderSelectedFooter}
        />
    );
};
```

**Implementasi Kunci:**
- **VariableListManager Integration**: Wrapper untuk komponen reusable
- **Drag & Drop**: Mendukung reorder dan move antar list
- **Measurement Warnings**: Peringatan untuk variabel dengan measurement 'unknown'
- **Tour Integration**: Highlighting untuk tour guide

### 3.3 StatisticsTab (`StatisticsTab.tsx`)

Interface untuk konfigurasi statistik yang kompleks:

```typescript
const StatisticsTab: FC<StatisticsTabProps> = ({
    settings
}) => {
    const {
        showStatistics, setShowStatistics,
        quartilesChecked, setQuartilesChecked,
        percentileValues, setPercentileValues,
        // ... banyak state lainnya
    } = settings;

    // Validasi input percentile
    const validatePercentileValue = (value: string): boolean => {
        const numValue = Number(value);
        return !isNaN(numValue) && numValue >= 0 && numValue <= 100;
    };

    // Handler untuk menambah percentile
    const handleAddPercentile = () => {
        if (!currentPercentileInput) return;

        if (!validatePercentileValue(currentPercentileInput)) {
            showAlert("Invalid percentile", "Must be 0-100");
            return;
        }

        setPercentileValues([...percentileValues, currentPercentileInput]);
        setCurrentPercentileInput("");
    };
};
```

**Fitur Utama:**
- **Dynamic Percentiles**: Sistem add/remove/edit percentiles
- **Validation**: Input validation dengan toast notifications
- **Responsive Grid**: Layout yang adaptif untuk mobile
- **State Management**: Centralized melalui custom hook

### 3.4 ChartsTab (`ChartsTab.tsx`)

Konfigurasi sederhana untuk opsi grafik:

```typescript
const ChartsTab: FC<ChartsTabProps> = ({ settings }) => {
    const {
        showCharts, setShowCharts,
        chartType, setChartType,
        chartValues, setChartValues
    } = settings;

    return (
        <RadioGroup value={chartType} onValueChange={setChartType}>
            <div>
                <RadioGroupItem value="barCharts" />
                <Label>Bar charts</Label>
            </div>
            {/* ... opsi lainnya */}
        </RadioGroup>
    );
};
```

## 4. Custom Hooks

### 4.1 useFrequenciesAnalysis

Hook utama yang mengkoordinasikan analisis:

```typescript
export const useFrequenciesAnalysis = (params: FrequenciesAnalysisParams) => {
    const runAnalysis = useCallback(async () => {
        // 1. Validasi input
        if (selectedVariables.length === 0) {
            setErrorMsg("Please select at least one variable.");
            return;
        }

        // 2. Performance monitoring
        const startTime = performance.now();

        // 3. Buat SPSS-style log
        const logMessage = buildFrequenciesLog(selectedVariables, statisticsOptions, chartOptions, showCharts);

        // 4. Store log dan dapatkan analyticId
        const logId = await addLog({ log: logMessage });
        const analyticId = await addAnalytic(logId, { title: 'Frequencies Analysis' });

        // 5. Persiapkan Web Worker
        const workerClient = createPooledWorkerClient('frequencies');

        // 6. Handler untuk result worker
        workerClient.onMessage((result: WorkerResult) => {
            if (result.success && result.results) {
                // Format dan store hasil
                if (showStatistics && result.results.statistics) {
                    const statsTable = formatStatisticsTable(statsResults);
                    addStatistic(analyticId, { output_data: JSON.stringify(statsTable) });
                }
                // ... handle frequency tables dan charts
            }
            onClose();
        });

        // 7. Kirim data ke worker
        const workerInput: WorkerInput = {
            variableData: selectedVariables.map(variable => ({
                variable,
                data: allData.map(row => row[variable.columnIndex])
            })),
            weightVariableData: weights,
            options: {
                displayFrequency: showFrequencyTables,
                displayDescriptive: showStatistics,
                statisticsOptions,
                chartOptions
            }
        };
        workerClient.post(workerInput);
    }, [/* dependencies */]);
};
```

**Tanggung Jawab:**
- **Worker Management**: Membuat dan mengelola Web Worker
- **Data Preparation**: Transform data untuk worker
- **Result Processing**: Format hasil dan store ke ResultStore
- **Performance Monitoring**: Track execution time dan metrics
- **Error Handling**: Comprehensive error handling

### 4.2 useVariableSelection

Hook untuk manajemen variabel:

```typescript
export const useVariableSelection = () => {
    const [availableVariables, setAvailableVariables] = useState<Variable[]>([]);
    const [selectedVariables, setSelectedVariables] = useState<Variable[]>([]);

    // Sync dengan global variable store
    useEffect(() => {
        const validVars = variables.filter(v => v.name !== "").map(v => ({
            ...v,
            id: v.id ?? v.columnIndex
        }));

        const selectedIds = new Set(selectedVariables.map(v => v.id));
        const finalAvailable = validVars.filter(v => !selectedIds.has(v.id));

        setAvailableVariables(finalAvailable);
    }, [variables, selectedVariables]);

    const moveToSelectedVariables = (variable: Variable, targetIndex?: number) => {
        // Implementation dengan proper ID handling
    };
};
```

### 4.3 useStatisticsSettings

Hook kompleks untuk mengelola semua opsi statistik:

```typescript
export const useStatisticsSettings = () => {
    // State untuk semua kategori statistik
    const [quartilesChecked, setQuartilesChecked] = useState(false);
    const [percentileValues, setPercentileValues] = useState<string[]>([]);
    // ... banyak state lainnya

    const getCurrentStatisticsOptions = useCallback((): StatisticsOptions | null => {
        if (!showStatistics) return null;

        return {
            percentileValues: {
                quartiles: quartilesChecked,
                cutPoints: cutPointsChecked,
                percentilesList: percentileValues,
            },
            centralTendency: {
                mean: meanChecked,
                median: medianChecked,
                // ...
            },
            // ... kategori lainnya
        };
    }, [/* semua dependencies */]);
};
```

## 5. Utils & Formatters

### 5.1 Statistics Formatter (`statisticsFormatter.ts`)

Utility untuk format hasil statistik:

```typescript
export const formatStatisticsTable = (results: FrequenciesResult[]): any => {
    const statsResults = results.filter(r => r.stats);

    // Header dengan nama variabel
    const columnHeaders = [
        { header: '', key: 'stat' },
        ...statsResults.map(r => ({
            header: r.variable.label || r.variable.name,
            key: r.variable.name,
        }))
    ];

    // Format setiap baris statistik
    const rows = [];

    // N Valid/Missing row
    rows.push({
        rowHeader: ['N', null],
        children: [{
            rowHeader: [null, 'Valid'],
            ...Object.fromEntries(variableNames.map(name =>
                [name, statsMap.get(name)?.N?.toString() ?? '']
            ))
        }]
    });

    // Statistics rows dengan measurement validation
    statRowsConfig.forEach(config => {
        const row: any = { rowHeader: [config.name] };
        variableNames.forEach(name => {
            const variable = statsResults.find(r => r.variable.name === name)?.variable;
            const value = statsMap.get(name)?.[config.key];

            if (!allowsStatByMeasure(variable, config.key)) {
                row[name] = '';
            } else if (isDateVariable(variable)) {
                row[name] = formatDateValue(value);
            } else {
                row[name] = typeof value === 'number'
                    ? value.toFixed(getDecimalsForVariable(variable))
                    : value ?? '';
            }
        });
        rows.push(row);
    });
};
```

**Logic Utama:**
- **Measurement-based Filtering**: Hanya tampilkan statistik yang valid untuk measurement level
- **Date Formatting**: Format tanggal dari SPSS seconds ke dd-mm-yyyy
- **Precision Handling**: Decimal places berdasarkan measurement (ordinal = 0, lainnya = 2)
- **Validation**: Pastikan statistik cocok dengan tipe variabel

### 5.2 Frequency Formatter (`frequencyFormatter.ts`)

Format tabel frekuensi:

```typescript
export const formatFrequencyTable = (table: FrequencyTable): any => {
    const headers = [
        { header: '', key: 'rowHeader' },
        { header: 'Frequency', key: 'frequency' },
        { header: 'Percent', key: 'percent' },
        { header: 'Valid Percent', key: 'validPercent' },
        { header: 'Cumulative Percent', key: 'cumulativePercent' }
    ];

    // Transform rows dengan proper formatting
    const rows = table.rows.map(row => ({
        rowHeader: [null, row.label],
        frequency: row.frequency,
        percent: row.percent?.toFixed(1),
        validPercent: row.validPercent?.toFixed(1),
        cumulativePercent: row.cumulativePercent?.toFixed(1)
    }));

    // Tambah total rows
    rows.push({
        rowHeader: [null, 'Total'],
        frequency: table.summary.valid,
        percent: '100.0',
        validPercent: '100.0',
        cumulativePercent: undefined
    });

    return {
        tables: [{
            title: table.title || 'Frequency Table',
            columnHeaders: headers,
            rows
        }]
    };
};
```

### 5.3 Chart Processor (`chartProcessor.ts`)

Memproses dan membuat grafik:

```typescript
export const processAndAddCharts = async (
    analyticId: number,
    frequencyTables: { [variableName: string]: FrequencyTable },
    chartOptions: ChartOptions
) => {
    for (const varName in frequencyTables) {
        const table = frequencyTables[varName];

        // Siapkan data untuk chart
        const chartData = {
            labels: table.rows.map(row => row.label),
            datasets: [{
                label: chartOptions.values === 'percentages' ? 'Percentage' : 'Frequency',
                data: table.rows.map(row =>
                    chartOptions.values === 'percentages'
                        ? (row.validPercent ?? row.percent ?? 0)
                        : (row.frequency ?? 0)
                )
            }]
        };

        // Buat chart menggunakan ChartService
        if (chartOptions.type === 'barCharts') {
            const chartOutput = await ChartService.createBarChart(chartData);
            await addStatistic(analyticId, {
                title: `Bar Chart: ${table.title}`,
                output_data: JSON.stringify(chartOutput),
                components: 'Bar'
            });
        }
        // ... handle pie charts dan histograms
    }
};
```

## 6. Testing & Quality Assurance

### 6.1 Test Structure

```
__tests__/
├── helpers/           # Helper functions untuk testing
├── branches/          # Branch coverage tests
├── unit/              # Unit tests per komponen
└── integration/       # Integration tests
```

### 6.2 Test Categories

- **Unit Tests**: Test individual hooks dan utilities
- **Integration Tests**: Test interaksi antar komponen
- **E2E Tests**: Playwright tests untuk full user flows
- **Performance Tests**: K6 tests untuk load testing

## 7. Performance Considerations

### 7.1 Web Worker Usage

```typescript
// Worker pool untuk menghindari overhead creation
const workerClient = createPooledWorkerClient('frequencies');

// Performance monitoring
const startTime = performance.now();
// ... analysis logic
const executionTime = performance.now() - startTime;
console.log(`Execution time: ${executionTime.toFixed(2)}ms`);
```

### 7.2 Memory Management

```typescript
// Cleanup worker setelah selesai
workerClientRef.current?.terminate();
workerClientRef.current = null;

// Cancel analysis cleanup
useEffect(() => {
    return () => cancelAnalysis();
}, [cancelAnalysis]);
```

## 8. Best Practices untuk Developer

### 8.1 State Management

- Gunakan custom hooks untuk memisahkan business logic dari UI
- Implement persistency untuk user experience yang baik
- Validate input sebelum mengirim ke worker

### 8.2 Error Handling

```typescript
// Comprehensive error handling
workerClient.onError((e: ErrorEvent) => {
    console.error("Frequencies worker error:", e);
    setErrorMsg(`Worker error: ${e.message}`);
    setIsLoading(false);
});
```

### 8.3 Code Organization

- Pisahkan concerns dengan hooks terpisah
- Gunakan TypeScript interfaces untuk type safety
- Dokumentasikan complex logic dengan komentar

### 8.4 Testing

- Test hooks secara isolasi
- Mock Web Worker untuk unit tests
- Gunakan data-testid untuk E2E tests

## 9. Troubleshooting

### 9.1 Common Issues

1. **Worker Errors**: Check console untuk Web Worker errors
2. **State Persistence**: Verify IndexedDB storage
3. **Variable Selection**: Ensure proper ID mapping
4. **Formatting Issues**: Check measurement level handling

### 9.2 Debug Mode

```typescript
// Enable debug logging
if (process.env.NODE_ENV === 'development') {
    console.log('[Frequencies] Debug:', debugData);
}
```

## 10. Future Enhancements

- [ ] Chart rendering implementation (Chart.js integration)
- [ ] Enhanced input validation
- [ ] Frequency table sorting options
- [ ] Export functionality improvements
- [ ] Advanced statistical tests integration