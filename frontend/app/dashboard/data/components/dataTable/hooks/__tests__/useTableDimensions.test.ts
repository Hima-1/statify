import { renderHook } from '@testing-library/react';
import { useTableDimensions } from '../useTableDimensions';

// Mocks
const mockData = [
  [1, 'Alice', 25, 'Engineer'],
  [2, 'Bob', 30, 'Designer'],
  [3, 'Charlie', 35, 'Manager'],
];

const mockVariables = [
  { columnIndex: 0, name: 'ID' },
  { columnIndex: 1, name: 'Name' },
  { columnIndex: 2, name: 'Age' },
  { columnIndex: 3, name: 'Role' },
];

jest.mock('@/stores/useDataStore', () => ({
  useDataStore: jest.fn((selector: any) => selector({ data: mockData })),
}));

jest.mock('@/stores/useVariableStore', () => ({
  useVariableStore: jest.fn((selector: any) => selector({ variables: mockVariables })),
}));

jest.mock('../../constants', () => ({
  MIN_ROWS: 10,
  MIN_COLS: 5,
}));

describe('useTableDimensions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calculates correct actual dimensions with data and variables', () => {
    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumRows).toBe(3);
    expect(result.current.actualNumCols).toBe(4);
  });

  it('applies minimum constraints to target visual dimensions', () => {
    const { result } = renderHook(() => useTableDimensions());

    // Should use MIN_ROWS (10) since actual rows (3) is less
    expect(result.current.targetVisualDataRows).toBe(10);
    // Should use MIN_COLS (5) since actual cols (4) is less
    expect(result.current.targetVisualDataCols).toBe(5);
  });

  it('calculates display dimensions correctly', () => {
    const { result } = renderHook(() => useTableDimensions());

    // Display dimensions should be target + 1
    expect(result.current.displayNumRows).toBe(11); // 10 + 1
    expect(result.current.displayNumCols).toBe(6); // 5 + 1
  });

  it('handles empty data correctly', () => {
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: [] }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumRows).toBe(0);
    expect(result.current.targetVisualDataRows).toBe(10); // MIN_ROWS
    expect(result.current.displayNumRows).toBe(11); // MIN_ROWS + 1
  });

  it('handles null data correctly', () => {
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: null }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumRows).toBe(0);
    expect(result.current.targetVisualDataRows).toBe(10); // MIN_ROWS
  });

  it('handles empty variables correctly', () => {
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: [] }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumCols).toBe(0); // No variables and using empty data
    expect(result.current.targetVisualDataCols).toBe(5); // MIN_COLS
  });

  it('handles both empty data and variables', () => {
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: [] }));
    
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: [] }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumRows).toBe(0);
    expect(result.current.actualNumCols).toBe(0);
    expect(result.current.targetVisualDataRows).toBe(10); // MIN_ROWS
    expect(result.current.targetVisualDataCols).toBe(5); // MIN_COLS
  });

  it('uses maximum between variable indices and data columns', () => {
    // Mock variables with higher column index than data columns
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({
      variables: [
        { columnIndex: 0, name: 'Col1' },
        { columnIndex: 1, name: 'Col2' },
        { columnIndex: 5, name: 'Col6' }, // Higher than data columns (4)
      ],
    }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumCols).toBe(6); // Max variable index + 1 = 5 + 1
  });

  it('uses data columns when higher than variable indices', () => {
    // Mock data with more columns than highest variable index
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: [[1, 2, 3, 4, 5, 6, 7, 8]], // 8 columns
    }));
    mockUseVariableStore.mockImplementation((selector: any) => selector({
      variables: [
        { columnIndex: 0, name: 'Col1' },
        { columnIndex: 2, name: 'Col3' }, // Max index is 2
      ],
    }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumCols).toBe(8); // Data columns are higher
  });

  it('handles large datasets correctly', () => {
    const largeData = Array(1000).fill(null).map((_, i) => [i, `Name${i}`, 20 + i]);
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: largeData }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumRows).toBe(1000);
    expect(result.current.targetVisualDataRows).toBe(1000); // Uses actual since > MIN_ROWS
    expect(result.current.displayNumRows).toBe(1001); // actual + 1
  });

  it('handles wide datasets correctly', () => {
    const wideVariables = Array(50).fill(null).map((_, i) => ({
      columnIndex: i,
      name: `Col${i}`,
    }));
    
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: wideVariables }));

    const { result } = renderHook(() => useTableDimensions());

    expect(result.current.actualNumCols).toBe(50);
    expect(result.current.targetVisualDataCols).toBe(50); // Uses actual since > MIN_COLS
    expect(result.current.displayNumCols).toBe(51); // actual + 1
  });

  it('memoizes calculations correctly', () => {
    const { result, rerender } = renderHook(() => useTableDimensions());

    const firstResult = result.current;
    rerender();
    const secondResult = result.current;

    // Results should be referentially equal due to memoization
    expect(firstResult.actualNumRows).toBe(secondResult.actualNumRows);
    expect(firstResult.actualNumCols).toBe(secondResult.actualNumCols);
    expect(firstResult.targetVisualDataRows).toBe(secondResult.targetVisualDataRows);
    expect(firstResult.targetVisualDataCols).toBe(secondResult.targetVisualDataCols);
  });

  it('updates when data changes', () => {
    const { result, rerender } = renderHook(() => useTableDimensions());

    const originalRows = result.current.actualNumRows;

    // Change data
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: [...mockData, [4, 'David', 40, 'Developer']],
    }));

    rerender();

    expect(result.current.actualNumRows).toBe(4);
    expect(result.current.actualNumRows).not.toBe(originalRows);
  });

  it('updates when variables change', () => {
    const { result, rerender } = renderHook(() => useTableDimensions());

    const originalCols = result.current.actualNumCols;

    // Change variables
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({
      variables: [
        ...mockVariables,
        { columnIndex: 4, name: 'NewCol' },
      ],
    }));

    rerender();

    expect(result.current.actualNumCols).toBe(5);
    expect(result.current.actualNumCols).not.toBe(originalCols);
  });

  it('handles data with inconsistent row lengths', () => {
    const inconsistentData = [
      [1, 'Alice'], // 2 columns
      [2, 'Bob', 30], // 3 columns
      [3, 'Charlie', 35, 'Manager', 'Extra'], // 5 columns
    ];

    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: inconsistentData }));

    const { result } = renderHook(() => useTableDimensions());

    // Should use first row length for data column count
    expect(result.current.actualNumRows).toBe(3);
    expect(result.current.actualNumCols).toBe(Math.max(5, 2)); // Max of variable indices + 1 and first row length
  });
});
