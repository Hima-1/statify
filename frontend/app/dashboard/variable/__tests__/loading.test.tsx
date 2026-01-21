import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import VariablesLoading from '../loading';

// Mock VariableTableSkeleton
jest.mock('@/components/ui/Skeletons', () => ({
  VariableTableSkeleton: ({ 'data-testid': testId }: { 'data-testid': string }) => (
    <div data-testid={testId}>Variable Table Loading Skeleton...</div>
  ),
}));

describe('VariablesLoading', () => {
  it('renders the loading component with correct data-testid', () => {
    render(<VariablesLoading />);
    
    const loadingContainer = screen.getByTestId('variables-loading');
    expect(loadingContainer).toBeInTheDocument();
    expect(loadingContainer).toHaveClass('h-full', 'w-full');
  });

  it('renders VariableTableSkeleton with correct data-testid', () => {
    render(<VariablesLoading />);
    
    const skeleton = screen.getByTestId('variable-table-skeleton');
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveTextContent('Variable Table Loading Skeleton...');
  });

  it('has correct CSS classes for layout', () => {
    render(<VariablesLoading />);
    
    const container = screen.getByTestId('variables-loading');
    expect(container).toHaveClass('h-full');
    expect(container).toHaveClass('w-full');
  });

  it('renders loading state correctly', () => {
    render(<VariablesLoading />);
    
    // Verify the overall structure
    const loadingContainer = screen.getByTestId('variables-loading');
    const skeleton = screen.getByTestId('variable-table-skeleton');
    
    expect(loadingContainer).toContainElement(skeleton);
  });
});
