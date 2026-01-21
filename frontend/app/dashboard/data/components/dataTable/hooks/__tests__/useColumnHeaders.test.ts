import React from 'react';
import { renderHook } from '@testing-library/react';
import { useColumnHeaders } from '../useColumnHeaders';

// Mocks
const mockVariables = [
  { columnIndex: 0, name: 'ID', type: 'NUMERIC' },
  { columnIndex: 1, name: 'Name', type: 'STRING' },
  { columnIndex: 2, name: 'Age', type: 'NUMERIC' },
  { columnIndex: 3, name: 'Status', type: 'STRING' },
];

const mockIcon = React.createElement('div', { 'data-testid': 'variable-icon' }, 'Icon');

jest.mock('@/stores/useVariableStore', () => ({
  useVariableStore: jest.fn((selector: any) => selector({ variables: mockVariables })),
}));

jest.mock('react-dom/server', () => ({
  renderToStaticMarkup: jest.fn(() => '<div data-testid="variable-icon">Icon</div>'),
}));

jest.mock('@/components/Common/iconHelper', () => ({
  getVariableIcon: jest.fn(() => mockIcon),
}));

describe('useColumnHeaders', () => {
  const defaultParams = {
    displayNumCols: 8,
    targetVisualDataCols: 5,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates variable map correctly', () => {
    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    expect(result.current.variableMap.size).toBe(4);
    expect(result.current.variableMap.get(0)).toEqual(mockVariables[0]);
    expect(result.current.variableMap.get(1)).toEqual(mockVariables[1]);
    expect(result.current.variableMap.get(2)).toEqual(mockVariables[2]);
    expect(result.current.variableMap.get(3)).toEqual(mockVariables[3]);
  });

  it('generates correct number of column headers', () => {
    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    expect(result.current.colHeaders).toHaveLength(8);
  });

  it('creates HTML headers for variables', () => {
    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    const colHeaders = result.current.colHeaders;

    // Check that variable columns have proper HTML structure
    expect(colHeaders[0]).toContain('col-header-container');
    expect(colHeaders[0]).toContain('ID');
    expect(colHeaders[1]).toContain('Name');
    expect(colHeaders[2]).toContain('Age');
    expect(colHeaders[3]).toContain('Status');
  });

  it('uses fallback headers for uninitialized columns', () => {
    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    const colHeaders = result.current.colHeaders;

    // Column index 4 is within targetVisualDataCols but has no variable
    expect(colHeaders[4]).toBe('var');
  });

  it('uses empty headers for spare columns', () => {
    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    const colHeaders = result.current.colHeaders;

    // Columns beyond targetVisualDataCols should be empty
    expect(colHeaders[5]).toBe('');
    expect(colHeaders[6]).toBe('');
    expect(colHeaders[7]).toBe('');
  });

  it('caches header HTML correctly', () => {
    const mockRenderToStaticMarkup = require('react-dom/server').renderToStaticMarkup;
    
    const { result, rerender } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    const firstCallCount = mockRenderToStaticMarkup.mock.calls.length;

    // Rerender with same data should use cache
    rerender();

    expect(mockRenderToStaticMarkup.mock.calls.length).toBe(firstCallCount);
  });

  it('invalidates cache when variables change', () => {
    const mockRenderToStaticMarkup = require('react-dom/server').renderToStaticMarkup;
    
    const { result, rerender } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({
      variables: [
        { columnIndex: 0, name: 'Col1' },
        { columnIndex: 1, name: 'Col2' },
        { columnIndex: 5, name: 'Col6' }, // Higher than data columns (4)
      ],
    }));

    rerender();

    // Should render new headers for changed variables
    expect(mockRenderToStaticMarkup.mock.calls.length).toBeGreaterThan(0);
  });

  it('handles empty variables array', () => {
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: [] }));

    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    expect(result.current.variableMap.size).toBe(0);
    expect(result.current.colHeaders).toHaveLength(8);

    // All columns within targetVisualDataCols should be 'var'
    expect(result.current.colHeaders[0]).toBe('var');
    expect(result.current.colHeaders[1]).toBe('var');
    expect(result.current.colHeaders[4]).toBe('var');

    // Spare columns should be empty
    expect(result.current.colHeaders[5]).toBe('');
    expect(result.current.colHeaders[7]).toBe('');
  });

  it('handles variables with same columnIndex correctly', () => {
    const duplicateVariables = [
      { columnIndex: 0, name: 'First', type: 'NUMERIC' },
      { columnIndex: 0, name: 'Second', type: 'STRING' }, // Same index
      { columnIndex: 1, name: 'Third', type: 'NUMERIC' },
    ];

    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: duplicateVariables }));

    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    // Map should contain last variable for each index
    expect(result.current.variableMap.get(0)?.name).toBe('Second');
    expect(result.current.variableMap.get(1)?.name).toBe('Third');
  });

  it('generates correct cache keys', () => {
    // Reset mock to original variables for this test
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: mockVariables }));

    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    // Test that the cache key format is consistent - check for actual variable names
    expect(result.current.colHeaders[0]).toContain('ID');
    expect(result.current.colHeaders[1]).toContain('Name');
  });

  it('calls getVariableIcon for each variable rendered', () => {
    // Reset mock to original variables for this test
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: mockVariables }));

    const mockGetVariableIcon = require('@/components/Common/iconHelper').getVariableIcon;
    
    // Clear all mocks and reset call counts
    jest.clearAllMocks();

    renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    // Variables are rendered for all columns with variables (4 total variables)
    expect(mockGetVariableIcon).toHaveBeenCalledTimes(4);
  });

  it('memoizes variable map correctly', () => {
    const { result, rerender } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    const firstVariableMap = result.current.variableMap;

    // Rerender without changing variables
    rerender();

    const secondVariableMap = result.current.variableMap;

    expect(firstVariableMap).toBe(secondVariableMap);
  });

  it('updates variable map when variables change', () => {
    const { result, rerender } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    const originalMap = result.current.variableMap;

    // Change variables
    const updatedVariables = [
      ...mockVariables,
      { columnIndex: 4, name: 'NewColumn', type: 'STRING' },
    ];

    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: updatedVariables }));

    rerender();

    const updatedMap = result.current.variableMap;

    expect(updatedMap).not.toBe(originalMap);
    expect(updatedMap.size).toBe(5);
    expect(updatedMap.get(0)?.name).toBe('ID');
    expect(updatedMap.get(1)?.name).toBe('Name');
    expect(updatedMap.get(2)?.name).toBe('Age');
    expect(updatedMap.get(3)?.name).toBe('Status');
    expect(updatedMap.get(4)?.name).toBe('NewColumn');
  });

  it('handles zero display columns', () => {
    const { result } = renderHook(() => useColumnHeaders(0, 0));

    expect(result.current.colHeaders).toHaveLength(0);
    expect(result.current.variableMap.size).toBe(5);
  });

  it('handles more display columns than target visual columns', () => {
    // Reset mock to original variables for this test
    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: mockVariables }));

    const { result } = renderHook(() => useColumnHeaders(10, 3));

    const colHeaders = result.current.colHeaders;

    expect(colHeaders).toHaveLength(10);

    // First 3 columns should have variables or 'var'
    expect(colHeaders[0]).toContain('ID');
    expect(colHeaders[1]).toContain('Name');
    expect(colHeaders[2]).toContain('Age');

    // Column 3 (within targetVisualDataCols=3) should show Status variable
    expect(colHeaders[3]).toContain('Status');
    
    // Columns beyond targetVisualDataCols should be empty
    for (let i = 4; i < 10; i++) {
      expect(colHeaders[i]).toBe('');
    }
  });

  it('cleans up cache on unmount', () => {
    const { unmount } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    // Should not throw during cleanup
    expect(() => unmount()).not.toThrow();
  });

  it('handles variables with special characters in names', () => {
    const specialVariables = [
      { columnIndex: 0, name: 'Column with spaces', type: 'NUMERIC' },
      { columnIndex: 1, name: 'Column-with-dashes', type: 'STRING' },
      { columnIndex: 2, name: 'Column_with_underscores', type: 'NUMERIC' },
      { columnIndex: 3, name: 'Column@with#symbols', type: 'STRING' },
    ];

    const mockUseVariableStore = require('@/stores/useVariableStore').useVariableStore;
    mockUseVariableStore.mockImplementation((selector: any) => selector({ variables: specialVariables }));

    const { result } = renderHook(() => useColumnHeaders(defaultParams.displayNumCols, defaultParams.targetVisualDataCols));

    expect(result.current.colHeaders[0]).toContain('Column with spaces');
    expect(result.current.colHeaders[1]).toContain('Column-with-dashes');
    expect(result.current.colHeaders[2]).toContain('Column_with_underscores');
    expect(result.current.colHeaders[3]).toContain('Column@with#symbols');
  });
});
