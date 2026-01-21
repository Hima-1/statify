# Komponen Descriptive Statistics - Dokumentasi Developer

Dokumen ini memberikan panduan komprehensif untuk developer yang bekerja dengan komponen Descriptive Statistics, termasuk penjelasan arsitektur kode, alur data, dan implementasi teknis.

## 1. Gambaran Umum Komponen

Komponen Descriptive Statistics adalah modal untuk melakukan analisis statistik deskriptif univariat pada variabel numerik atau tanggal. Komponen ini menghitung berbagai statistik seperti mean, median, standar deviasi, skewness, kurtosis, dan lainnya.

```typescript
// Struktur utama komponen
Descriptive (Modal Container)
├── DescriptiveContent (State Manager & Layout)
    ├── VariablesTab (Variable Selection)
    ├── StatisticsTab (Statistics Configuration)
    └── Action Buttons (Reset, Cancel, OK)
```

**Fitur Utama:**
- **Statistik Deskriptif Lengkap**: Mean, median, mode, standar deviasi, variansi, range, skewness, kurtosis
- **Dukungan Multiple Variables**: Analisis beberapa variabel sekaligus
- **Z-Score Generation**: Pembuatan nilai standar sebagai variabel baru
- **Flexible Display Order**: Pengurutan hasil berdasarkan berbagai kriteria
- **Web Worker Processing**: Perhitungan berat di background untuk responsivitas UI
- **Persistent State**: Penyimpanan state menggunakan IndexedDB

## 2. Arsitektur & Alur Data

### 2.1 Struktur File

```
frontend/components/Modals/Analyze/Descriptive/Descriptive/
├── index.tsx                    # Komponen utama & container
├── types.ts                     # TypeScript interfaces lengkap
├── components/                  # Sub-komponen UI
│   ├── VariablesTab.tsx        # Tab pemilihan variabel
│   └── StatisticsTab.tsx       # Tab konfigurasi statistik
├── hooks/                       # Custom hooks untuk state management
│   ├── index.ts
│   ├── useDescriptivesAnalysis.ts   # Hook utama analisis
│   ├── useVariableSelection.ts      # Hook manajemen variabel
│   ├── useStatisticsSettings.ts     # Hook pengaturan statistik
│   ├── useTourGuide.ts             # Hook tour guide
│   └── useZScoreProcessing.ts       # Hook pemrosesan Z-score
├── utils/                       # Utility functions
│   ├── index.ts
│   └── formatters.ts            # Formatter untuk hasil
└── __tests__/                   # Unit & integration tests
```

### 2.2 Alur Data Utama

```mermaid
graph TD
    A[User Interaction] --> B[DescriptiveContent]
    B --> C{Active Tab}
    C -->|Variables| D[VariablesTab + useVariableSelection]
    C -->|Statistics| E[StatisticsTab + useStatisticsSettings]

    D --> F[useDescriptivesAnalysis.runAnalysis]
    E --> F

    F --> G[Validate Input & Setup]
    G --> H[Create Web Worker]
    H --> I[Send Payload per Variable]
    I --> J[Web Worker Processing]
    J --> K[Worker Result Callback]
    K --> L{Z-Score Enabled?}
    L -->|Yes| M[useZScoreProcessing]
    L -->|No| N[Sort Results by displayOrder]
    M --> N
    N --> O[formatDescriptiveTable]
    O --> P[Store to ResultStore]
    P --> Q[Navigate to Results Page]
```

## 3. Komponen Utama

### 3.1 DescriptiveContent (`index.tsx`)

Komponen utama yang mengelola state global dan layout:

```typescript
const DescriptiveContent: FC<BaseModalProps> = ({ onClose, containerType = "dialog" }) => {
    // State management melalui custom hooks
    const {
        availableVariables,
        selectedVariables,
        moveToSelectedVariables,
        moveToAvailableVariables,
        resetVariableSelection
    } = useVariableSelection();

    const {
        displayStatistics,
        updateStatistic,
        displayOrder,
        setDisplayOrder,
        saveStandardized,
        setSaveStandardized,
        resetStatisticsSettings
    } = useStatisticsSettings();

    // Analysis hook - titik koordinasi utama
    const { isCalculating, error: errorMsg, runAnalysis, cancelCalculation } =
        useDescriptivesAnalysis({
            selectedVariables,
            displayStatistics,
            saveStandardized,
            displayOrder,
            onClose
        });

    // Persistensi state menggunakan IndexedDB
    useEffect(() => {
        const stateToSave = {
            selectedVariables,
            displayStatistics,
            displayOrder,
            saveStandardized,
        };
        saveFormData("Descriptive", stateToSave).catch(console.error);
    }, [selectedVariables, displayStatistics, displayOrder, saveStandardized]);
};
```

**Fitur Utama:**
- **Container Agnostic**: Mendukung dialog dan sidebar layout
- **State Persistence**: Auto-save ke IndexedDB saat state berubah
- **Tour Guide Integration**: Sistem bantuan interaktif
- **Error Handling**: Comprehensive error display dan cancellation
- **Loading States**: Visual feedback untuk variable loading dan calculation

### 3.2 VariablesTab (`components/VariablesTab.tsx`)

Menangani pemilihan variabel dengan filtering berdasarkan tipe:

```typescript
const VariablesTab: FC<VariablesTabProps> = ({
    availableVariables,
    selectedVariables,
    moveToSelectedVariables,
    moveToAvailableVariables,
    saveStandardized,
    setSaveStandardized
}) => {
    // Filter variabel berdasarkan tipe yang didukung
    const filteredAvailableVariables = availableVariables.filter(variable =>
        (isNumericType(variable.type)) ||
        (isDateType(variable.type) && variable.width === 10)
    );

    // Integrasi dengan VariableListManager
    const targetLists: TargetListConfig[] = [{
        id: 'selected',
        title: 'Variable(s):',
        variables: selectedVariables,
        height: '300px',
    }];

    // Handler untuk double-click dan move operations
    const handleMoveVariable = useCallback((variable: Variable, fromListId: string, toListId: string) => {
        if (toListId === 'selected') {
            moveToSelectedVariables(variable);
        } else if (toListId === 'available') {
            moveToAvailableVariables(variable);
        }
    }, [moveToSelectedVariables, moveToAvailableVariables]);
};
```

**Logic Penting:**
- **Type Filtering**: Hanya tampilkan variabel numerik atau tanggal (width=10)
- **Validation**: Prevent pemilihan variabel yang tidak valid untuk descriptives
- **Z-Score Option**: Checkbox untuk menyimpan nilai standar sebagai variabel baru
- **Measurement Warnings**: Peringatan untuk variabel dengan measurement level yang tidak optimal

### 3.3 StatisticsTab (`components/StatisticsTab.tsx`)

Interface untuk konfigurasi statistik yang kompleks:

```typescript
const StatisticsTab: FC<StatisticsTabProps> = ({
    displayStatistics,
    updateStatistic,
    displayOrder,
    setDisplayOrder
}) => {
    // Handler untuk checkbox statistik
    const handleStatisticChange = (key: keyof DescriptiveStatisticsOptions, checked: boolean) => {
        updateStatistic(key, checked);
    };

    // Handler untuk display order
    const handleDisplayOrderChange = (value: string) => {
        setDisplayOrder(value as DisplayOrderType);
    };

    return (
        <div className="space-y-6">
            {/* Central Tendency Section */}
            <div className="bg-card border border-border rounded-md p-5">
                <div className="text-sm font-medium mb-3">Central Tendency</div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    <Checkbox
                        checked={displayStatistics.mean}
                        onCheckedChange={(checked) => handleStatisticChange('mean', !!checked)}
                    >
                        Mean
                    </Checkbox>
                    {/* ... other statistics */}
                </div>
            </div>

            {/* Display Order Section */}
            <RadioGroup value={displayOrder} onValueChange={handleDisplayOrderChange}>
                <RadioGroupItem value="variableList">Variable list</RadioGroupItem>
                <RadioGroupItem value="alphabetic">Alphabetic</RadioGroupItem>
                <RadioGroupItem value="ascendingMeans">Ascending means</RadioGroupItem>
                <RadioGroupItem value="descendingMeans">Descending means</RadioGroupItem>
            </RadioGroup>
        </div>
    );
};
```

**Fitur Utama:**
- **Grouped Statistics**: Statistik dikelompokkan dalam kategori logis
- **Display Order Control**: Kontrol urutan hasil dalam output
- **Dynamic UI**: Checkbox state berdasarkan konfigurasi
- **Tour Integration**: Highlighting untuk tour guide

## 4. Custom Hooks

### 4.1 useDescriptivesAnalysis

Hook utama yang mengkoordinasikan analisis:

```typescript
export const useDescriptivesAnalysis = ({
    selectedVariables,
    displayStatistics,
    saveStandardized,
    displayOrder,
    onClose
}: DescriptivesAnalysisProps) => {
    const runAnalysis = useCallback(async () => {
        // 1. Validasi dan setup
        setIsCalculating(true);
        setErrorMsg(null);

        // 2. Pastikan data tersimpan
        await useDataStore.getState().checkAndSave();

        // 3. Reset accumulator refs
        resultsRef.current = [];
        zScoresRef.current = {};

        // 4. Buat Web Worker client
        const workerClient = createPooledWorkerClient('descriptives');

        // 5. Kirim payload untuk setiap variabel
        selectedVariables.forEach(variable => {
            const payload = {
                analysisType: 'descriptives',
                variable,
                data: analysisData.map(row => row[variable.columnIndex]),
                weights,
                options: { ...displayStatistics, saveStandardized }
            };
            workerClient.post(payload);
        });

        // 6. Handle worker responses
        workerClient.onMessage(async (eventData) => {
            const { results, status, error: workerError } = eventData;
            const { variable, stats, zScores } = results || {};

            if (status === 'success' && variable && stats) {
                // Accumulate results
                resultsRef.current.push({ variable, stats });

                // Handle Z-score jika diaktifkan
                if (saveStandardized && zScores) {
                    zScoresRef.current[variable.name] = {
                        scores: zScores,
                        variableInfo: { /* Z-score variable metadata */ }
                    };
                }
            } else {
                // Handle error
                setErrorMsg(`Error processing ${variableName}: ${workerError}`);
            }

            // Check jika semua variabel sudah diproses
            if (++processedCountRef.current === selectedVariables.length) {
                await finalizeResults();
            }
        });
    }, [/* dependencies */]);

    const finalizeResults = async () => {
        // 1. Process Z-scores jika ada
        if (Object.keys(zScoresRef.current).length > 0) {
            await processZScoreData(zScoresRef.current);
        }

        // 2. Sort results berdasarkan displayOrder
        const sortedResults = sortResultsByDisplayOrder(
            resultsRef.current,
            displayOrder,
            selectedVariables
        );

        // 3. Format hasil untuk display
        const formattedTables = formatDescriptiveTable(sortedResults, displayStatistics);

        // 4. Buat SPSS-style log
        const logMessage = buildSPSSLog(selectedVariables, displayStatistics, saveStandardized, displayOrder);

        // 5. Store ke ResultStore
        const logId = await addLog({ log: logMessage });
        const analyticId = await addAnalytic(logId, { title: 'Descriptive Statistics' });

        await addStatistic(analyticId, {
            title: 'Descriptive Statistics',
            output_data: JSON.stringify(formattedTables),
            components: 'Descriptive Statistics',
            description: ''
        });

        // 6. Cleanup dan close
        setIsCalculating(false);
        onClose();
    };
};
```

**Tanggung Jawab:**
- **Web Worker Management**: Membuat dan mengelola worker untuk perhitungan berat
- **Result Accumulation**: Mengumpulkan hasil dari multiple worker responses
- **Z-Score Processing**: Mengkoordinasikan pembuatan variabel Z-score baru
- **Result Sorting**: Mengurutkan hasil berdasarkan displayOrder
- **SPSS Log Generation**: Membuat command log yang kompatibel dengan SPSS
- **Result Storage**: Menyimpan hasil ke ResultStore untuk display

### 4.2 useVariableSelection

Hook untuk manajemen variabel dengan filtering:

```typescript
export const useVariableSelection = () => {
    const { variables } = useVariableStore();
    const [availableVariables, setAvailableVariables] = useState<Variable[]>([]);
    const [selectedVariables, setSelectedVariables] = useState<Variable[]>([]);

    useEffect(() => {
        // Load variables dari global store
        useVariableStore.getState().loadVariables();
    }, []);

    useEffect(() => {
        // Filter valid variables
        const validGlobalVars = variables.filter(v =>
            v.id !== undefined &&
            v.name !== "" &&
            (
                isNumericType(v.type) ||
                (isDateType(v.type) && v.width === 10)
            )
        );

        // Sync selected variables dengan global state
        const stillExistingSelectedVars = selectedVariables.filter(sv =>
            sv.id !== undefined && globalIdLookup.has(sv.id)
        );

        // Update available variables (global vars - selected vars)
        const selectedIds = new Set(stillExistingSelectedVars.map(v => v.id));
        const newAvailableVariables = validGlobalVars.filter(v =>
            !selectedIds.has(v.id)
        );

        setAvailableVariables(newAvailableVariables);
        setSelectedVariables(stillExistingSelectedVars);
    }, [variables, selectedVariables]);

    const moveToSelectedVariables = (variable: Variable, targetIndex?: number) => {
        // Implementation dengan proper ID handling dan validation
    };
};
```

**Fitur Utama:**
- **Type-based Filtering**: Hanya tampilkan variabel yang valid untuk descriptives
- **State Synchronization**: Sync dengan global variable store
- **ID-based Operations**: Operasi move berdasarkan ID untuk konsistensi
- **Validation**: Prevent operasi pada variabel tanpa ID

### 4.3 useStatisticsSettings

Hook untuk mengelola semua pengaturan statistik:

```typescript
export const useStatisticsSettings = () => {
    const [displayStatistics, setDisplayStatistics] = useState<DescriptiveStatisticsOptions>({
        mean: false,
        stdDev: false,
        minimum: false,
        maximum: false,
        // ... semua statistik dengan default false
    });

    const [displayOrder, setDisplayOrder] = useState<DisplayOrderType>('variableList');
    const [saveStandardized, setSaveStandardized] = useState(false);

    const updateStatistic = useCallback((
        key: keyof DescriptiveStatisticsOptions,
        value: boolean
    ) => {
        setDisplayStatistics(prev => ({
            ...prev,
            [key]: value
        }));
    }, []);

    const resetStatisticsSettings = useCallback(() => {
        setDisplayStatistics({
            mean: true, // Default yang masuk akal
            stdDev: true,
            minimum: true,
            maximum: true,
            // ... reset lainnya
        });
        setDisplayOrder('variableList');
        setSaveStandardized(false);
    }, []);

    return {
        displayStatistics,
        setDisplayStatistics,
        updateStatistic,
        displayOrder,
        setDisplayOrder,
        saveStandardized,
        setSaveStandardized,
        resetStatisticsSettings
    };
};
```

### 4.4 useZScoreProcessing

Hook khusus untuk menangani Z-score generation:

```typescript
export const useZScoreProcessing = ({ setErrorMsg }: { setErrorMsg: (msg: string | null) => void }) => {
    const processZScoreData = useCallback(async (zScoreData: ZScoreData): Promise<number> => {
        let variablesCreated = 0;

        for (const [originalVarName, zScoreInfo] of Object.entries(zScoreData)) {
            const { scores, variableInfo } = zScoreInfo;

            try {
                // 1. Buat variabel baru di VariableStore
                const newVariable = await useVariableStore.getState().addVariable(variableInfo);

                // 2. Isi data Z-score ke DataStore
                await useDataStore.getState().addColumn(newVariable, scores);

                variablesCreated++;
            } catch (error) {
                setErrorMsg(`Failed to create Z-score variable for ${originalVarName}: ${error}`);
            }
        }

        return variablesCreated;
    }, [setErrorMsg]);

    return { processZScoreData };
};
```

**Logic Utama:**
- **Variable Creation**: Membuat variabel baru untuk Z-scores
- **Data Population**: Mengisi data Z-score ke dataset aktif
- **Error Handling**: Comprehensive error handling untuk setiap langkah
- **Rollback**: Cleanup jika ada error di tengah proses

## 5. Type Definitions (`types.ts`)

### 5.1 Statistics Options

```typescript
export interface DescriptiveStatisticsOptions {
    mean: boolean;           // Rata-rata aritmatika
    stdDev: boolean;         // Standar deviasi
    minimum: boolean;        // Nilai minimum
    maximum: boolean;        // Nilai maximum
    variance: boolean;       // Variansi
    range: boolean;          // Range (max - min)
    sum: boolean;            // Jumlah total
    median: boolean;         // Nilai tengah
    skewness: boolean;       // Ukuran kemiringan
    kurtosis: boolean;       // Ukuran keruncingan
    standardError: boolean;  // Standard error of mean
}
```

### 5.2 Display Order Types

```typescript
export type DisplayOrderType =
    | 'variableList'    // Urutan berdasarkan daftar variabel
    | 'alphabetic'      // Urutan alfabetis berdasarkan nama
    | 'mean'            // Urutan berdasarkan nilai mean (ascending)
    | 'ascendingMeans'  // Urutan mean ascending eksplisit
    | 'descendingMeans'; // Urutan mean descending eksplisit
```

### 5.3 Variable Selection Types

```typescript
export interface HighlightedVariableInfo {
    id: number;
    source: 'available' | 'selected';
}

export interface VariableSelectionResult {
    availableVariables: Variable[];
    selectedVariables: Variable[];
    highlightedVariable: HighlightedVariableInfo | null;
    setHighlightedVariable: Dispatch<SetStateAction<HighlightedVariableInfo | null>>;
    moveToSelectedVariables: (variable: Variable, targetIndex?: number) => void;
    moveToAvailableVariables: (variable: Variable, targetIndex?: number) => void;
    reorderVariables: (source: 'selected', variables: Variable[]) => void;
    resetVariableSelection: () => void;
}
```

### 5.4 Worker Communication Types

```typescript
export interface DescriptiveResult {
    variable: Variable;
    stats: DescriptiveStats;
}

export interface ZScoreData {
    [variableName: string]: {
        scores?: (string | number)[];
        variableInfo?: ZScoreVariableInfo;
        error?: string;
    };
}
```

## 6. Utils & Formatters

### 6.1 formatDescriptiveTable (`utils/formatters.ts`)

Utility untuk format hasil statistik menjadi tabel display:

```typescript
export const formatDescriptiveTable = (
    results: DescriptiveResult[],
    displayStatistics: DescriptiveStatisticsOptions
): any => {
    // Header dengan nama variabel
    const headers = [
        { header: '', key: 'stat' },
        ...results.map(r => ({
            header: r.variable.label || r.variable.name,
            key: r.variable.name,
        }))
    ];

    const rows = [];

    // N row (Valid/Missing counts)
    rows.push({
        rowHeader: ['N', null],
        children: [{
            rowHeader: [null, 'Valid'],
            ...Object.fromEntries(results.map(r =>
                [r.variable.name, r.stats.Valid?.toString() ?? '']
            ))
        }, {
            rowHeader: [null, 'Missing'],
            ...Object.fromEntries(results.map(r =>
                [r.variable.name, r.stats.Missing?.toString() ?? '']
            ))
        }]
    });

    // Statistics rows berdasarkan konfigurasi
    const statConfigs = [
        { key: 'Mean', label: 'Mean', decimals: STATS_DECIMAL_PLACES },
        { key: 'StdDev', label: 'Std. deviation', decimals: STATS_DECIMAL_PLACES },
        { key: 'Minimum', label: 'Minimum', decimals: STATS_DECIMAL_PLACES },
        { key: 'Maximum', label: 'Maximum', decimals: STATS_DECIMAL_PLACES },
        // ... konfigurasi lainnya
    ];

    statConfigs.forEach(config => {
        if (displayStatistics[config.key.toLowerCase() as keyof DescriptiveStatisticsOptions]) {
            const row = { rowHeader: [config.label] };

            results.forEach(result => {
                const value = result.stats[config.key as keyof DescriptiveStats];
                row[result.variable.name] = typeof value === 'number'
                    ? value.toFixed(config.decimals)
                    : value ?? '';
            });

            rows.push(row);
        }
    });

    return {
        tables: [{
            title: 'Descriptive Statistics',
            columnHeaders: headers,
            rows
        }]
    };
};
```

**Logic Utama:**
- **Conditional Formatting**: Hanya tampilkan statistik yang dipilih
- **Type-aware Formatting**: Format berbeda untuk tanggal vs numerik
- **Measurement Validation**: Validasi statistik berdasarkan measurement level
- **Precision Handling**: Decimal places sesuai tipe variabel

## 7. Web Worker Integration

### 7.1 Worker Input Format

```typescript
interface WorkerInput {
    analysisType: 'descriptives';
    variable: Variable;
    data: (string | number | null | undefined)[];
    weights?: number[] | null;
    options: DescriptiveStatisticsOptions & {
        saveStandardized: boolean;
    };
}
```

### 7.2 Worker Output Format

```typescript
interface WorkerOutput {
    variableName: string;
    status: 'success' | 'error';
    results?: {
        variable: Variable;
        stats: DescriptiveStats;
        zScores?: (string | number)[];
    };
    error?: string;
}
```

### 7.3 Worker Communication Flow

```typescript
// Dalam useDescriptivesAnalysis
const workerClient = createPooledWorkerClient('descriptives');

// Kirim job untuk setiap variabel
selectedVariables.forEach(variable => {
    workerClient.post(workerInput);
});

// Handle response
workerClient.onMessage((eventData) => {
    const { variableName, results, status, error } = eventData;

    if (status === 'success') {
        resultsRef.current.push(results);
    } else {
        errorCountRef.current++;
        setErrorMsg(`Error processing ${variableName}: ${error}`);
    }

    // Check completion
    if (++processedCountRef.current === selectedVariables.length) {
        finalizeResults();
    }
});
```

## 8. Testing & Quality Assurance

### 8.1 Test Structure

```
Descriptive/__tests__/
├── Descriptive.test.tsx          # UI & user-flow tests
├── useDescriptivesAnalysis.test.ts # Worker communication & result aggregation
├── useVariableSelection.test.ts   # Variable management logic
├── useStatisticsSettings.test.ts  # Statistics configuration
├── useZScoreProcessing.test.ts    # Z-score variable creation
├── formatters.test.ts            # Result formatting utilities
└── integration/                  # Integration tests
```

### 8.2 Key Test Categories

- **UI Tests**: Modal rendering, tab switching, button interactions, tour triggers
- **Hook Tests**: Isolated business logic testing untuk setiap custom hook
- **Worker Integration**: Mock Web Worker responses dan error handling
- **Result Formatting**: Validation hasil formatting untuk berbagai konfigurasi
- **Z-Score Processing**: Variable creation dan data population testing

## 9. Performance Considerations

### 9.1 Web Worker Usage

```typescript
// Worker pool untuk menghindari overhead creation
const workerClient = createPooledWorkerClient('descriptives');

// Performance monitoring
const startTime = performance.now();
// ... processing
const executionTime = performance.now() - startTime;
console.log(`[Descriptive] Analysis completed in ${executionTime.toFixed(2)}ms`);
```

### 9.2 Memory Management

```typescript
// Cleanup setelah completion
workerClientRef.current?.terminate();
workerClientRef.current = null;

// Cancel cleanup
useEffect(() => {
    return () => {
        cancelCalculation();
        workerClientRef.current?.terminate();
    };
}, [cancelCalculation]);
```

### 9.3 Result Accumulation Strategy

```typescript
// Accumulate results dalam refs untuk menghindari re-renders
const resultsRef = useRef<DescriptiveResult[]>([]);
const zScoresRef = useRef<ZScoreData>({});
const processedCountRef = useRef<number>(0);
const errorCountRef = useRef<number>(0);
```

## 10. Best Practices untuk Developer

### 10.1 State Management

- Gunakan custom hooks untuk memisahkan UI dari business logic
- Implement persistency untuk user experience yang baik
- Validate state sebelum kirim ke worker
- Handle loading dan error states dengan proper

### 10.2 Error Handling

```typescript
// Comprehensive error handling
workerClient.onError((error: ErrorEvent) => {
    console.error("Descriptive worker error:", error);
    setErrorMsg(`Worker error: ${error.message}`);
    setIsCalculating(false);
    workerClientRef.current?.terminate();
});
```

### 10.3 Code Organization

- Pisahkan concerns dengan hooks terpisah
- Gunakan TypeScript untuk type safety
- Dokumentasikan complex logic dengan komentar
- Follow established patterns untuk consistency

### 10.4 Performance Optimization

- Gunakan Web Workers untuk heavy calculations
- Implement proper cleanup untuk prevent memory leaks
- Use refs untuk data accumulation tanpa re-renders
- Monitor performance dengan logging

## 11. Troubleshooting

### 11.1 Common Issues

1. **Worker Errors**: Check console untuk Web Worker errors
2. **Variable Loading**: Verify variable store state dan filtering logic
3. **Z-Score Creation**: Check variable store permissions dan data store access
4. **State Persistence**: Verify IndexedDB storage dan form data loading
5. **Result Formatting**: Check measurement level validation logic

### 11.2 Debug Tips

```typescript
// Enable detailed logging
if (process.env.NODE_ENV === 'development') {
    console.log('[Descriptive] Debug:', {
        selectedVariables,
        displayStatistics,
        workerInput,
        results: resultsRef.current
    });
}
```

### 11.3 Performance Debugging

```typescript
// Performance monitoring
const startTime = performance.now();
// ... operation
const executionTime = performance.now() - startTime;

if (executionTime > 1000) { // Log slow operations
    console.warn(`[Descriptive] Slow operation: ${executionTime.toFixed(2)}ms`);
}
```

## 12. Future Enhancements

- [ ] **Advanced Statistics**: Support untuk confidence intervals dan hypothesis testing
- [ ] **Chart Integration**: Built-in visualization untuk descriptive statistics
- [ ] **Export Functionality**: Export hasil ke berbagai format (CSV, SPSS, etc.)
- [ ] **Batch Processing**: Optimisasi untuk large datasets
- [ ] **Memory Optimization**: Streaming processing untuk very large datasets
- [ ] **Real-time Updates**: Live preview saat user mengubah konfigurasi
