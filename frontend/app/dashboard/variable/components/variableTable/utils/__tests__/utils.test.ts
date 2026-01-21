import {
  enhancedTextRenderer,
  nullSafeEnhancedRenderer,
  formatMissingValuesDisplay,
  formatValueLabelsDisplay,
  transformVariablesToTableData,
} from '../utils';
import type { Variable, ValueLabel, MissingValuesSpec } from '@/types/Variable';
import type Handsontable from 'handsontable';
import { textRenderer } from 'handsontable/renderers';

// Mock textRenderer
jest.mock('handsontable/renderers', () => ({
  textRenderer: jest.fn(),
}));

const mockTextRenderer = textRenderer as jest.MockedFunction<typeof textRenderer>;

describe('utils', () => {
  let mockTd: HTMLTableCellElement;
  let mockInstance: Handsontable;
  let mockCellProperties: Handsontable.CellProperties;

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Create mock table cell
    mockTd = document.createElement('td');
    mockTd.style = {} as CSSStyleDeclaration;
    
    // Mock Handsontable instance
    mockInstance = {} as Handsontable;
    
    // Mock cell properties
    mockCellProperties = {} as Handsontable.CellProperties;
    
    // Mock textRenderer
    mockTextRenderer.mockImplementation(() => mockTd);
  });

  describe('enhancedTextRenderer', () => {
    it('calls textRenderer first', () => {
      enhancedTextRenderer(mockInstance, mockTd, 0, 0, 'prop', 'value', mockCellProperties);
      
      expect(mockTextRenderer).toHaveBeenCalledWith(
        mockInstance,
        mockTd,
        0,
        0,
        'prop',
        'value',
        mockCellProperties,
      );
    });

    it('applies enhanced CSS properties', () => {
      const result = enhancedTextRenderer(mockInstance, mockTd, 0, 0, 'prop', 'value', mockCellProperties);
      
      expect(result.style.whiteSpace).toBe('nowrap');
      expect(result.style.overflow).toBe('hidden');
      expect(result.style.textOverflow).toBe('ellipsis');
      expect(result.style.wordBreak).toBe('keep-all');
      expect(result.style.wordWrap).toBe('normal');
      expect(result.style.hyphens).toBe('none');
      expect(result.style.overflowWrap).toBe('normal');
      expect(result.style.lineHeight).toBe('1.2');
      expect(result.style.maxWidth).toBe('100%');
    });

    it('adds title attribute for non-empty values', () => {
      const result = enhancedTextRenderer(mockInstance, mockTd, 0, 0, 'prop', 'test value', mockCellProperties);
      
      expect(result.title).toBe('test value');
    });

    it('adds title attribute for numeric values', () => {
      const result = enhancedTextRenderer(mockInstance, mockTd, 0, 0, 'prop', 123, mockCellProperties);
      
      expect(result.title).toBe('123');
    });

    it('removes title attribute for null values', () => {
      mockTd.title = 'existing title';
      const result = enhancedTextRenderer(mockInstance, mockTd, 0, 0, 'prop', null, mockCellProperties);
      
      expect(result.hasAttribute('title')).toBe(false);
    });

    it('removes title attribute for empty string values', () => {
      mockTd.title = 'existing title';
      const result = enhancedTextRenderer(mockInstance, mockTd, 0, 0, 'prop', '', mockCellProperties);
      
      expect(result.hasAttribute('title')).toBe(false);
    });

    it('returns the table cell element', () => {
      const result = enhancedTextRenderer(mockInstance, mockTd, 0, 0, 'prop', 'value', mockCellProperties);
      
      expect(result).toBe(mockTd);
    });
  });

  describe('nullSafeEnhancedRenderer', () => {
    it('calls textRenderer with empty string for null values', () => {
      const result = nullSafeEnhancedRenderer(mockInstance, mockTd, 0, 0, 'prop', null, mockCellProperties);
      
      expect(mockTextRenderer).toHaveBeenCalledWith(
        mockInstance,
        mockTd,
        0,
        0,
        'prop',
        '',
        mockCellProperties,
      );
      expect(result).toBe(mockTd);
    });

    it('calls textRenderer with empty string for undefined values', () => {
      const result = nullSafeEnhancedRenderer(mockInstance, mockTd, 0, 0, 'prop', undefined, mockCellProperties);
      
      expect(mockTextRenderer).toHaveBeenCalledWith(
        mockInstance,
        mockTd,
        0,
        0,
        'prop',
        '',
        mockCellProperties,
      );
      expect(result).toBe(mockTd);
    });

    it('calls enhancedTextRenderer for valid values', () => {
      const result = nullSafeEnhancedRenderer(mockInstance, mockTd, 0, 0, 'prop', 'value', mockCellProperties);
      
      expect(mockTextRenderer).toHaveBeenCalledWith(
        mockInstance,
        mockTd,
        0,
        0,
        'prop',
        'value',
        mockCellProperties,
      );
      expect(result.title).toBe('value');
    });
  });

  describe('formatMissingValuesDisplay', () => {
    it('returns empty string when missing is null', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: null,
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('');
    });

    it('returns empty string when missing is undefined', () => {
      const variable = {
        missing: undefined,
      } as Variable;

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('');
    });

    it('formats range with both min and max', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: {
          range: { min: 90, max: 99 },
          discrete: null,
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('90 thru 99');
    });

    it('formats range with min only', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: {
          range: { min: 90, max: undefined },
          discrete: null,
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('90 thru HIGHEST');
    });

    it('formats range with max only', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: {
          range: { min: undefined, max: 99 },
          discrete: null,
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('LOWEST thru 99');
    });

    it('formats discrete values', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: {
          range: null,
          discrete: ['98', '99'],
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('98, 99');
    });

    it('formats discrete values with space character', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'STRING',
        width: 20,
        decimals: 0,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'nominal',
        values: [],
        missing: {
          range: null,
          discrete: [' ', '99'],
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe("'[Space]', 99");
    });

    it('combines range and discrete values', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: {
          range: { min: 90, max: 92 },
          discrete: ['98', '99'],
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('90 thru 92, 98, 99');
    });

    it('handles empty discrete array', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: {
          range: null,
          discrete: [],
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('');
    });

    it('handles invalid range (min > max)', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: {
          range: { min: 99, max: 90 },
          discrete: null,
        },
      };

      const result = formatMissingValuesDisplay(variable);
      expect(result).toBe('');
    });
  });

  describe('formatValueLabelsDisplay', () => {
    it('returns empty string for empty values array', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'NUMERIC',
        width: 8,
        decimals: 2,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'scale',
        values: [],
        missing: null,
      };

      const result = formatValueLabelsDisplay(variable);
      expect(result).toBe('');
    });

    it('returns empty string for null values', () => {
      const variable = {
        values: null,
      } as unknown as Variable;

      const result = formatValueLabelsDisplay(variable);
      expect(result).toBe('');
    });

    it('returns empty string for undefined values', () => {
      const variable = {
        values: undefined,
      } as unknown as Variable;

      const result = formatValueLabelsDisplay(variable);
      expect(result).toBe('');
    });

    it('formats single value label', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'STRING',
        width: 20,
        decimals: 0,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'nominal',
        values: [{ value: '1', label: 'Option 1' }],
        missing: null,
      };

      const result = formatValueLabelsDisplay(variable);
      expect(result).toBe('1: Option 1');
    });

    it('formats multiple value labels', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'STRING',
        width: 20,
        decimals: 0,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'nominal',
        values: [
          { value: '1', label: 'Option 1' },
          { value: '2', label: 'Option 2' },
          { value: '3', label: 'Option 3' },
        ],
        missing: null,
      };

      const result = formatValueLabelsDisplay(variable);
      expect(result).toBe('1: Option 1, 2: Option 2, 3: Option 3');
    });

    it('formats space character value', () => {
      const variable: Variable = {
        id: '1',
        name: 'var1',
        type: 'STRING',
        width: 20,
        decimals: 0,
        columnIndex: 0,
        label: 'Variable 1',
        measure: 'nominal',
        values: [
          { value: ' ', label: 'Space Option' },
          { value: '1', label: 'Regular Option' },
        ],
        missing: null,
      };

      const result = formatValueLabelsDisplay(variable);
      expect(result).toBe('[Space]: Space Option, 1: Regular Option');
    });

    it('handles non-array values gracefully', () => {
      const variable = {
        values: 'not an array',
      } as unknown as Variable;

      const result = formatValueLabelsDisplay(variable);
      expect(result).toBe('');
    });
  });

  describe('transformVariablesToTableData', () => {
    // Mock COLUMN_INDEX_TO_FIELD_MAP for testing
    const mockColumnIndexToFieldMap = [
      'name',
      'type',
      'width',
      'decimals',
      'label',
      'values',
      'measure',
      'missing',
    ];

    beforeEach(() => {
      // Mock the module to return our test field map
      jest.doMock('../tableConfig', () => ({
        DEFAULT_MIN_ROWS: 10,
        COLUMN_INDEX_TO_FIELD_MAP: mockColumnIndexToFieldMap,
      }));
    });

    it('transforms variables correctly', () => {
      const variables: Variable[] = [
        {
          id: '1',
          name: 'var1',
          type: 'NUMERIC',
          width: 8,
          decimals: 2,
          columnIndex: 0,
          label: 'Variable 1',
          measure: 'scale',
          values: [],
          missing: null,
        },
        {
          id: '2',
          name: 'var2',
          type: 'STRING',
          width: 20,
          decimals: 0,
          columnIndex: 2,
          label: 'Variable 2',
          measure: 'nominal',
          values: [{ value: '1', label: 'Option 1' }],
          missing: { discrete: ['99'], range: null },
        },
      ];

      const result = transformVariablesToTableData(variables);

      // Should have at least 10 rows (DEFAULT_MIN_ROWS)
      expect(result.length).toBeGreaterThanOrEqual(10);
      // Should have as many rows as the highest columnIndex + 1, or DEFAULT_MIN_ROWS
      expect(result.length).toBe(Math.max(10, 2 + 1));

      // First row should contain var1 data
      expect(result[0]).toEqual([
        'var1',        // name
        'NUMERIC',     // type
        8,             // width
        2,             // decimals
        'Variable 1',  // label
        '',            // values (formatted)
        'scale',       // measure
        '',            // missing (formatted)
      ]);

      // Third row should contain var2 data (columnIndex 2)
      expect(result[2]).toEqual([
        'var2',        // name
        'STRING',      // type
        20,            // width
        0,             // decimals
        'Variable 2',  // label
        '1: Option 1', // values (formatted)
        'nominal',     // measure
        '99',          // missing (formatted)
      ]);

      // Empty rows should be filled with empty strings
      expect(result[1]).toEqual(Array(mockColumnIndexToFieldMap.length).fill(''));
    });

    it('handles empty variables array', () => {
      const result = transformVariablesToTableData([]);

      expect(result.length).toBe(10); // DEFAULT_MIN_ROWS
      expect(result[0]).toEqual(Array(mockColumnIndexToFieldMap.length).fill(''));
    });

    it('handles variables with missing properties', () => {
      const variables = [
        {
          id: '1',
          name: 'var1',
          type: 'NUMERIC',
          columnIndex: 0,
          // missing other properties
        } as Variable,
      ];

      const result = transformVariablesToTableData(variables);

      expect(result[0]).toEqual([
        'var1',    // name
        'NUMERIC', // type
        '',        // width (missing, should be empty)
        '',        // decimals (missing, should be empty)
        '',        // label (missing, should be empty)
        '',        // values (formatted, empty)
        '',        // measure (missing, should be empty)
        '',        // missing (formatted, empty)
      ]);
    });

    it('ensures minimum row count', () => {
      const variables: Variable[] = [
        {
          id: '1',
          name: 'var1',
          type: 'NUMERIC',
          width: 8,
          decimals: 2,
          columnIndex: 1,
          label: 'Variable 1',
          measure: 'scale',
          values: [],
          missing: null,
        },
      ];

      const result = transformVariablesToTableData(variables);

      // Should be at least DEFAULT_MIN_ROWS (10)
      expect(result.length).toBe(10);
    });

    it('expands to accommodate highest columnIndex', () => {
      const variables: Variable[] = [
        {
          id: '1',
          name: 'var1',
          type: 'NUMERIC',
          width: 8,
          decimals: 2,
          columnIndex: 15, // Higher than DEFAULT_MIN_ROWS
          label: 'Variable 1',
          measure: 'scale',
          values: [],
          missing: null,
        },
      ];

      const result = transformVariablesToTableData(variables);

      // Should be columnIndex + 1 = 16
      expect(result.length).toBe(16);
      expect(result[15]).toEqual([
        'var1',        // name
        'NUMERIC',     // type
        8,             // width
        2,             // decimals
        'Variable 1',  // label
        '',            // values (formatted)
        'scale',       // measure
        '',            // missing (formatted)
      ]);
    });
  });
});
