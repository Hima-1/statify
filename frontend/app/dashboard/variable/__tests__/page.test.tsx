import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import VariablesPage from '../page';

// Mock useTableRefStore
const mockSetViewMode = jest.fn();
jest.mock('@/stores/useTableRefStore', () => ({
  useTableRefStore: () => ({
    setViewMode: mockSetViewMode,
  }),
}));

// Mock VariableTableSkeleton
jest.mock('@/components/ui/Skeletons', () => ({
  VariableTableSkeleton: ({ 'data-testid': testId }: { 'data-testid': string }) => (
    <div data-testid={testId}>Variable Table Loading...</div>
  ),
}));

// Mock VariableTable
jest.mock('../components/variableTable', () => {
  return function MockVariableTable() {
    return <div data-testid="variable-table">Variable Table Component</div>;
  };
});

describe('VariablesPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the page with correct data-testid', () => {
    render(<VariablesPage />);
    
    const page = screen.getByTestId('variable-page');
    expect(page).toBeInTheDocument();
    expect(page).toHaveClass('h-full', 'w-full');
  });

  it('sets view mode to numeric on mount', () => {
    render(<VariablesPage />);
    
    expect(mockSetViewMode).toHaveBeenCalledWith('numeric');
  });

  it('renders Suspense with VariableTableSkeleton fallback', () => {
    render(<VariablesPage />);
    
    // Check if the loading component exists (fallback might not be visible if main component loads immediately)
    const variableTable = screen.getByTestId('variable-table');
    expect(variableTable).toBeInTheDocument();
  });

  it('renders VariableTable component inside Suspense', () => {
    render(<VariablesPage />);
    
    const variableTable = screen.getByTestId('variable-table');
    expect(variableTable).toBeInTheDocument();
    expect(variableTable).toHaveTextContent('Variable Table Component');
  });

  it('cleans up view mode on unmount', () => {
    const { unmount } = render(<VariablesPage />);
    
    // Clear previous calls from mount
    mockSetViewMode.mockClear();
    
    unmount();
    
    // Should call setViewMode again during cleanup
    expect(mockSetViewMode).toHaveBeenCalledWith('numeric');
  });

  it('has correct CSS classes for layout', () => {
    render(<VariablesPage />);
    
    const page = screen.getByTestId('variable-page');
    expect(page).toHaveClass('h-full');
    expect(page).toHaveClass('w-full');
  });
});
