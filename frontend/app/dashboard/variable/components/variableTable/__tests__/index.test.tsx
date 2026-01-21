/* eslint-disable react/display-name */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import VariableTable from '../index';
import type { Variable } from '@/types/Variable';

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock ResizeObserver
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock variables data for testing  
const mockVariables: Variable[] = [
  {
    id: 1,
    name: 'age',
    type: 'NUMERIC',
    columnIndex: 0,
    width: 8,
    decimals: 0,
    measure: 'scale',
    values: [],
    missing: null,
    columns: 1,
    align: 'right',
    role: 'input',
  },
  {
    id: 2, 
    name: 'gender',
    type: 'STRING',
    columnIndex: 1,
    width: 10,
    decimals: 0,
    measure: 'nominal',
    values: [],
    missing: null,
    columns: 1,
    align: 'left',
    role: 'input',
  },
];

// Mock the custom hook useVariableTableLogic
const mockUseVariableTableLogic = jest.fn();
jest.mock('../hooks/useVariableTableLogic', () => ({
  useVariableTableLogic: jest.fn(),
}));

// Mock the dialog components
jest.mock('../dialog/VariableTypeDialog', () => ({
  VariableTypeDialog: ({ open }: { open: boolean }) =>
    open ? <div data-testid="variable-type-dialog">Type Dialog</div> : null,
}));

jest.mock('../dialog/ValueLabelsDialog', () => ({
  ValueLabelsDialog: ({ open }: { open: boolean }) =>
    open ? <div data-testid="value-labels-dialog">Values Dialog</div> : null,
}));

jest.mock('../dialog/MissingValuesDialog', () => ({
  MissingValuesDialog: ({ open }: { open: boolean }) =>
    open ? <div data-testid="missing-values-dialog">Missing Dialog</div> : null,
}));

// Mock HotTable component
jest.mock('@handsontable/react', () => {
  return {
    HotTable: ({ data, colHeaders, settings, ...props }: any) => (
      <div data-testid="hot-table" data-columns={colHeaders?.length || 0} {...props}>
        Hot Table Mock
      </div>
    ),
  };
}, { virtual: true });

// Mock transformVariablesToTableData
jest.mock('../utils', () => ({
  transformVariablesToTableData: jest.fn((variables) =>
    variables.map((v: Variable) => [v.name, v.type, v.width, v.decimals]),
  ),
}));

describe('VariableTable', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    const { useVariableTableLogic } = require('../hooks/useVariableTableLogic');
    useVariableTableLogic.mockReturnValue({
      variables: mockVariables,
      handleBeforeChange: jest.fn(),
      handleAfterSelectionEnd: jest.fn(),
      handleContextMenu: jest.fn(),
      showTypeDialog: false,
      setShowTypeDialog: jest.fn(),
      showValuesDialog: false,
      setShowValuesDialog: jest.fn(),
      showMissingDialog: false,
      setShowMissingDialog: jest.fn(),
      selectedVariable: null,
      selectedVariableType: 'NUMERIC',
      handleTypeChange: jest.fn(),
      handleValuesChange: jest.fn(),
      handleMissingChange: jest.fn(),
    });
  });

  it('renders the container div with correct data-testid', () => {
    render(<VariableTable />);
    
    expect(screen.getByTestId('variable-table')).toBeInTheDocument();
  });

  it('renders HotTable component', () => {
    render(<VariableTable />);
    
    const hotTable = screen.getByTestId('hot-table');
    expect(hotTable).toBeInTheDocument();
  });

  it('does not show dialogs by default', () => {
    render(<VariableTable />);
    
    expect(screen.queryByTestId('variable-type-dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('value-labels-dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('missing-values-dialog')).not.toBeInTheDocument();
  });

  it('shows type dialog when showTypeDialog is true', () => {
    const { useVariableTableLogic } = require('../hooks/useVariableTableLogic');
    useVariableTableLogic.mockReturnValue({
      variables: mockVariables,
      handleBeforeChange: jest.fn(),
      handleAfterSelectionEnd: jest.fn(),
      handleContextMenu: jest.fn(),
      showTypeDialog: true,
      setShowTypeDialog: jest.fn(),
      showValuesDialog: false,
      setShowValuesDialog: jest.fn(),
      showMissingDialog: false,
      setShowMissingDialog: jest.fn(),
      selectedVariable: mockVariables[0],
      selectedVariableType: 'NUMERIC',
      handleTypeChange: jest.fn(),
      handleValuesChange: jest.fn(),
      handleMissingChange: jest.fn(),
    });

    render(<VariableTable />);
    
    expect(screen.getByTestId('variable-type-dialog')).toBeInTheDocument();
  });

  it('shows values dialog when showValuesDialog is true', () => {
    const { useVariableTableLogic } = require('../hooks/useVariableTableLogic');
    useVariableTableLogic.mockReturnValue({
      variables: mockVariables,
      handleBeforeChange: jest.fn(),
      handleAfterSelectionEnd: jest.fn(),
      handleContextMenu: jest.fn(),
      showTypeDialog: false,
      setShowTypeDialog: jest.fn(),
      showValuesDialog: true,
      setShowValuesDialog: jest.fn(),
      showMissingDialog: false,
      setShowMissingDialog: jest.fn(),
      selectedVariable: mockVariables[0],
      selectedVariableType: 'NUMERIC',
      handleTypeChange: jest.fn(),
      handleValuesChange: jest.fn(),
      handleMissingChange: jest.fn(),
    });

    render(<VariableTable />);
    
    expect(screen.getByTestId('value-labels-dialog')).toBeInTheDocument();
  });

  it('shows missing values dialog when showMissingDialog is true', () => {
    const { useVariableTableLogic } = require('../hooks/useVariableTableLogic');
    useVariableTableLogic.mockReturnValue({
      variables: mockVariables,
      handleBeforeChange: jest.fn(),
      handleAfterSelectionEnd: jest.fn(),
      handleContextMenu: jest.fn(),
      showTypeDialog: false,
      setShowTypeDialog: jest.fn(),
      showValuesDialog: false,
      setShowValuesDialog: jest.fn(),
      showMissingDialog: true,
      setShowMissingDialog: jest.fn(),
      selectedVariable: mockVariables[0],
      selectedVariableType: 'NUMERIC',
      handleTypeChange: jest.fn(),
      handleValuesChange: jest.fn(),
      handleMissingChange: jest.fn(),
    });

    render(<VariableTable />);
    
    expect(screen.getByTestId('missing-values-dialog')).toBeInTheDocument();
  });

  it('handles empty variables array', () => {
    const { useVariableTableLogic } = require('../hooks/useVariableTableLogic');
    useVariableTableLogic.mockReturnValue({
      variables: [],
      handleBeforeChange: jest.fn(),
      handleAfterSelectionEnd: jest.fn(),
      handleContextMenu: jest.fn(),
      showTypeDialog: false,
      setShowTypeDialog: jest.fn(),
      showValuesDialog: false,
      setShowValuesDialog: jest.fn(),
      showMissingDialog: false,
      setShowMissingDialog: jest.fn(),
      selectedVariable: null,
      selectedVariableType: 'NUMERIC',
      handleTypeChange: jest.fn(),
      handleValuesChange: jest.fn(),
      handleMissingChange: jest.fn(),
    });

    render(<VariableTable />);
    
    expect(screen.getByTestId('variable-table')).toBeInTheDocument();
    expect(screen.getByTestId('hot-table')).toBeInTheDocument();
  });

});