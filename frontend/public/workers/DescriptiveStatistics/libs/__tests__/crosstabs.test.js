const fs = require('fs');
const path = require('path');

// Helper to load worker scripts into the Node test environment.
const loadScript = (scriptPath) => {
  const normalized = scriptPath.startsWith('/') ? scriptPath.slice(1) : scriptPath;
  const absolutePath = path.resolve(__dirname, '../', normalized);
  const scriptContent = fs.readFileSync(absolutePath, 'utf8');
  new Function(scriptContent)();
};

// -------------------------------------------------------------
//  Set up a faux Web-Worker global scope
// -------------------------------------------------------------

global.self = global;
global.importScripts = loadScript;

// Load required scripts
loadScript('utils/utils.js');
loadScript('crosstabs/crosstabs.js');

const CrosstabsCalculator = global.self.CrosstabsCalculator;

// -------------------------------------------------------------
//  Unit tests
// -------------------------------------------------------------

describe('CrosstabsCalculator', () => {
    
    describe('Single Variable (Backward Compatibility)', () => {
        // Define simple numeric row/column variables
        const rowVar = { name: 'rowVar', measure: 'nominal' };
        const colVar = { name: 'colVar', measure: 'nominal' };

        // Build a dataset that forms the following 2x2 contingency table:
        //            colVar
        //            0    1
        //  rowVar 0  3    1
        //         1  1    3
        //  Expected Pearson Chi-Square = 2 (df = 1)
        const data = [];
        for (let i = 0; i < 3; i++) data.push({ rowVar: 0, colVar: 0 });
        data.push({ rowVar: 0, colVar: 1 });
        data.push({ rowVar: 1, colVar: 0 });
        for (let i = 0; i < 3; i++) data.push({ rowVar: 1, colVar: 1 });

        const calc = new CrosstabsCalculator({ variable: { row: rowVar, col: colVar }, data });

        it('should correctly compute Pearson Chi-Square and degrees of freedom', () => {
            const { value, df } = calc.getPearsonChiSquare();
            expect(df).toBe(1);
            expect(value).toBeCloseTo(2);
        });

        it('should build the correct contingency table totals', () => {
            const stats = calc.getStatistics();
            expect(stats.summary.totalCases).toBe(8);

            // Row totals should each equal 4 (without marginal)
            expect(stats.summary.rowTotals).toEqual([4, 4, 8]); // Extended with grand total
            // Column totals should each equal 4 (without marginal)
            expect(stats.summary.colTotals).toEqual([4, 4, 8]); // Extended with grand total
        });

        it('should create extended table with marginal totals', () => {
            const stats = calc.getStatistics();
            
            // Should be 3x3 (2+1 x 2+1) with marginals
            expect(stats.summary.rows).toBe(3);
            expect(stats.summary.cols).toBe(3);
            expect(stats.summary.originalRows).toBe(2);
            expect(stats.summary.originalCols).toBe(2);
            
            // Extended table should include totals
            expect(stats.contingencyTable).toHaveLength(3);
            expect(stats.contingencyTable[0]).toHaveLength(3);
            
            // Check marginal totals in table
            expect(stats.contingencyTable[0][2]).toBe(4); // Row 0 total
            expect(stats.contingencyTable[1][2]).toBe(4); // Row 1 total
            expect(stats.contingencyTable[2][0]).toBe(4); // Col 0 total
            expect(stats.contingencyTable[2][1]).toBe(4); // Col 1 total
            expect(stats.contingencyTable[2][2]).toBe(8); // Grand total
        });

        it('should include Total labels in categories', () => {
            const stats = calc.getStatistics();
            
            expect(stats.summary.rowCategories).toEqual(['rowVar=0', 'rowVar=1', 'Total']);
            expect(stats.summary.colCategories).toEqual(['colVar=0', 'colVar=1', 'Total']);
        });
    });

    describe('Multiple Row Variables', () => {
        const rowVar1 = { name: 'gender', measure: 'nominal' };
        const rowVar2 = { name: 'age_group', measure: 'nominal' };
        const colVar = { name: 'satisfaction', measure: 'nominal' };

        // Create data with combinations
        const data = [
            { gender: 'M', age_group: 'young', satisfaction: 'high' },
            { gender: 'M', age_group: 'young', satisfaction: 'high' },
            { gender: 'M', age_group: 'young', satisfaction: 'low' },
            { gender: 'M', age_group: 'old', satisfaction: 'high' },
            { gender: 'F', age_group: 'young', satisfaction: 'high' },
            { gender: 'F', age_group: 'old', satisfaction: 'low' },
            { gender: 'F', age_group: 'old', satisfaction: 'low' },
        ];

        const calc = new CrosstabsCalculator({ 
            variable: { row: [rowVar1, rowVar2], col: colVar }, 
            data 
        });

        it('should create combination categories for multiple row variables', () => {
            const stats = calc.getStatistics();
            
            expect(stats.summary.rowVariables).toEqual(['gender', 'age_group']);
            expect(stats.summary.colVariables).toEqual(['satisfaction']);
            
            // Should have combinations of gender × age_group
            const rowCats = stats.summary.rowCategories;
            expect(rowCats).toContain('gender=F × age_group=old');
            expect(rowCats).toContain('gender=F × age_group=young');
            expect(rowCats).toContain('gender=M × age_group=old');
            expect(rowCats).toContain('gender=M × age_group=young');
            expect(rowCats).toContain('Total');
        });

        it('should correctly compute extended table dimensions', () => {
            const stats = calc.getStatistics();
            
            // Should have 4 row combinations + 1 total = 5 rows
            // Should have 2 col categories + 1 total = 3 cols
            expect(stats.summary.rows).toBe(5);
            expect(stats.summary.cols).toBe(3);
            expect(stats.summary.originalRows).toBe(4);
            expect(stats.summary.originalCols).toBe(2);
        });

        it('should compute marginal totals correctly', () => {
            const stats = calc.getStatistics();
            
            // Check grand total
            expect(stats.summary.totalCases).toBe(7);
            
            // Check that row and col totals sum to grand total
            const rowTotalsSum = stats.summary.rowTotals.slice(0, -1).reduce((a, b) => a + b, 0);
            const colTotalsSum = stats.summary.colTotals.slice(0, -1).reduce((a, b) => a + b, 0);
            
            expect(rowTotalsSum).toBe(7);
            expect(colTotalsSum).toBe(7);
        });
    });

    describe('Multiple Column Variables', () => {
        const rowVar = { name: 'product', measure: 'nominal' };
        const colVar1 = { name: 'region', measure: 'nominal' };
        const colVar2 = { name: 'quarter', measure: 'nominal' };

        const data = [
            { product: 'A', region: 'North', quarter: 'Q1' },
            { product: 'A', region: 'North', quarter: 'Q2' },
            { product: 'A', region: 'South', quarter: 'Q1' },
            { product: 'B', region: 'North', quarter: 'Q1' },
            { product: 'B', region: 'South', quarter: 'Q2' },
            { product: 'B', region: 'South', quarter: 'Q2' },
        ];

        const calc = new CrosstabsCalculator({ 
            variable: { row: rowVar, col: [colVar1, colVar2] }, 
            data 
        });

        it('should create combination categories for multiple column variables', () => {
            const stats = calc.getStatistics();
            
            expect(stats.summary.rowVariables).toEqual(['product']);
            expect(stats.summary.colVariables).toEqual(['region', 'quarter']);
            
            // Should have combinations of region × quarter
            const colCats = stats.summary.colCategories;
            expect(colCats).toContain('region=North × quarter=Q1');
            expect(colCats).toContain('region=North × quarter=Q2');
            expect(colCats).toContain('region=South × quarter=Q1');
            expect(colCats).toContain('region=South × quarter=Q2');
            expect(colCats).toContain('Total');
        });

        it('should compute correct table dimensions', () => {
            const stats = calc.getStatistics();
            
            // Should have 2 row categories + 1 total = 3 rows
            // Should have 4 col combinations + 1 total = 5 cols
            expect(stats.summary.rows).toBe(3);
            expect(stats.summary.cols).toBe(5);
        });
    });

    describe('Multiple Row AND Column Variables', () => {
        const rowVar1 = { name: 'gender', measure: 'nominal' };
        const rowVar2 = { name: 'education', measure: 'nominal' };
        const colVar1 = { name: 'income', measure: 'nominal' };
        const colVar2 = { name: 'region', measure: 'nominal' };

        const data = [
            { gender: 'M', education: 'High', income: 'Low', region: 'Urban' },
            { gender: 'M', education: 'High', income: 'High', region: 'Urban' },
            { gender: 'M', education: 'Low', income: 'Low', region: 'Rural' },
            { gender: 'F', education: 'High', income: 'High', region: 'Urban' },
            { gender: 'F', education: 'High', income: 'High', region: 'Rural' },
            { gender: 'F', education: 'Low', income: 'Low', region: 'Urban' },
        ];

        const calc = new CrosstabsCalculator({ 
            variable: { row: [rowVar1, rowVar2], col: [colVar1, colVar2] }, 
            data 
        });

        it('should handle multiple variables in both dimensions', () => {
            const stats = calc.getStatistics();
            
            expect(stats.summary.rowVariables).toEqual(['gender', 'education']);
            expect(stats.summary.colVariables).toEqual(['income', 'region']);
            
            // Check that we have combinations in both dimensions
            const rowCats = stats.summary.rowCategories;
            const colCats = stats.summary.colCategories;
            
            expect(rowCats.some(cat => cat.includes('gender=') && cat.includes('education='))).toBe(true);
            expect(colCats.some(cat => cat.includes('income=') && cat.includes('region='))).toBe(true);
        });

        it('should maintain single analysis result', () => {
            const stats = calc.getStatistics();
            
            // Should be one unified table, not separate analyses
            expect(stats.contingencyTable).toBeDefined();
            expect(stats.cellStatistics).toBeDefined();
            expect(stats.summary.totalCases).toBe(6);
        });

        it('should compute correct extended table structure', () => {
            const stats = calc.getStatistics();
            
            // Verify extended table includes marginals
            const lastRowIndex = stats.summary.rows - 1;
            const lastColIndex = stats.summary.cols - 1;
            
            // Grand total should be in bottom-right corner
            expect(stats.contingencyTable[lastRowIndex][lastColIndex]).toBe(6);
            
            // Marginal totals should exist
            expect(stats.cellStatistics[lastRowIndex][lastColIndex].rowPercent).toBe(100);
            expect(stats.cellStatistics[lastRowIndex][lastColIndex].colPercent).toBe(100);
        });
    });

    describe('Date Handling', () => {
        const dateVar = { name: 'date_field', measure: 'scale' };
        const colVar = { name: 'category', measure: 'nominal' };

        const data = [
            { date_field: '01-01-2023', category: 'A' },
            { date_field: '02-01-2023', category: 'A' },
            { date_field: '01-01-2023', category: 'B' },
            { date_field: '03-01-2023', category: 'B' },
        ];

        const calc = new CrosstabsCalculator({ 
            variable: { row: dateVar, col: colVar }, 
            data 
        });

        it('should handle date strings in dd-mm-yyyy format', () => {
            const stats = calc.getStatistics();
            
            // Should convert dates back to display format
            const rowCats = stats.summary.rowCategories;
            expect(rowCats.some(cat => cat.includes('01-01-2023'))).toBe(true);
            expect(rowCats.some(cat => cat.includes('02-01-2023'))).toBe(true);
            expect(rowCats.some(cat => cat.includes('03-01-2023'))).toBe(true);
        });
    });

    describe('Missing Values', () => {
        const rowVar = { name: 'var1', measure: 'nominal', missing: [999] };
        const colVar = { name: 'var2', measure: 'nominal', missing: [-1] };

        const data = [
            { var1: 1, var2: 1 },
            { var1: 1, var2: 2 },
            { var1: 2, var2: 1 },
            { var1: 999, var2: 1 }, // Missing row
            { var1: 1, var2: -1 },  // Missing col
            { var1: 999, var2: -1 }, // Both missing
        ];

        const calc = new CrosstabsCalculator({ 
            variable: { row: rowVar, col: colVar }, 
            data 
        });

        it('should exclude missing values from analysis', () => {
            const stats = calc.getStatistics();
            
            // Should only count valid cases (3 valid: [1,1], [1,2], [2,1])
            expect(stats.summary.valid).toBe(3);
            expect(stats.summary.missing).toBe(3);
            expect(stats.summary.totalCases).toBe(3);
        });

        it('should not include missing values in categories', () => {
            const stats = calc.getStatistics();
            
            const rowCats = stats.summary.rowCategories;
            const colCats = stats.summary.colCategories;
            
            // Categories should only show valid values: var1=[1,2], var2=[1,2]
            expect(rowCats).toContain('var1=1');
            expect(rowCats).toContain('var1=2');
            expect(rowCats).toContain('Total');
            expect(rowCats.some(cat => cat.includes('999'))).toBe(false);
            
            expect(colCats).toContain('var2=1');
            expect(colCats).toContain('var2=2');
            expect(colCats).toContain('Total');
            expect(colCats.some(cat => cat.includes('-1'))).toBe(false);
        });
    });

    describe('Weighted Analysis', () => {
        const rowVar = { name: 'group', measure: 'nominal' };
        const colVar = { name: 'outcome', measure: 'nominal' };

        const data = [
            { group: 'A', outcome: 'Success' },
            { group: 'A', outcome: 'Fail' },
            { group: 'B', outcome: 'Success' },
            { group: 'B', outcome: 'Fail' },
        ];

        const weights = [2.5, 1.5, 3.0, 2.0]; // Non-integer weights

        const calc = new CrosstabsCalculator({ 
            variable: { row: rowVar, col: colVar }, 
            data, 
            weights,
            options: { nonintegerWeights: 'roundCell' }
        });

        it('should handle weighted data correctly', () => {
            const stats = calc.getStatistics();
            
            // Total should reflect weights (rounded): 3+2+3+2=10
            expect(stats.summary.totalCases).toBe(10);
        });

        it('should compute weighted percentages correctly', () => {
            const stats = calc.getStatistics();
            
            // Based on actual weights table: [[2, 3], [2, 3]] with totals [5, 5]
            // Cell [0,0] has count 2 (rounded from 2.5), total 10, so 20%
            const cellStats = stats.cellStatistics;
            
            expect(cellStats[0][0].count).toBe(2); // Actual count from rounded weights
            expect(cellStats[0][0].totalPercent).toBeCloseTo(20, 1); // 2/10 * 100
        });
    });

    describe('Error Handling', () => {
        it('should throw error when row variable is missing', () => {
            expect(() => {
                new CrosstabsCalculator({ 
                    variable: { col: { name: 'col', measure: 'nominal' } }, 
                    data: [] 
                });
            }).toThrow('Definisi variabel baris dan kolom diperlukan');
        });

        it('should throw error when column variable is missing', () => {
            expect(() => {
                new CrosstabsCalculator({ 
                    variable: { row: { name: 'row', measure: 'nominal' } }, 
                    data: [] 
                });
            }).toThrow('Definisi variabel baris dan kolom diperlukan');
        });

        it('should handle empty data gracefully', () => {
            const calc = new CrosstabsCalculator({ 
                variable: { 
                    row: { name: 'row', measure: 'nominal' },
                    col: { name: 'col', measure: 'nominal' }
                }, 
                data: [] 
            });

            const stats = calc.getStatistics();
            expect(stats.summary.totalCases).toBe(0);
            expect(stats.summary.rows).toBe(1); // Just total row
            expect(stats.summary.cols).toBe(1); // Just total col
        });
    });

    describe('Cell Statistics', () => {
        const rowVar = { name: 'treatment', measure: 'nominal' };
        const colVar = { name: 'outcome', measure: 'nominal' };

        const data = [
            { treatment: 'A', outcome: 'Success' },
            { treatment: 'A', outcome: 'Success' },
            { treatment: 'A', outcome: 'Fail' },
            { treatment: 'B', outcome: 'Success' },
            { treatment: 'B', outcome: 'Fail' },
            { treatment: 'B', outcome: 'Fail' },
        ];

        const calc = new CrosstabsCalculator({ 
            variable: { row: rowVar, col: colVar }, 
            data 
        });

        it('should compute expected counts correctly', () => {
            const stats = calc.getStatistics();
            const cellStats = stats.cellStatistics;
            
            // Check that expected counts are computed
            expect(cellStats[0][0].expected).toBeDefined();
            expect(typeof cellStats[0][0].expected).toBe('number');
        });

        it('should compute residuals correctly', () => {
            const stats = calc.getStatistics();
            const cellStats = stats.cellStatistics;
            
            // Check that residuals are computed
            expect(cellStats[0][0].residual).toBeDefined();
            expect(cellStats[0][0].standardizedResidual).toBeDefined();
            expect(cellStats[0][0].adjustedResidual).toBeDefined();
        });

        it('should compute percentages correctly', () => {
            const stats = calc.getStatistics();
            const cellStats = stats.cellStatistics;
            
            // Check that all percentages are computed
            expect(cellStats[0][0].rowPercent).toBeDefined();
            expect(cellStats[0][0].colPercent).toBeDefined();
            expect(cellStats[0][0].totalPercent).toBeDefined();
            
            // Row percentages should sum to 100 within each row
            const row0PercentSum = cellStats[0][0].rowPercent + cellStats[0][1].rowPercent;
            expect(row0PercentSum).toBeCloseTo(100, 1);
        });

        it('should have correct marginal statistics', () => {
            const stats = calc.getStatistics();
            const cellStats = stats.cellStatistics;
            
            // Last row and column should be marginals
            const lastRow = stats.summary.rows - 1;
            const lastCol = stats.summary.cols - 1;
            
            // Marginal cells should have 100% in their respective dimension
            expect(cellStats[0][lastCol].rowPercent).toBe(100); // Row marginal
            expect(cellStats[lastRow][0].colPercent).toBe(100); // Column marginal
            expect(cellStats[lastRow][lastCol].rowPercent).toBe(100); // Grand total
            expect(cellStats[lastRow][lastCol].colPercent).toBe(100); // Grand total
        });
    });
});