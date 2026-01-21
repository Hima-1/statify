import React from 'react';
import { render } from '@testing-library/react';
import DataPage from '@/app/dashboard/data/page';

// Mocks
const setViewModeMock = jest.fn();
let shouldSuspend = false;

jest.mock('@/stores/useTableRefStore', () => ({
  useTableRefStore: jest.fn(),
}));

// Mock child component to avoid heavy dependencies and allow suspension
jest.mock('../data/components/dataTable', () => {
  const DataTable = () => {
    if (shouldSuspend) {
      // suspend to trigger Suspense fallback
      throw new Promise(() => {});
    }
    return <div data-testid="data-table" />;
  };
  return { __esModule: true, default: DataTable };
});

describe('DataPage', () => {
  const { useTableRefStore } = jest.requireMock('@/stores/useTableRefStore') as {
    useTableRefStore: jest.Mock;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useTableRefStore.mockImplementation(() => ({ setViewMode: setViewModeMock }));
    shouldSuspend = false;
  });

  it("calls setViewMode('numeric') on mount and unmount, and renders container", () => {
    const { unmount, getByTestId, queryByTestId } = render(<DataPage />);

    expect(setViewModeMock).toHaveBeenCalledTimes(1);
    expect(setViewModeMock).toHaveBeenCalledWith('numeric');

    expect(getByTestId('data-page')).toBeInTheDocument();
    expect(getByTestId('data-table')).toBeInTheDocument();
    expect(queryByTestId('data-table-loading')).not.toBeInTheDocument();

    unmount();

    expect(setViewModeMock).toHaveBeenCalledTimes(2);
    expect(setViewModeMock).toHaveBeenCalledWith('numeric');
  });

  it('shows loading skeleton when DataTable suspends', () => {
    shouldSuspend = true;
    const { getByTestId, queryByTestId } = render(<DataPage />);

    expect(getByTestId('data-page')).toBeInTheDocument();
    expect(getByTestId('data-table-loading')).toBeInTheDocument();
    expect(queryByTestId('data-table')).not.toBeInTheDocument();
  });
});
