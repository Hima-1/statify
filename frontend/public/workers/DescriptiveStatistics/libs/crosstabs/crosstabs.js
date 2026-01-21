if (typeof self !== 'undefined' && typeof self.importScripts === 'function') {
    if (typeof isNumeric === 'undefined') { 
        importScripts('../utils/utils.js');
    }
}

class CrosstabsCalculator {
    constructor({ variable, data, weights, options }) {
        if (!variable || !variable.row || !variable.col) {
            throw new Error("Definisi variabel baris dan kolom diperlukan.");
        }
        
        // Support untuk multiple variables
        this.rowVars = Array.isArray(variable.row) ? variable.row : [variable.row];
        this.colVars = Array.isArray(variable.col) ? variable.col : [variable.col];
        this.data = data;
        this.weights = weights;
        this.options = options || {};

        this.initialized = false;
        this.memo = {};

        this.table = []; 
        this.rowTotals = []; 
        this.colTotals = []; 
        this.rowCategories = []; 
        this.colCategories = []; 
        this.W = 0; 
        this.validWeight = 0; 
        this.missingWeight = 0; 
        this.R = 0; 
        this.C = 0;

        // Periksa apakah data baris atau kolom mengandung tanggal dd-mm-yyyy
        this.isRowDateData = this.rowVars.some(rowVar => {
            const rowData = this.data.map(d => d[rowVar.name]);
            return rowData.some(value => 
                typeof value === 'string' && isDateString(value)
            );
        });
        
        this.isColDateData = this.colVars.some(colVar => {
            const colData = this.data.map(d => d[colVar.name]);
            return colData.some(value => 
                typeof value === 'string' && isDateString(value)
            );
        });
    }

    #initialize() {
        if (this.initialized) return;

        // Untuk multiple variables, kita perlu membuat kombinasi kategori
        const rowCombinationSet = new Set();
        const colCombinationSet = new Set();
        
        for (let i = 0; i < this.data.length; i++) {
            const rawWeight = this.weights ? (this.weights[i] ?? 1) : 1;
            const weight = this.#adjustCaseWeight(rawWeight);
            if (typeof weight !== 'number' || weight <= 0) continue;

            // Proses semua row variables
            const rowValues = [];
            let hasRowMissing = false;
            
            for (const rowVar of this.rowVars) {
                let processedValue = this.data[i][rowVar.name];
                
                // Konversi tanggal jika diperlukan
                if (this.isRowDateData && typeof processedValue === 'string' && isDateString(processedValue)) {
                    processedValue = dateStringToSpssSeconds(processedValue);
                }
                
                const isMissing = checkIsMissing(processedValue, { type: 'discrete', values: rowVar.missing || [] }, isNumeric(processedValue));
                if (isMissing) {
                    hasRowMissing = true;
                    break;
                }
                rowValues.push(processedValue);
            }

            // Proses semua column variables
            const colValues = [];
            let hasColMissing = false;
            
            for (const colVar of this.colVars) {
                let processedValue = this.data[i][colVar.name];
                
                // Konversi tanggal jika diperlukan
                if (this.isColDateData && typeof processedValue === 'string' && isDateString(processedValue)) {
                    processedValue = dateStringToSpssSeconds(processedValue);
                }
                
                const isMissing = checkIsMissing(processedValue, { type: 'discrete', values: colVar.missing || [] }, isNumeric(processedValue));
                if (isMissing) {
                    hasColMissing = true;
                    break;
                }
                colValues.push(processedValue);
            }

            if (!hasRowMissing && !hasColMissing) {
                // Buat kombinasi key untuk row dan column
                const rowKey = rowValues.join('|');
                const colKey = colValues.join('|');
                
                rowCombinationSet.add(rowKey);
                colCombinationSet.add(colKey);
                this.validWeight += weight;
            } else {
                this.missingWeight += weight;
            }
        }
        
        const sortCombinations = (arr) => {
            return Array.from(arr).sort((a, b) => {
                // Split combination keys dan compare setiap bagian
                const aParts = a.split('|');
                const bParts = b.split('|');
                
                for (let i = 0; i < Math.min(aParts.length, bParts.length); i++) {
                    const aNum = isNumeric(aParts[i]) ? Number(aParts[i]) : NaN;
                    const bNum = isNumeric(bParts[i]) ? Number(bParts[i]) : NaN;
                    
                    if (!isNaN(aNum) && !isNaN(bNum)) {
                        if (aNum !== bNum) return aNum - bNum;
                    } else {
                        const cmp = String(aParts[i]).localeCompare(String(bParts[i]), undefined, { numeric: true });
                        if (cmp !== 0) return cmp;
                    }
                }
                return aParts.length - bParts.length;
            });
        };
        
        this.rowCategories = sortCombinations(rowCombinationSet);
        this.colCategories = sortCombinations(colCombinationSet);
        this.R = this.rowCategories.length;
        this.C = this.colCategories.length;
        
        this.table = Array(this.R).fill(0).map(() => Array(this.C).fill(0));
        this.rowTotals = Array(this.R).fill(0);
        this.colTotals = Array(this.C).fill(0);

        for (let i = 0; i < this.data.length; i++) {
            const rawWeight = this.weights ? (this.weights[i] ?? 1) : 1;
            const weight = this.#adjustCaseWeight(rawWeight);
            
            if (typeof weight !== 'number' || weight <= 0) continue;

            // Proses kombinasi row variables
            const rowValues = [];
            let hasRowMissing = false;
            
            for (const rowVar of this.rowVars) {
                let processedValue = this.data[i][rowVar.name];
                
                if (this.isRowDateData && typeof processedValue === 'string' && isDateString(processedValue)) {
                    processedValue = dateStringToSpssSeconds(processedValue);
                }
                
                const isMissing = checkIsMissing(processedValue, { type: 'discrete', values: rowVar.missing || [] }, isNumeric(processedValue));
                if (isMissing) {
                    hasRowMissing = true;
                    break;
                }
                rowValues.push(processedValue);
            }

            // Proses kombinasi column variables
            const colValues = [];
            let hasColMissing = false;
            
            for (const colVar of this.colVars) {
                let processedValue = this.data[i][colVar.name];
                
                if (this.isColDateData && typeof processedValue === 'string' && isDateString(processedValue)) {
                    processedValue = dateStringToSpssSeconds(processedValue);
                }
                
                const isMissing = checkIsMissing(processedValue, { type: 'discrete', values: colVar.missing || [] }, isNumeric(processedValue));
                if (isMissing) {
                    hasColMissing = true;
                    break;
                }
                colValues.push(processedValue);
            }

            if (hasRowMissing || hasColMissing) continue;

            const rowKey = rowValues.join('|');
            const colKey = colValues.join('|');
            
            const rowIndex = this.rowCategories.indexOf(rowKey);
            const colIndex = this.colCategories.indexOf(colKey);

            if (rowIndex > -1 && colIndex > -1) {
                this.table[rowIndex][colIndex] += weight;
                this.rowTotals[rowIndex] += weight;
                this.colTotals[colIndex] += weight;
                this.W += weight; 
            }
        }

        // Terapkan penyesuaian bobot non-integer pada level sel jika dipilih
        const nonInt = (this.options && this.options.nonintegerWeights) || 'noAdjustment';
        if (nonInt === 'roundCell' || nonInt === 'truncateCell') {
            const adjustFn = nonInt === 'roundCell' ? Math.round : (x) => (x < 0 ? Math.ceil(x) : Math.trunc(x));
            const newTable = this.table.map(row => row.map(v => adjustFn(v)));
            // Hitung ulang total baris, kolom, dan grand total dari tabel yang telah disesuaikan
            const newRowTotals = newTable.map(row => row.reduce((a, b) => a + b, 0));
            const newColTotals = Array(this.C).fill(0);
            for (let j = 0; j < this.C; j++) {
                let s = 0;
                for (let iR = 0; iR < this.R; iR++) s += newTable[iR][j];
                newColTotals[j] = s;
            }
            const newW = newRowTotals.reduce((a, b) => a + b, 0);

            this.table = newTable;
            this.rowTotals = newRowTotals;
            this.colTotals = newColTotals;
            this.W = newW;
            this.validWeight = newW;
        }

        // Pastikan missing weight tidak termasuk dalam valid weight
        this.validWeight = this.W;

        this.initialized = true;
    }

    #adjustCaseWeight(weight) {
        const nonInt = (this.options && this.options.nonintegerWeights) || 'noAdjustment';
        if (nonInt === 'roundCase') return Math.round(weight);
        if (nonInt === 'truncateCase') return (weight < 0 ? Math.ceil(weight) : Math.trunc(weight));
        return weight;
    }
    
    _getExpectedCount(i, j) {
        this.#initialize();
        if (this.W === 0) return null;
        const expected = (this.rowTotals[i] * this.colTotals[j]) / this.W;
        return toSPSSFixed(expected, 1);
    }
    

    
    getStatistics() {
        this.#initialize();
        const cellStats = Array(this.R).fill(0).map(() => Array(this.C).fill(0));
        for (let i = 0; i < this.R; i++) {
            for (let j = 0; j < this.C; j++) {
                const f_ij = this.table[i][j];

                // 1) Expected count – keep both exact (for computation) and rounded (for display)
                const expectedExact = (this.rowTotals[i] * this.colTotals[j]) / this.W;
                const expectedRounded = toSPSSFixed(expectedExact, 1);

                // 2) Residuals based on the *exact* expected count (matches SPSS behaviour)
                const residual = toSPSSFixed(f_ij - expectedExact, 1);

                let standardizedResidual = null;
                let adjustedResidual = null;

                if (expectedExact && expectedExact > 0) {
                    const unroundedStandardized = (f_ij - expectedExact) / Math.sqrt(expectedExact);
                    standardizedResidual = toSPSSFixed(unroundedStandardized, 3);

                    if (this.W > 0) {
                        const rowProp = this.rowTotals[i] / this.W;
                        const colProp = this.colTotals[j] / this.W;
                        const denom = Math.sqrt(expectedExact * (1 - rowProp) * (1 - colProp));
                        if (denom !== 0) {
                            const unroundedAdjusted = (f_ij - expectedExact) / denom;
                            adjustedResidual = toSPSSFixed(unroundedAdjusted, 3);
                        }
                    }
                }

                cellStats[i][j] = {
                    count: f_ij,
                    expected: expectedRounded,      // display value (1-decimal rounded)
                    residual,                       // unstandardized residual (1-dec)
                    standardizedResidual,           // 3-dec
                    adjustedResidual,               // 3-dec
                    rowPercent: this.rowTotals[i] > 0 ? 100 * (f_ij / this.rowTotals[i]) : 0,
                    colPercent: this.colTotals[j] > 0 ? 100 * (f_ij / this.colTotals[j]) : 0,
                    totalPercent: this.W > 0 ? 100 * (f_ij / this.W) : 0,
                };
            }
        }

        // Konversi kembali kombinasi kategori ke format display
        const displayRowCategories = this.rowCategories.map(combinationKey => {
            const parts = combinationKey.split('|');
            const displayParts = [];
            
            for (let i = 0; i < parts.length; i++) {
                let part = parts[i];
                const rowVar = this.rowVars[i];
                
                // Konversi tanggal jika diperlukan
                if (this.isRowDateData && typeof part === 'string' && !isNaN(Number(part))) {
                    const dateString = spssSecondsToDateString(Number(part));
                    part = dateString || part;
                } else if (typeof part === 'string' && !isNaN(Number(part))) {
                    // Konversi kembali ke number jika memungkinkan untuk display yang lebih baik
                    part = Number(part);
                }
                
                displayParts.push(`${rowVar.name}=${part}`);
            }
            
            return displayParts.join(' × ');
        });
            
        const displayColCategories = this.colCategories.map(combinationKey => {
            const parts = combinationKey.split('|');
            const displayParts = [];
            
            for (let i = 0; i < parts.length; i++) {
                let part = parts[i];
                const colVar = this.colVars[i];
                
                // Konversi tanggal jika diperlukan
                if (this.isColDateData && typeof part === 'string' && !isNaN(Number(part))) {
                    const dateString = spssSecondsToDateString(Number(part));
                    part = dateString || part;
                } else if (typeof part === 'string' && !isNaN(Number(part))) {
                    // Konversi kembali ke number jika memungkinkan untuk display yang lebih baik
                    part = Number(part);
                }
                
                displayParts.push(`${colVar.name}=${part}`);
            }
            
            return displayParts.join(' × ');
        });

        // Tambahkan marginal totals untuk membuat tabel (n+1) × (m+1)
        const extendedTable = [];
        const extendedCellStats = [];
        
        // Copy data tabel asli dan tambahkan kolom total
        for (let i = 0; i < this.R; i++) {
            const row = [...this.table[i], this.rowTotals[i]];
            const statsRow = [...cellStats[i]];
            
            // Tambahkan statistik untuk kolom total (marginal)
            statsRow.push({
                count: this.rowTotals[i],
                expected: this.rowTotals[i], // Marginal expected sama dengan observed
                residual: 0,
                standardizedResidual: null,
                adjustedResidual: null,
                rowPercent: 100, // 100% untuk total baris
                colPercent: this.W > 0 ? 100 * (this.rowTotals[i] / this.W) : 0,
                totalPercent: this.W > 0 ? 100 * (this.rowTotals[i] / this.W) : 0,
            });
            
            extendedTable.push(row);
            extendedCellStats.push(statsRow);
        }
        
        // Tambahkan baris total
        const totalRow = [...this.colTotals, this.W];
        const totalStatsRow = [];
        
        for (let j = 0; j < this.C; j++) {
            totalStatsRow.push({
                count: this.colTotals[j],
                expected: this.colTotals[j], // Marginal expected sama dengan observed
                residual: 0,
                standardizedResidual: null,
                adjustedResidual: null,
                rowPercent: this.W > 0 ? 100 * (this.colTotals[j] / this.W) : 0,
                colPercent: 100, // 100% untuk total kolom
                totalPercent: this.W > 0 ? 100 * (this.colTotals[j] / this.W) : 0,
            });
        }
        
        // Tambahkan sel grand total
        totalStatsRow.push({
            count: this.W,
            expected: this.W,
            residual: 0,
            standardizedResidual: null,
            adjustedResidual: null,
            rowPercent: 100,
            colPercent: 100,
            totalPercent: 100,
        });
        
        extendedTable.push(totalRow);
        extendedCellStats.push(totalStatsRow);
        
        // Tambahkan label "Total" untuk marginal categories
        const extendedRowCategories = [...displayRowCategories, 'Total'];
        const extendedColCategories = [...displayColCategories, 'Total'];

        return {
            summary: {
                rows: this.R + 1, // +1 untuk row total
                cols: this.C + 1, // +1 untuk column total
                totalCases: this.W, 
                valid: this.validWeight,
                missing: this.missingWeight,
                rowCategories: extendedRowCategories,
                colCategories: extendedColCategories,
                rowTotals: [...this.rowTotals, this.W], // Tambahkan grand total
                colTotals: [...this.colTotals, this.W], // Tambahkan grand total
                originalRows: this.R, // Simpan dimensi asli untuk referensi
                originalCols: this.C, // Simpan dimensi asli untuk referensi
                rowVariables: this.rowVars.map(v => v.name),
                colVariables: this.colVars.map(v => v.name),
            },
            contingencyTable: extendedTable,
            cellStatistics: extendedCellStats,
        };
    }

    getPearsonChiSquare() {
        this.#initialize();
        const df = (this.R > 1 && this.C > 1) ? (this.R - 1) * (this.C - 1) : 0;
        if (this.W === 0 || df === 0) {
            return { value: 0, df };
        }
        let chi = 0;
        for (let i = 0; i < this.R; i++) {
            for (let j = 0; j < this.C; j++) {
                const expected = (this.rowTotals[i] * this.colTotals[j]) / this.W;
                if (expected > 0) {
                    const diff = this.table[i][j] - expected;
                    chi += (diff * diff) / expected;
                }
            }
        }
        return { value: chi, df };
    }
}

self.CrosstabsCalculator = CrosstabsCalculator;