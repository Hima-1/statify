import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

// Mock HotTable from @handsontable/react-wrapper
const mockHotTable = jest.fn();

jest.mock('@handsontable/react-wrapper', () => ({
  HotTable: React.forwardRef((props: any, ref: any) => {
    mockHotTable(props, ref);
    return <div data-testid="hot-table" {...props} ref={ref} />;
  }),
}));

jest.mock('handsontable/dist/handsontable.full.min.css', () => ({}));

// Import component after mocks
// eslint-disable-next-line @typescript-eslint/no-var-requires
const HandsontableWrapper = require('../HandsontableWrapper').default;

describe('HandsontableWrapper', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders HotTable with default props', () => {
    render(<HandsontableWrapper />);
    
    expect(mockHotTable).toHaveBeenCalledWith(
      expect.objectContaining({
        licenseKey: 'non-commercial-and-evaluation',
        rowHeaders: true,
        width: '100%',
        height: '100%',
        manualColumnResize: true,
        autoColumnSize: false,
        manualRowResize: false,
        manualColumnMove: false,
        manualRowMove: false,
        dropdownMenu: false,
        filters: true,
        customBorders: true,
        copyPaste: true,
        minSpareRows: 0,
        minSpareCols: 0,
        allowInvalid: false,
        outsideClickDeselects: false,
        invalidCellClassName: 'htInvalid',
        preventOverflow: 'horizontal',
      }),
      expect.any(Object)
    );
  });

  it('allows overriding default props', () => {
    const customProps = {
      licenseKey: 'custom-license',
      rowHeaders: false,
      width: '50%',
      height: '50%',
      manualColumnResize: false,
      autoColumnSize: true,
      data: [['test', 'data']],
      colHeaders: ['Col1', 'Col2'],
    };

    render(<HandsontableWrapper {...customProps} />);
    
    expect(mockHotTable).toHaveBeenCalledWith(
      expect.objectContaining({
        ...customProps,
        // These should still be from defaults where not overridden
        manualRowResize: false,
        manualColumnMove: false,
        manualRowMove: false,
        dropdownMenu: false,
        filters: true,
        customBorders: true,
        copyPaste: true,
        minSpareRows: 0,
        minSpareCols: 0,
        allowInvalid: false,
        outsideClickDeselects: false,
        invalidCellClassName: 'htInvalid',
        preventOverflow: 'horizontal',
      }),
      expect.any(Object)
    );
  });

  it('passes custom event handlers correctly', () => {
    const afterChangeMock = jest.fn();
    const beforeChangeMock = jest.fn();
    const afterColumnResizeMock = jest.fn();

    render(
      <HandsontableWrapper
        afterChange={afterChangeMock}
        beforeChange={beforeChangeMock}
        afterColumnResize={afterColumnResizeMock}
      />
    );
    
    expect(mockHotTable).toHaveBeenCalledWith(
      expect.objectContaining({
        afterChange: afterChangeMock,
        beforeChange: beforeChangeMock,
        afterColumnResize: afterColumnResizeMock,
      }),
      expect.any(Object)
    );
  });

  it('passes data and column configuration correctly', () => {
    const testData = [
      [1, 'Alice', 25],
      [2, 'Bob', 30],
      [3, 'Charlie', 35],
    ];
    const testColumns = [
      { type: 'numeric' },
      { type: 'text' },
      { type: 'numeric' },
    ];
    const testColHeaders = ['ID', 'Name', 'Age'];

    render(
      <HandsontableWrapper
        data={testData}
        columns={testColumns}
        colHeaders={testColHeaders}
      />
    );
    
    expect(mockHotTable).toHaveBeenCalledWith(
      expect.objectContaining({
        data: testData,
        columns: testColumns,
        colHeaders: testColHeaders,
      }),
      expect.any(Object)
    );
  });

  it('supports forwardRef functionality', () => {
    const ref = React.createRef();
    
    render(<HandsontableWrapper ref={ref} />);
    
    // Verify that ref is passed to HotTable
    expect(mockHotTable).toHaveBeenCalledWith(
      expect.any(Object),
      ref
    );
  });

  it('has correct displayName for debugging', () => {
    expect(HandsontableWrapper.displayName).toBe('HandsontableWrapper');
  });

  it('excludes licenseKey from props type when not provided', () => {
    // This test verifies TypeScript type safety
    const propsWithoutLicense = {
      data: [['test']],
      colHeaders: ['Test'],
    };

    render(<HandsontableWrapper {...propsWithoutLicense} />);
    
    expect(mockHotTable).toHaveBeenCalledWith(
      expect.objectContaining({
        ...propsWithoutLicense,
        licenseKey: 'non-commercial-and-evaluation', // Should use default
      }),
      expect.any(Object)
    );
  });

  it('preserves all Handsontable configuration options', () => {
    const handsontableConfig = {
      contextMenu: true,
      comments: true,
      formulas: true,
      hiddenColumns: { columns: [0] },
      hiddenRows: { rows: [0] },
      mergeCells: true,
      search: true,
      sortIndicator: true,
      columnSorting: true,
      multiColumnSorting: true,
    };

    render(<HandsontableWrapper {...handsontableConfig} />);
    
    expect(mockHotTable).toHaveBeenCalledWith(
      expect.objectContaining(handsontableConfig),
      expect.any(Object)
    );
  });

  it('memoizes the component correctly', () => {
    const Component = React.memo(() => <HandsontableWrapper data={[['test']]} />);
    
    const { rerender } = render(<Component />);
    const firstCallCount = mockHotTable.mock.calls.length;
    
    // Rerender with same props
    rerender(<Component />);
    
    // Should not cause additional render due to memoization
    expect(mockHotTable.mock.calls.length).toBe(firstCallCount);
  });
});
