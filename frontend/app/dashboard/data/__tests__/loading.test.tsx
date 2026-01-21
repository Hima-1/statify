import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

jest.mock('@/components/ui/Skeletons', () => ({
  __esModule: true,
  DataTableSkeleton: jest.fn(({ 'data-testid': testId }) => (
    <div data-testid={testId}>Data Table Skeleton</div>
  )),
}));

// Import component after mocks
// eslint-disable-next-line @typescript-eslint/no-var-requires
const DataLoading = require('../loading').default;

describe('DataLoading', () => {
  it('renders the loading component with correct data-testid', () => {
    render(<DataLoading />);
    
    expect(screen.getByTestId('data-loading')).toBeInTheDocument();
  });

  it('renders DataTableSkeleton with correct data-testid', () => {
    render(<DataLoading />);
    
    expect(screen.getByTestId('data-table-skeleton')).toBeInTheDocument();
    expect(screen.getByText('Data Table Skeleton')).toBeInTheDocument();
  });

  it('has correct CSS classes for layout', () => {
    render(<DataLoading />);
    
    const container = screen.getByTestId('data-loading');
    expect(container).toHaveClass('z-0');
    expect(container).toHaveClass('h-full');
    expect(container).toHaveClass('w-full');
  });

  it('renders loading state correctly', () => {
    render(<DataLoading />);
    
    // Check that the component structure is correct
    const loadingContainer = screen.getByTestId('data-loading');
    const skeleton = screen.getByTestId('data-table-skeleton');
    
    expect(loadingContainer).toContainElement(skeleton);
  });
});
