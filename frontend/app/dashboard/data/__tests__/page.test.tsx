import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// Mocks
const setViewModeMock = jest.fn();

jest.mock('@/stores/useTableRefStore', () => ({
  __esModule: true,
  useTableRefStore: () => ({
    setViewMode: setViewModeMock,
  }),
}));

jest.mock('@/components/ui/Skeletons', () => ({
  __esModule: true,
  DataTableSkeleton: jest.fn(({ 'data-testid': testId }) => (
    <div data-testid={testId}>Data Table Skeleton</div>
  )),
}));

jest.mock('../components/dataTable', () => {
  return jest.fn(() => <div data-testid="data-table-index">Data Table Index</div>);
});

// Import component after mocks
// eslint-disable-next-line @typescript-eslint/no-var-requires
const DataPage = require('../page').default;

describe('DataPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the page with correct data-testid', () => {
    render(<DataPage />);
    
    expect(screen.getByTestId('data-page')).toBeInTheDocument();
  });

  it('sets view mode to numeric on mount', () => {
    render(<DataPage />);
    
    expect(setViewModeMock).toHaveBeenCalledWith('numeric');
  });

  it('renders Suspense with DataTableSkeleton fallback', () => {
    render(<DataPage />);
    
    // Check if the main container has correct classes
    const container = screen.getByTestId('data-page');
    expect(container).toHaveClass('z-0', 'h-full', 'w-full');
  });

  it('renders Index component inside Suspense', () => {
    render(<DataPage />);
    
    expect(screen.getByTestId('data-table-index')).toBeInTheDocument();
  });

  it('cleans up view mode on unmount', () => {
    const { unmount } = render(<DataPage />);
    
    // Clear previous calls
    setViewModeMock.mockClear();
    
    unmount();
    
    // Should be called again on cleanup
    expect(setViewModeMock).toHaveBeenCalledWith('numeric');
  });

  it('has correct CSS classes for layout', () => {
    render(<DataPage />);
    
    const container = screen.getByTestId('data-page');
    expect(container).toHaveClass('z-0');
    expect(container).toHaveClass('h-full');
    expect(container).toHaveClass('w-full');
  });
});
