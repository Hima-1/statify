import { renderHook } from '@testing-library/react';
import { useDisplayData } from '../useDisplayData';

// Mocks
const mockData = [
  [1, 'Alice', 25, 'Engineer'],
  [2, 'Bob', 30, 'Designer'],
  [3, 'Charlie', 35, 'Manager'],
];

jest.mock('@/stores/useDataStore', () => ({
  useDataStore: jest.fn((selector) => selector({ data: mockData })),
}));

describe('useDisplayData', () => {
  const defaultParams = {
    actualNumRows: 3,
    actualNumCols: 4,
    targetVisualDataRows: 10,
    targetVisualDataCols: 5,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates display matrix with correct dimensions', () => {
    const { result } = renderHook(() => 
      useDisplayData(
        defaultParams.actualNumRows,
        defaultParams.actualNumCols,
        defaultParams.targetVisualDataRows,
        defaultParams.targetVisualDataCols
      )
    );

    expect(result.current.displayData).toHaveLength(10);
    expect(result.current.displayData[0]).toHaveLength(5);
  });

  it('copies existing data correctly', () => {
    const { result } = renderHook(() => 
      useDisplayData(
        defaultParams.actualNumRows,
        defaultParams.actualNumCols,
        defaultParams.targetVisualDataRows,
        defaultParams.targetVisualDataCols
      )
    );

    const displayData = result.current.displayData;

    // Check that actual data is copied
    expect(displayData[0][0]).toBe(1);
    expect(displayData[0][1]).toBe('Alice');
    expect(displayData[0][2]).toBe(25);
    expect(displayData[0][3]).toBe('Engineer');

    expect(displayData[1][0]).toBe(2);
    expect(displayData[1][1]).toBe('Bob');
    expect(displayData[1][2]).toBe(30);
    expect(displayData[1][3]).toBe('Designer');

    expect(displayData[2][0]).toBe(3);
    expect(displayData[2][1]).toBe('Charlie');
    expect(displayData[2][2]).toBe(35);
    expect(displayData[2][3]).toBe('Manager');
  });

  it('fills remaining cells with null', () => {
    const { result } = renderHook(() => 
      useDisplayData(
        defaultParams.actualNumRows,
        defaultParams.actualNumCols,
        defaultParams.targetVisualDataRows,
        defaultParams.targetVisualDataCols
      )
    );

    const displayData = result.current.displayData;

    // Check empty rows are filled with null
    for (let i = 3; i < 10; i++) {
      for (let j = 0; j < 5; j++) {
        expect(displayData[i][j]).toBeNull();
      }
    }

    // Check extra columns in existing rows are null
    for (let i = 0; i < 3; i++) {
      expect(displayData[i][4]).toBeNull();
    }
  });

  it('handles empty data gracefully', () => {
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: [] }));

    const { result } = renderHook(() => 
      useDisplayData(0, 0, 10, 5)
    );

    const displayData = result.current.displayData;

    expect(displayData).toHaveLength(10);
    expect(displayData[0]).toHaveLength(5);

    // All cells should be null
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 5; j++) {
        expect(displayData[i][j]).toBeNull();
      }
    }
  });

  it('handles null data gracefully', () => {
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: null }));

    const { result } = renderHook(() => 
      useDisplayData(0, 0, 10, 5)
    );

    const displayData = result.current.displayData;

    expect(displayData).toHaveLength(10);
    expect(displayData[0]).toHaveLength(5);

    // All cells should be null
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 5; j++) {
        expect(displayData[i][j]).toBeNull();
      }
    }
  });

  it('handles data rows with missing values', () => {
    const sparseData = [
      [1, 'Alice'],
      [2, null, 30],
      [3, 'Charlie', undefined, 'Manager'],
    ];

    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({ data: sparseData }));

    const { result } = renderHook(() => 
      useDisplayData(3, 4, 10, 5)
    );

    const displayData = result.current.displayData;

    // Check that null/undefined values are converted to null
    expect(displayData[0][0]).toBe(1);
    expect(displayData[0][1]).toBe('Alice');
    expect(displayData[0][2]).toBeNull();

    expect(displayData[1][0]).toBe(2);
    expect(displayData[1][1]).toBeNull();
    expect(displayData[1][2]).toBe(30);

    expect(displayData[2][0]).toBe(3);
    expect(displayData[2][1]).toBe('Charlie');
    expect(displayData[2][2]).toBeNull();
    expect(displayData[2][3]).toBe('Manager');
  });

  it('uses cache when data hash unchanged', () => {
    const { result, rerender } = renderHook(() => 
      useDisplayData(
        defaultParams.actualNumRows,
        defaultParams.actualNumCols,
        defaultParams.targetVisualDataRows,
        defaultParams.targetVisualDataCols
      )
    );

    const firstResult = result.current.displayData;

    // Rerender with same parameters should return cached result
    rerender();

    const secondResult = result.current.displayData;

    expect(firstResult).toBe(secondResult);
  });

  it('invalidates cache when dimensions change', () => {
    const { result, rerender } = renderHook(
      ({ actualNumRows, actualNumCols, targetVisualDataRows, targetVisualDataCols }) => 
        useDisplayData(actualNumRows, actualNumCols, targetVisualDataRows, targetVisualDataCols),
      { initialProps: defaultParams }
    );

    const firstResult = result.current.displayData;

    // Change dimensions
    rerender({
      ...defaultParams,
      targetVisualDataRows: 15,
    });

    const secondResult = result.current.displayData;

    expect(firstResult).not.toBe(secondResult);
    expect(secondResult).toHaveLength(15);
  });

  it('invalidates cache when data changes', () => {
    const { result, rerender } = renderHook(() => 
      useDisplayData(
        defaultParams.actualNumRows,
        defaultParams.actualNumCols,
        defaultParams.targetVisualDataRows,
        defaultParams.targetVisualDataCols
      )
    );

    const firstResult = result.current.displayData;

    // Change data
    const newData = [...mockData, [4, 'David', 40, 'Developer']];
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: [...mockData, [4, 'David', 40, 'Developer']],
    }));

    rerender();

    const secondResult = result.current.displayData;

    expect(firstResult).not.toBe(secondResult);
  });

  it('handles data larger than target dimensions', () => {
    const largeData = Array(20).fill(null).map((_, i) => 
      Array(10).fill(null).map((_, j) => `${i}-${j}`)
    );

    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: largeData,
    }));

    const { result } = renderHook(() => 
      useDisplayData(20, 10, 5, 3) // Smaller target than actual
    );

    const displayData = result.current.displayData;

    // Should only copy up to target dimensions
    expect(displayData).toHaveLength(5);
    expect(displayData[0]).toHaveLength(3);

    // Check that only first 5 rows and 3 columns are copied
    expect(displayData[0][0]).toBe('0-0');
    expect(displayData[0][1]).toBe('0-1');
    expect(displayData[0][2]).toBe('0-2');
    expect(displayData[4][0]).toBe('4-0');
    expect(displayData[4][2]).toBe('4-2');
  });

  it('handles irregular data row lengths', () => {
    const irregularData = [
      [1],
      [2, 'Bob'],
      [3, 'Charlie', 35, 'Manager', 'Extra'],
    ];

    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector) => selector({ data: irregularData }));

    const { result } = renderHook(() => 
      useDisplayData(3, 5, 10, 5)
    );

    const displayData = result.current.displayData;

    // Check that each row is copied correctly up to its length
    expect(displayData[0][0]).toBe(1);
    expect(displayData[0][1]).toBeNull();

    expect(displayData[1][0]).toBe(2);
    expect(displayData[1][1]).toBe('Bob');
    expect(displayData[1][2]).toBeNull();

    expect(displayData[2][0]).toBe(3);
    expect(displayData[2][1]).toBe('Charlie');
    expect(displayData[2][2]).toBe(35);
    expect(displayData[2][3]).toBe('Manager');
    expect(displayData[2][4]).toBe('Extra');
  });

  it('cleans up cache on unmount', () => {
    const { unmount } = renderHook(() => 
      useDisplayData(
        defaultParams.actualNumRows,
        defaultParams.actualNumCols,
        defaultParams.targetVisualDataRows,
        defaultParams.targetVisualDataCols
      )
    );

    // Cleanup should not throw errors
    expect(() => unmount()).not.toThrow();
  });

  it('handles zero dimensions gracefully', () => {
    const { result } = renderHook(() => 
      useDisplayData(0, 0, 0, 0)
    );

    expect(result.current.displayData).toHaveLength(0);
  });

  it('handles minimum dimensions', () => {
    const { result } = renderHook(() => 
      useDisplayData(1, 1, 1, 1)
    );

    const displayData = result.current.displayData;

    expect(displayData).toHaveLength(1);
    expect(displayData[0]).toHaveLength(1);
    expect(displayData[0][0]).toBe(1);
  });
});
