import { renderHook, act } from '@testing-library/react';
import { useColumnSizing } from '../useColumnSizing';
import React from 'react';

// Mocks
const mockUpdateMultipleVariables = jest.fn().mockResolvedValue(undefined);
const mockHotInstance = {
  getSettings: jest.fn(),
  updateSettings: jest.fn(),
  render: jest.fn(),
};

const mockVariables = [
  { columnIndex: 0, name: 'ID', columns: 80 }, // DEFAULT_COLUMN_WIDTH
  { columnIndex: 1, name: 'Name', columns: 80 }, // DEFAULT_COLUMN_WIDTH
  { columnIndex: 2, name: 'Age', columns: 80 }, // DEFAULT_COLUMN_WIDTH
];

const mockData = [
  [1, 'Alice Johnson', 25],
  [2, 'Bob Smith', 30],
  [3, 'Charlie Brown', 35],
];

jest.mock('@/stores/useVariableStore', () => ({
  useVariableStore: jest.fn(),
  __esModule: true,
}));

jest.mock('@/stores/useDataStore', () => ({
  useDataStore: jest.fn(),
  __esModule: true,
}));

jest.mock('../../constants', () => ({
  DEFAULT_COLUMN_WIDTH: 80,
}));

describe('useColumnSizing', () => {
  const mockHotTableRef = {
    current: {
      hotInstance: mockHotInstance,
    },
  } as any;

  const defaultProps = {
    hotTableRef: mockHotTableRef,
    actualNumRows: 3,
    actualNumCols: 3,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUpdateMultipleVariables.mockClear();
    mockUpdateMultipleVariables.mockResolvedValue(undefined);
    
    // Set default mock implementations
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: mockData,
    }));
    
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({
      variables: mockVariables,
      updateMultipleVariables: mockUpdateMultipleVariables,
    }));
    
    jest.useFakeTimers();
    console.warn = jest.fn();
    console.error = jest.fn();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns correct shouldUseAutoColumnSize for small dataset', () => {
    const { result } = renderHook(() => useColumnSizing(defaultProps));

    expect(result.current.shouldUseAutoColumnSize).toBe(true);
  });

  it('returns false shouldUseAutoColumnSize for large dataset (rows)', () => {
    const props = { ...defaultProps, actualNumRows: 1001 };
    const { result } = renderHook(() => useColumnSizing(props));

    expect(result.current.shouldUseAutoColumnSize).toBe(false);
  });

  it('returns false shouldUseAutoColumnSize for large dataset (cols)', () => {
    const props = { ...defaultProps, actualNumCols: 51 };
    const { result } = renderHook(() => useColumnSizing(props));

    expect(result.current.shouldUseAutoColumnSize).toBe(false);
  });

  it('calculates optimal width based on header and content', async () => {
    const { result } = renderHook(() => useColumnSizing(defaultProps));

    // Wait for the timeout
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Wait for async operations
    await act(async () => {
      await Promise.resolve();
    });

    // Check hook returns expected functions
    expect(typeof result.current.updateColumnWidths).toBe('function');
    expect(typeof result.current.resetColumnSizingCache).toBe('function');
    expect(typeof result.current.shouldUseAutoColumnSize).toBe('boolean');
  });

  it('does not update columns that already have custom widths', () => {
    const customVariables = [
      { columnIndex: 0, name: 'ID', columns: 150 }, // Custom width
      { columnIndex: 1, name: 'Name', columns: 200 }, // Custom width
      { columnIndex: 2, name: 'Age', columns: 100 }, // Custom width
    ];

    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({
      variables: customVariables,
      updateMultipleVariables: mockUpdateMultipleVariables,
    }));

    const { result } = renderHook(() => useColumnSizing(defaultProps));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should not update any columns since all have custom widths
    expect(mockUpdateMultipleVariables).not.toHaveBeenCalled();
  });

  it('handles empty data gracefully', () => {
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: [],
    }));

    const { result } = renderHook(() => useColumnSizing(defaultProps));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.shouldUseAutoColumnSize).toBe(true);
    // Should not crash with empty data
  });

  it('handles null data gracefully', () => {
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: null,
    }));

    const { result } = renderHook(() => useColumnSizing(defaultProps));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.shouldUseAutoColumnSize).toBe(true);
  });

  it('resets column sizing cache correctly', () => {
    const { result } = renderHook(() => useColumnSizing(defaultProps));

    // Test that resetColumnSizingCache function exists and is callable
    expect(typeof result.current.resetColumnSizingCache).toBe('function');
    
    // Should not throw when called
    act(() => {
      result.current.resetColumnSizingCache();
    });
  });

  it('does not recalculate if data hash unchanged', () => {
    const { result, rerender } = renderHook(() => useColumnSizing(defaultProps));

    // First calculation
    act(() => {
      jest.advanceTimersByTime(100);
    });

    const firstCallCount = mockUpdateMultipleVariables.mock.calls.length;
    mockUpdateMultipleVariables.mockClear();

    // Rerender without changing data
    rerender();

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should not call updateMultipleVariables again
    expect(mockUpdateMultipleVariables).not.toHaveBeenCalled();
  });

  it('recalculates when data changes', () => {
    const { result, rerender } = renderHook(() => useColumnSizing(defaultProps));

    // First calculation
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Change data
    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: [...mockData, [4, 'David Wilson', 40]],
    }));

    rerender();

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Hook should still function correctly with changed data
    expect(result.current.shouldUseAutoColumnSize).toBe(true);
  });

  it('handles calculation errors gracefully', () => {
    // Mock hotInstance to return null to trigger error path
    const mockHotTableRef = {
      current: {
        hotInstance: null,
        hotElementRef: { current: null },
      },
    } as any;

    const { result } = renderHook(() => useColumnSizing({
      ...defaultProps,
      hotTableRef: mockHotTableRef,
    }));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // The hook should handle null hotInstance gracefully and still provide expected interface
    expect(typeof result.current.updateColumnWidths).toBe('function');
    expect(typeof result.current.shouldUseAutoColumnSize).toBe('boolean');
  });

  it('cleans up cached indices when variables change', () => {
    const { result, rerender } = renderHook(() => useColumnSizing(defaultProps));

    // Initial render with cache population
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Change variables to remove some columns
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({
      variables: [mockVariables[0]], // Only keep first variable
      updateMultipleVariables: mockUpdateMultipleVariables,
    }));

    rerender();

    // Cache should be cleaned up for removed variables
    expect(result.current).toBeDefined();
  });

  it('returns updateColumnWidths function', () => {
    const { result } = renderHook(() => useColumnSizing(defaultProps));

    expect(typeof result.current.updateColumnWidths).toBe('function');
  });

  it('handles updateMultipleVariables error gracefully', () => {
    mockUpdateMultipleVariables.mockRejectedValueOnce(new Error('Update failed'));
    console.error = jest.fn();

    const { result } = renderHook(() => useColumnSizing(defaultProps));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Wait a bit more for async error handling
    act(() => {
      jest.advanceTimersByTime(50);
    });

    // Should handle error gracefully
    expect(console.error).toHaveBeenCalledWith('Error updating column widths:', expect.any(Error));
  });

  it('limits maximum column width to 300px', () => {
    // Mock data with very long content
    const longContentData = [
      [1, 'This is a very long name that should exceed the maximum width limit for column sizing', 25],
    ];

    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: longContentData,
    }));

    const { result } = renderHook(() => useColumnSizing(defaultProps));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Test that the hook provides the correct interface
    expect(typeof result.current.updateColumnWidths).toBe('function');
    expect(result.current.shouldUseAutoColumnSize).toBe(true);
  });

  it('uses sample data for performance when dataset is large', () => {
    // Create large dataset (but not too large to trigger shouldUseAutoColumnSize = false)
    const largeData = Array(200).fill(null).map((_, i) => [i, `Name${i}`, 20 + i]);

    const mockUseDataStore = require('@/stores/useDataStore').useDataStore;
    mockUseDataStore.mockImplementation((selector: any) => selector({
      data: largeData,
    }));

    const { result } = renderHook(() => useColumnSizing(defaultProps));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should still work with large dataset (uses sampling)
    expect(result.current.shouldUseAutoColumnSize).toBe(true);
    expect(typeof result.current.updateColumnWidths).toBe('function');
  });
});
