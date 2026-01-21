import { renderHook } from '@testing-library/react';
import { useDataTableLogic } from '../useDataTableLogic';
import React from 'react';

// Mocks
const mockMeasureRender = jest.fn((fn) => fn());
const mockMeasureUpdate = jest.fn((fn) => fn());
const mockHandleBeforeChange = jest.fn();
const mockHandleAfterChange = jest.fn();
const mockHandleAfterColumnResize = jest.fn();
const mockHandleAfterValidate = jest.fn();

const mockTableLayout = {
  actualNumRows: 100,
  actualNumCols: 5,
  displayNumRows: 110,
  displayNumCols: 10,
  colHeaders: ['ID', 'Name', 'Age', 'Email', 'Status'],
  columns: [
    { type: 'numeric' },
    { type: 'text' },
    { type: 'numeric' },
    { type: 'text' },
    { type: 'text' },
  ],
  displayData: [
    [1, 'Alice', 25, 'alice@email.com', 'Active'],
    [2, 'Bob', 30, 'bob@email.com', 'Inactive'],
  ],
};

const mockContextMenu = {
  contextMenuConfig: {
    items: {
      'row_above': { name: 'Insert row above' },
      'row_below': { name: 'Insert row below' },
      'col_left': { name: 'Insert column left' },
      'col_right': { name: 'Insert column right' },
    },
  },
  isRangeSelected: false,
};

jest.mock('@/stores/useTableRefStore', () => ({
  useTableRefStore: () => ({
    viewMode: 'numeric',
  }),
}));

jest.mock('../useTableLayout');
jest.mock('../useTableUpdates');
jest.mock('../useContextMenuLogic');

describe('useDataTableLogic', () => {
  const mockHotTableRef = React.createRef() as React.RefObject<any>;
  
  // Get mocked functions after jest.mock calls
  const mockUseTableLayout = require('../useTableLayout').useTableLayout as jest.MockedFunction<any>;
  const mockUseTableUpdates = require('../useTableUpdates').useTableUpdates as jest.MockedFunction<any>;
  const mockUseContextMenuLogic = require('../useContextMenuLogic').useContextMenuLogic as jest.MockedFunction<any>;

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Set up mock implementations
    mockUseTableLayout.mockReturnValue(mockTableLayout);
    mockUseTableUpdates.mockReturnValue({
      handleBeforeChange: mockHandleBeforeChange,
      handleAfterChange: mockHandleAfterChange,
      handleAfterColumnResize: mockHandleAfterColumnResize,
      handleAfterValidate: mockHandleAfterValidate,
    });
    mockUseContextMenuLogic.mockReturnValue(mockContextMenu);
  });

  it('returns all necessary properties from table layout', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    expect(result.current.actualNumRows).toBe(100);
    expect(result.current.actualNumCols).toBe(5);
    expect(result.current.displayNumRows).toBe(110);
    expect(result.current.displayNumCols).toBe(10);
    expect(result.current.colHeaders).toEqual(['ID', 'Name', 'Age', 'Email', 'Status']);
    expect(result.current.columns).toHaveLength(5);
    expect(result.current.displayData).toHaveLength(2);
  });

  it('returns context menu configuration', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    expect(result.current.contextMenuConfig).toEqual(mockContextMenu.contextMenuConfig);
    expect(result.current.isRangeSelected).toBe(false);
  });

  it('returns wrapped event handlers', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    expect(typeof result.current.handleBeforeChange).toBe('function');
    expect(typeof result.current.handleAfterChange).toBe('function');
    expect(typeof result.current.handleAfterColumnResize).toBe('function');
    expect(typeof result.current.handleAfterValidate).toBe('function');
  });

  it('handles beforeChange with null values correctly', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    const changes = [
      [0, 0, 'oldValue', 'newValue'],
      null,
      [1, 1, 'oldValue2', 'newValue2'],
    ];

    result.current.handleBeforeChange(changes as any, 'edit');

    expect(mockHandleBeforeChange).toHaveBeenCalledWith(
      [
        [0, 0, 'oldValue', 'newValue'],
        [1, 1, 'oldValue2', 'newValue2'],
      ],
      'edit'
    );
  });

  it('handles beforeChange with empty changes array', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    result.current.handleBeforeChange([], 'edit');

    expect(mockHandleBeforeChange).toHaveBeenCalledWith([], 'edit');
  });

  it('handles beforeChange with null changes', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    result.current.handleBeforeChange(null as any, 'edit');

    expect(mockHandleBeforeChange).toHaveBeenCalledWith([], 'edit');
  });

  it('handles afterChange correctly', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    const changes = [[0, 0, 'oldValue', 'newValue']];
    result.current.handleAfterChange(changes as any, 'edit');

    expect(mockHandleAfterChange).toHaveBeenCalledWith(changes, 'edit');
  });

  it('handles afterChange with null changes', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    result.current.handleAfterChange(null, 'edit');

    expect(mockHandleAfterChange).toHaveBeenCalledWith(null, 'edit');
  });

  it('passes through afterColumnResize handler', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    expect(result.current.handleAfterColumnResize).toBe(mockHandleAfterColumnResize);
  });

  it('passes through afterValidate handler', () => {
    const { result } = renderHook(() => useDataTableLogic(mockHotTableRef));

    expect(result.current.handleAfterValidate).toBe(mockHandleAfterValidate);
  });

  it('memoizes layout data correctly', () => {
    const { result, rerender } = renderHook(() => useDataTableLogic(mockHotTableRef));

    const firstResult = result.current;

    // Rerender without changing dependencies
    rerender();

    const secondResult = result.current;

    // Layout properties should be the same reference due to memoization
    expect(firstResult.actualNumRows).toBe(secondResult.actualNumRows);
    expect(firstResult.colHeaders).toBe(secondResult.colHeaders);
    expect(firstResult.displayData).toBe(secondResult.displayData);
  });

  it('updates when table layout changes', () => {
    const { result, rerender } = renderHook(() => useDataTableLogic(mockHotTableRef));

    const originalRows = result.current.actualNumRows;

    // Mock updated table layout
    const updatedMockTableLayout = {
      ...mockTableLayout,
      actualNumRows: 200,
    };

    const mockUseTableLayout = require('../useTableLayout').useTableLayout;
    mockUseTableLayout.mockReturnValue(updatedMockTableLayout);

    rerender();

    expect(result.current.actualNumRows).toBe(200);
    expect(result.current.actualNumRows).not.toBe(originalRows);
  });

  it('updates when context menu changes', () => {
    const { result, rerender } = renderHook(() => useDataTableLogic(mockHotTableRef));

    const originalIsRangeSelected = result.current.isRangeSelected;

    // Mock updated context menu
    const updatedMockContextMenu = {
      ...mockContextMenu,
      isRangeSelected: true,
    };

    const mockUseContextMenuLogic = require('../useContextMenuLogic').useContextMenuLogic;
    mockUseContextMenuLogic.mockReturnValue(updatedMockContextMenu);

    rerender();

    expect(result.current.isRangeSelected).toBe(true);
    expect(result.current.isRangeSelected).not.toBe(originalIsRangeSelected);
  });

  it('maintains stable references for event handlers when dependencies do not change', () => {
    const { result, rerender } = renderHook(() => useDataTableLogic(mockHotTableRef));

    const firstHandlers = {
      handleBeforeChange: result.current.handleBeforeChange,
      handleAfterChange: result.current.handleAfterChange,
      handleAfterColumnResize: result.current.handleAfterColumnResize,
      handleAfterValidate: result.current.handleAfterValidate,
    };

    rerender();

    const secondHandlers = {
      handleBeforeChange: result.current.handleBeforeChange,
      handleAfterChange: result.current.handleAfterChange,
      handleAfterColumnResize: result.current.handleAfterColumnResize,
      handleAfterValidate: result.current.handleAfterValidate,
    };

    expect(firstHandlers.handleBeforeChange).toBe(secondHandlers.handleBeforeChange);
    expect(firstHandlers.handleAfterChange).toBe(secondHandlers.handleAfterChange);
  });
});
