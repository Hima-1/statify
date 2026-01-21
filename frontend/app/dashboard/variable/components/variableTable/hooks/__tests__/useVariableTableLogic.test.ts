import { renderHook, act, waitFor } from '@testing-library/react';
import { useVariableTableLogic } from '../useVariableTableLogic';
import type { Variable, VariableType } from '@/types/Variable';
import React from 'react';

// Mock data
const mockVariables: Variable[] = [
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
    columnIndex: 1,
    label: 'Variable 2',
    measure: 'nominal',
    values: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
    ],
    missing: { discrete: ['99'], range: null },
  },
];

// Mock functions
const mockAddVariable = jest.fn();
const mockUpdateMultipleFields = jest.fn();
const mockDeleteVariables = jest.fn();

// Mock useVariableStore
jest.mock('@/stores/useVariableStore', () => ({
  useVariableStore: () => ({
    variables: mockVariables,
    addVariable: mockAddVariable,
    updateMultipleFields: mockUpdateMultipleFields,
    deleteVariables: mockDeleteVariables,
  }),
}));

// Mock HotTableRef
const createMockHotTableRef = () => {
  const mockHotInstance = {
    propToCol: jest.fn(),
    getSelectedRangeLast: jest.fn(),
  };

  return {
    current: {
      hotInstance: mockHotInstance,
    },
  } as any;
};

describe('useVariableTableLogic', () => {
  let mockHotTableRef: ReturnType<typeof createMockHotTableRef>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockHotTableRef = createMockHotTableRef();
    
    // Setup default mock returns
    mockAddVariable.mockResolvedValue(undefined);
    mockUpdateMultipleFields.mockResolvedValue(undefined);
    mockDeleteVariables.mockResolvedValue(undefined);
  });

  describe('initialization', () => {
    it('returns initial state correctly', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      expect(result.current.variables).toEqual(mockVariables);
      expect(result.current.showTypeDialog).toBe(false);
      expect(result.current.showValuesDialog).toBe(false);
      expect(result.current.showMissingDialog).toBe(false);
      expect(result.current.selectedVariable).toBe(null);
      expect(result.current.selectedVariableType).toBe('NUMERIC');
    });

    it('returns all required handler functions', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      expect(typeof result.current.handleBeforeChange).toBe('function');
      expect(typeof result.current.handleAfterSelectionEnd).toBe('function');
      expect(typeof result.current.handleContextMenu).toBe('function');
      expect(typeof result.current.handleTypeChange).toBe('function');
      expect(typeof result.current.handleValuesChange).toBe('function');
      expect(typeof result.current.handleMissingChange).toBe('function');
    });
  });

  describe('dialog state management', () => {
    it('opens type dialog correctly', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      act(() => {
        result.current.setShowTypeDialog(true);
      });

      expect(result.current.showTypeDialog).toBe(true);
    });

    it('opens values dialog correctly', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      act(() => {
        result.current.setShowValuesDialog(true);
      });

      expect(result.current.showValuesDialog).toBe(true);
    });

    it('opens missing values dialog correctly', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      act(() => {
        result.current.setShowMissingDialog(true);
      });

      expect(result.current.showMissingDialog).toBe(true);
    });
  });

  describe('selectedVariable computation', () => {
    it('returns null when no cell is selected', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      expect(result.current.selectedVariable).toBe(null);
    });

    it('returns correct variable when cell is selected', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // Simulate cell selection
      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 0, 0);
      });

      expect(result.current.selectedVariable).toEqual(mockVariables[0]);
    });

    it('returns null for invalid row selection', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // Simulate cell selection for non-existent row
      act(() => {
        result.current.handleAfterSelectionEnd(99, 0, 99, 0);
      });

      expect(result.current.selectedVariable).toBe(null);
    });
  });

  describe('selectedVariableType computation', () => {
    it('returns default type when no variable is selected', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      expect(result.current.selectedVariableType).toBe('NUMERIC');
    });

    it('returns correct variable type when variable is selected', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // Simulate cell selection for STRING variable
      act(() => {
        result.current.handleAfterSelectionEnd(1, 0, 1, 0);
      });

      expect(result.current.selectedVariableType).toBe('STRING');
    });
  });

  describe('handleTypeChange', () => {
    it('updates existing variable', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // Select a cell first
      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 0, 0);
      });

      await act(async () => {
        await result.current.handleTypeChange('STRING', 15, 0);
      });

      expect(mockUpdateMultipleFields).toHaveBeenCalledWith(0, {
        type: 'STRING',
        width: 15,
        decimals: 0,
      });
      expect(result.current.showTypeDialog).toBe(false);
    });

    it('adds new variable when none exists', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // Select a cell for a non-existent variable
      act(() => {
        result.current.handleAfterSelectionEnd(99, 0, 99, 0);
      });

      await act(async () => {
        await result.current.handleTypeChange('STRING', 15, 0);
      });

      expect(mockAddVariable).toHaveBeenCalledWith({
        type: 'STRING',
        width: 15,
        decimals: 0,
        columnIndex: 99,
      });
      expect(result.current.showTypeDialog).toBe(false);
    });

    it('does nothing when no cell is selected', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      await act(async () => {
        await result.current.handleTypeChange('STRING', 15, 0);
      });

      expect(mockUpdateMultipleFields).not.toHaveBeenCalled();
      expect(mockAddVariable).not.toHaveBeenCalled();
    });
  });

  describe('handleValuesChange', () => {
    it('updates existing variable with values', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));
      const newValues = [{ value: '3', label: 'Option 3' }];

      // Select a cell first
      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 0, 0);
      });

      await act(async () => {
        await result.current.handleValuesChange(newValues);
      });

      expect(mockUpdateMultipleFields).toHaveBeenCalledWith(0, {
        values: newValues,
      });
      expect(result.current.showValuesDialog).toBe(false);
    });

    it('adds new variable with values', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));
      const newValues = [{ value: '1', label: 'New Option' }];

      // Select a cell for a non-existent variable
      act(() => {
        result.current.handleAfterSelectionEnd(99, 0, 99, 0);
      });

      await act(async () => {
        await result.current.handleValuesChange(newValues);
      });

      expect(mockAddVariable).toHaveBeenCalledWith({
        values: newValues,
        columnIndex: 99,
      });
      expect(result.current.showValuesDialog).toBe(false);
    });
  });

  describe('handleMissingChange', () => {
    it('updates existing variable with missing values', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));
      const newMissing = { discrete: ['98', '99'], range: null };

      // Select a cell first
      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 0, 0);
      });

      await act(async () => {
        await result.current.handleMissingChange(newMissing);
      });

      expect(mockUpdateMultipleFields).toHaveBeenCalledWith(0, {
        missing: newMissing,
      });
      expect(result.current.showMissingDialog).toBe(false);
    });

    it('handles null missing values', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // Select a cell first
      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 0, 0);
      });

      await act(async () => {
        await result.current.handleMissingChange(null);
      });

      expect(mockUpdateMultipleFields).toHaveBeenCalledWith(0, {
        missing: null,
      });
      expect(result.current.showMissingDialog).toBe(false);
    });
  });

  describe('handleBeforeChange', () => {
    beforeEach(() => {
      mockHotTableRef.current.hotInstance.propToCol.mockReturnValue(0);
    });

    it('processes valid changes correctly', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));
      const changes = [[0, 'name', 'oldValue', 'newValue']];

      act(() => {
        result.current.handleBeforeChange(changes, 'edit');
      });

      // Should process the change
      expect(mockHotTableRef.current.hotInstance.propToCol).toHaveBeenCalled();
    });

    it('ignores loadData source', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));
      const changes = [[0, 'name', 'oldValue', 'newValue']];

      const returnValue = result.current.handleBeforeChange(changes, 'loadData');

      expect(returnValue).toBeUndefined();
      expect(mockHotTableRef.current.hotInstance.propToCol).not.toHaveBeenCalled();
    });

    it('ignores null changes', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      const returnValue = result.current.handleBeforeChange(null, 'edit');

      expect(returnValue).toBeUndefined();
      expect(mockHotTableRef.current.hotInstance.propToCol).not.toHaveBeenCalled();
    });

    it('filters out null change entries', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));
      const changes = [[0, 'name', 'old', 'new'], null, [1, 'type', 'old2', 'new2']];

      act(() => {
        result.current.handleBeforeChange(changes, 'edit');
      });

      // Should only process non-null changes
      expect(mockHotTableRef.current.hotInstance.propToCol).toHaveBeenCalledTimes(2);
    });
  });

  describe('handleAfterSelectionEnd', () => {
    it('sets selected cell for single cell selection', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 0, 0);
      });

      expect(result.current.selectedVariable).toEqual(mockVariables[0]);
    });

    it('clears selection for range selection', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // First select a single cell
      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 0, 0);
      });

      expect(result.current.selectedVariable).toEqual(mockVariables[0]);

      // Then select a range
      act(() => {
        result.current.handleAfterSelectionEnd(0, 0, 1, 1);
      });

      expect(result.current.selectedVariable).toBe(null);
    });
  });

  describe('context menu handlers', () => {
    beforeEach(() => {
      mockHotTableRef.current.hotInstance.getSelectedRangeLast.mockReturnValue({
        from: { row: 0 },
        to: { row: 0 },
      });
    });

    it('handles insert_variable action', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      await act(async () => {
        result.current.handleContextMenu('insert_variable');
      });

      expect(mockAddVariable).toHaveBeenCalledWith({ columnIndex: 0 });
    });

    it('handles delete_variable action', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));
      
      mockHotTableRef.current.hotInstance.getSelectedRangeLast.mockReturnValue({
        from: { row: 0 },
        to: { row: 1 },
      });

      await act(async () => {
        result.current.handleContextMenu('delete_variable');
      });

      expect(mockDeleteVariables).toHaveBeenCalledWith([0, 1]);
    });

    it('handles copy_variable action', () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      // Mock clipboard API
      Object.assign(navigator, {
        clipboard: {
          writeText: jest.fn(),
        },
      });

      act(() => {
        result.current.handleContextMenu('copy_variable');
      });

      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        JSON.stringify({
          name: 'var1',
          type: 'NUMERIC',
          width: 8,
          decimals: 2,
          columnIndex: 0,
          label: 'Variable 1',
          measure: 'scale',
          values: [],
          missing: null,
        }),
      );
    });

    it('ignores unknown context menu actions', async () => {
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      await act(async () => {
        result.current.handleContextMenu('unknown_action');
      });

      expect(mockAddVariable).not.toHaveBeenCalled();
      expect(mockDeleteVariables).not.toHaveBeenCalled();
    });
  });

  describe('error handling', () => {
    it('handles hotInstance not available', async () => {
      const invalidRef = { current: null };
      const { result } = renderHook(() => useVariableTableLogic(invalidRef as any));

      await act(async () => {
        result.current.handleContextMenu('insert_variable');
      });

      expect(mockAddVariable).not.toHaveBeenCalled();
    });

    it('handles no selected range for context menu', async () => {
      mockHotTableRef.current.hotInstance.getSelectedRangeLast.mockReturnValue(null);
      const { result } = renderHook(() => useVariableTableLogic(mockHotTableRef));

      await act(async () => {
        result.current.handleContextMenu('delete_variable');
      });

      expect(mockDeleteVariables).not.toHaveBeenCalled();
    });
  });
});
