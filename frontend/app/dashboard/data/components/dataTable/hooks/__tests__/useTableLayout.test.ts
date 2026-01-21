import { renderHook } from '@testing-library/react';
import { useTableLayout } from '../useTableLayout';

// Mocks
const mockDimensions = {
  actualNumRows: 50,
  actualNumCols: 4,
  targetVisualDataRows: 45,
  targetVisualDataCols: 4,
  displayNumRows: 55,
  displayNumCols: 8,
};

const mockColHeaders = ['ID', 'Name', 'Age', 'Status'];
const mockVariableMap = new Map([
  [0, { columnIndex: 0, name: 'ID', type: 'NUMERIC' }],
  [1, { columnIndex: 1, name: 'Name', type: 'STRING' }],
  [2, { columnIndex: 2, name: 'Age', type: 'NUMERIC' }],
  [3, { columnIndex: 3, name: 'Status', type: 'STRING' }],
]);

const mockColumns = [
  { type: 'numeric', width: 80 },
  { type: 'text', width: 120 },
  { type: 'numeric', width: 80 },
  { type: 'text', width: 100 },
];

const mockDisplayData = [
  [1, 'Alice', 25, 'Active'],
  [2, 'Bob', 30, 'Inactive'],
  [3, 'Charlie', 35, 'Active'],
];

jest.mock('../useTableDimensions', () => ({
  useTableDimensions: jest.fn(() => mockDimensions),
}));

jest.mock('../useColumnHeaders', () => ({
  useColumnHeaders: jest.fn(() => ({
    colHeaders: mockColHeaders,
    variableMap: mockVariableMap,
  })),
}));

jest.mock('../useColumnConfigs', () => ({
  useColumnConfigs: jest.fn(() => ({
    columns: mockColumns,
  })),
}));

jest.mock('../useDisplayData', () => ({
  useDisplayData: jest.fn(() => ({
    displayData: mockDisplayData,
  })),
}));

describe('useTableLayout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns correct dimensions from useTableDimensions', () => {
    const { result } = renderHook(() => useTableLayout());

    expect(result.current.actualNumRows).toBe(50);
    expect(result.current.actualNumCols).toBe(4);
    expect(result.current.displayNumRows).toBe(55);
    expect(result.current.displayNumCols).toBe(8);
  });

  it('returns column headers from useColumnHeaders', () => {
    const { result } = renderHook(() => useTableLayout());

    expect(result.current.colHeaders).toEqual(['ID', 'Name', 'Age', 'Status']);
  });

  it('returns column configurations from useColumnConfigs', () => {
    const { result } = renderHook(() => useTableLayout());

    expect(result.current.columns).toEqual(mockColumns);
    expect(result.current.columns).toHaveLength(4);
  });

  it('returns display data from useDisplayData', () => {
    const { result } = renderHook(() => useTableLayout());

    expect(result.current.displayData).toEqual(mockDisplayData);
    expect(result.current.displayData).toHaveLength(3);
  });

  it('passes correct parameters to child hooks', () => {
    const mockUseColumnHeaders = require('../useColumnHeaders').useColumnHeaders;
    const mockUseColumnConfigs = require('../useColumnConfigs').useColumnConfigs;
    const mockUseDisplayData = require('../useDisplayData').useDisplayData;

    renderHook(() => useTableLayout());

    // Verify useColumnHeaders called with correct params
    expect(mockUseColumnHeaders).toHaveBeenCalledWith(
      mockDimensions.displayNumCols,
      mockDimensions.targetVisualDataCols
    );

    // Verify useColumnConfigs called with correct params
    expect(mockUseColumnConfigs).toHaveBeenCalledWith(
      mockVariableMap,
      mockDimensions.displayNumCols
    );

    // Verify useDisplayData called with correct params
    expect(mockUseDisplayData).toHaveBeenCalledWith(
      mockDimensions.actualNumRows,
      mockDimensions.actualNumCols,
      mockDimensions.targetVisualDataRows,
      mockDimensions.targetVisualDataCols
    );
  });

  it('maintains stable references when dependencies do not change', () => {
    const { result, rerender } = renderHook(() => useTableLayout());

    const firstResult = result.current;
    rerender();
    const secondResult = result.current;

    // Should return same references due to memoization in child hooks
    expect(firstResult.colHeaders).toBe(secondResult.colHeaders);
    expect(firstResult.columns).toBe(secondResult.columns);
    expect(firstResult.displayData).toBe(secondResult.displayData);
  });

  it('updates when child hook dependencies change', () => {
    const { result, rerender } = renderHook(() => useTableLayout());

    const originalColHeaders = result.current.colHeaders;

    // Mock changed column headers
    const updatedColHeaders = ['Updated ID', 'Updated Name', 'Updated Age', 'Updated Status'];
    const mockUseColumnHeaders = require('../useColumnHeaders').useColumnHeaders;
    mockUseColumnHeaders.mockImplementation(() => ({
      colHeaders: updatedColHeaders,
      variableMap: mockVariableMap,
    }));

    rerender();

    expect(result.current.colHeaders).toEqual(updatedColHeaders);
    expect(result.current.colHeaders).not.toBe(originalColHeaders);
  });

  it('returns all required properties with correct types', () => {
    const { result } = renderHook(() => useTableLayout());

    // Check dimensions
    expect(typeof result.current.actualNumRows).toBe('number');
    expect(typeof result.current.actualNumCols).toBe('number');
    expect(typeof result.current.displayNumRows).toBe('number');
    expect(typeof result.current.displayNumCols).toBe('number');

    // Check structure
    expect(Array.isArray(result.current.colHeaders)).toBe(true);
    expect(Array.isArray(result.current.columns)).toBe(true);
    expect(Array.isArray(result.current.displayData)).toBe(true);
  });

  it('handles empty data scenarios', () => {
    // Mock empty dimensions
    const mockUseTableDimensions = require('../useTableDimensions').useTableDimensions;
    mockUseTableDimensions.mockImplementation(() => ({
      actualNumRows: 0,
      actualNumCols: 0,
      targetVisualDataRows: 0,
      targetVisualDataCols: 0,
      displayNumRows: 10,
      displayNumCols: 5,
    }));

    // Mock empty headers and data
    const mockUseColumnHeaders = require('../useColumnHeaders').useColumnHeaders;
    mockUseColumnHeaders.mockImplementation(() => ({
      colHeaders: [],
      variableMap: new Map(),
    }));

    const mockUseDisplayData = require('../useDisplayData').useDisplayData;
    mockUseDisplayData.mockImplementation(() => ({
      displayData: [],
    }));

    const { result } = renderHook(() => useTableLayout());

    expect(result.current.actualNumRows).toBe(0);
    expect(result.current.actualNumCols).toBe(0);
    expect(result.current.colHeaders).toEqual([]);
    expect(result.current.displayData).toEqual([]);
  });

  it('integrates all child hooks correctly', () => {
    const { result } = renderHook(() => useTableLayout());

    // Verify all expected properties are present
    const expectedProperties = [
      'actualNumRows',
      'actualNumCols',
      'displayNumRows',
      'displayNumCols',
      'colHeaders',
      'columns',
      'displayData',
    ];

    expectedProperties.forEach(prop => {
      expect(result.current).toHaveProperty(prop);
    });
  });
});
