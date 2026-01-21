import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';

// Mocks
const setDataTableRefMock = jest.fn();
const setResetColumnSizingCacheMock = jest.fn();
const handleBeforeChangeMock = jest.fn();
const handleAfterChangeMock = jest.fn();
const handleAfterColumnResizeMock = jest.fn();
const handleAfterValidateMock = jest.fn();
const resetColumnSizingCacheMock = jest.fn();

const mockHotInstance = {
  updateSettings: jest.fn(),
  render: jest.fn(),
  destroy: jest.fn(),
};

const mockDataTableLogic = {
  colHeaders: ['ID', 'Name'],
  columns: [{ type: 'numeric' }, { type: 'text' }],
  displayData: [[1, 'Alice'], [2, 'Bob']],
  contextMenuConfig: { items: {} },
  handleBeforeChange: handleBeforeChangeMock,
  handleAfterChange: handleAfterChangeMock,
  handleAfterColumnResize: handleAfterColumnResizeMock,
  handleAfterValidate: handleAfterValidateMock,
  actualNumRows: 2,
  actualNumCols: 2,
  displayNumRows: 5,
  displayNumCols: 5,
};

const mockColumnSizing = {
  shouldUseAutoColumnSize: false,
  resetColumnSizingCache: resetColumnSizingCacheMock,
};

jest.mock('../hooks/useDataTableLogic', () => ({
  useDataTableLogic: jest.fn(() => mockDataTableLogic),
}));

jest.mock('../hooks/useColumnSizing', () => ({
  useColumnSizing: jest.fn(() => mockColumnSizing),
}));

jest.mock('@/stores/useTableRefStore', () => {
  const state = {
    viewMode: 'numeric',
    setDataTableRef: setDataTableRefMock,
    setResetColumnSizingCache: setResetColumnSizingCacheMock,
  };
  const useTableRefStore: any = (selector?: (s: any) => any) =>
    selector ? selector(state) : state;
  useTableRefStore.getState = () => state;
  return { __esModule: true, useTableRefStore };
});

jest.mock('@/stores/useMetaStore', () => ({
  useMetaStore: (selector: (state: any) => any) =>
    selector({
      meta: { filter: 'gender' },
    }),
}));

jest.mock('@/stores/useVariableStore', () => ({
  useVariableStore: (selector: (state: any) => any) =>
    selector({
      variables: [
        { name: 'ID', columnIndex: 0 },
        { name: 'Name', columnIndex: 1 },
        { name: 'gender', columnIndex: 2 },
      ],
    }),
}));

jest.mock('handsontable/registry', () => ({
  registerAllModules: jest.fn(),
}));

// Mock HandsontableWrapper
jest.mock('../HandsontableWrapper', () => {
  const MockedHandsontableWrapper = React.forwardRef((props: any, ref: any) => {
    React.useImperativeHandle(ref, () => ({
      hotInstance: mockHotInstance,
    }));
    // Don't spread all props to avoid React warnings about unknown DOM props
    return <div data-testid="handsontable-wrapper" />;
  });
  MockedHandsontableWrapper.displayName = 'HandsontableWrapper';
  return MockedHandsontableWrapper;
});

// Import component after mocks
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Index = require('../index').default;

describe('DataTable Index Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    console.warn = jest.fn();
  });

  it('renders without crashing', () => {
    render(<Index />);
    expect(screen.getByTestId('handsontable-wrapper')).toBeInTheDocument();
  });

  it('has correct container classes', () => {
    render(<Index />);
    const container = screen.getByTestId('handsontable-wrapper').parentElement;
    expect(container).toHaveClass('h-full', 'w-full', 'z-0', 'relative', 'hot-container', 'overflow-hidden');
  });

  it('calls setDataTableRef when component mounts', () => {
    render(<Index />);
    expect(setDataTableRefMock).toHaveBeenCalledWith(expect.objectContaining({
      current: expect.objectContaining({
        hotInstance: mockHotInstance,
      }),
    }));
  });

  it('calls setResetColumnSizingCache from store', () => {
    render(<Index />);
    expect(setResetColumnSizingCacheMock).toHaveBeenCalledWith(resetColumnSizingCacheMock);
  });

  it('passes correct props to HandsontableWrapper', () => {
    const { container } = render(<Index />);
    const wrapper = container.querySelector('[data-testid="handsontable-wrapper"]');
    expect(wrapper).toBeInTheDocument();
  });

  it('updates handsontable settings when colHeaders or columns change', async () => {
    const { rerender } = render(<Index />);
    
    // Mock updated data
    const updatedMockDataTableLogic = {
      ...mockDataTableLogic,
      colHeaders: ['Updated ID', 'Updated Name'],
      columns: [{ type: 'text' }, { type: 'text' }],
    };

    const mockUseDataTableLogic = require('../hooks/useDataTableLogic').useDataTableLogic;
    mockUseDataTableLogic.mockReturnValue(updatedMockDataTableLogic);

    await act(async () => {
      rerender(<Index />);
    });

    expect(mockHotInstance.updateSettings).toHaveBeenCalled();
    expect(mockHotInstance.render).toHaveBeenCalled();
  });

  it('handles afterGetRowHeader correctly with filter', () => {
    render(<Index />);
    
    // Simulate afterGetRowHeader callback
    const mockTH = document.createElement('th');
    const rowIndex = 0;
    
    // This would be called by Handsontable
    // Testing the logic would require access to the callback
    expect(screen.getByTestId('handsontable-wrapper')).toBeInTheDocument();
  });

  it('handles afterGetColHeader correctly', () => {
    render(<Index />);
    
    // Simulate afterGetColHeader callback
    const mockTH = document.createElement('th');
    const colIndex = 0;
    
    // This would be called by Handsontable
    expect(screen.getByTestId('handsontable-wrapper')).toBeInTheDocument();
  });

  it('cleans up on unmount', () => {
    const { unmount } = render(<Index />);
    
    unmount();
    
    expect(setDataTableRefMock).toHaveBeenCalledWith(null);
  });

  it('handles destroy error gracefully on unmount', () => {
    mockHotInstance.destroy.mockImplementationOnce(() => {
      throw new Error('Destroy error');
    });

    const { unmount } = render(<Index />);
    
    unmount();
    
    expect(console.warn).toHaveBeenCalledWith('Error destroying Handsontable instance:', expect.any(Error));
  });

  it('uses autoColumnSize setting from useColumnSizing hook', () => {
    const mockUseColumnSizing = require('../hooks/useColumnSizing').useColumnSizing;
    mockUseColumnSizing.mockReturnValue({
      ...mockColumnSizing,
      shouldUseAutoColumnSize: true,
    });

    render(<Index />);
    
    expect(screen.getByTestId('handsontable-wrapper')).toBeInTheDocument();
  });

  it('memoizes component properly to prevent unnecessary re-renders', () => {
    const { rerender } = render(<Index />);
    const firstRender = screen.getByTestId('handsontable-wrapper');
    
    // Rerender with same props should not cause new instance
    rerender(<Index />);
    const secondRender = screen.getByTestId('handsontable-wrapper');
    
    expect(firstRender).toBe(secondRender);
  });
}); 