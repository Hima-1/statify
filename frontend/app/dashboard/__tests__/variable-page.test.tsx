import React from 'react';
import { render } from '@testing-library/react';
import VariablesPage from '@/app/dashboard/variable/page';

// Mocks
const setViewModeMock = jest.fn();
let shouldSuspend = false;

jest.mock('@/stores/useTableRefStore', () => ({
  useTableRefStore: jest.fn(),
}));

// Mock child component to avoid heavy dependencies and allow suspension
jest.mock('../variable/components/variableTable', () => {
  const VariableTable = () => {
    if (shouldSuspend) {
      // suspend to trigger Suspense fallback
      throw new Promise(() => {});
    }
    return <div data-testid="variable-table" />;
  };
  return { __esModule: true, default: VariableTable };
});

describe('VariablesPage', () => {
  const { useTableRefStore } = jest.requireMock('@/stores/useTableRefStore') as {
    useTableRefStore: jest.Mock;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useTableRefStore.mockImplementation(() => ({ setViewMode: setViewModeMock }));
    shouldSuspend = false;
  });

  it("calls setViewMode('numeric') on mount and unmount, and renders container", () => {
    const { unmount, getByTestId, queryByTestId } = render(<VariablesPage />);

    expect(setViewModeMock).toHaveBeenCalledTimes(1);
    expect(setViewModeMock).toHaveBeenCalledWith('numeric');

    expect(getByTestId('variable-page')).toBeInTheDocument();
    expect(getByTestId('variable-table')).toBeInTheDocument();
    expect(queryByTestId('variable-table-loading')).not.toBeInTheDocument();

    unmount();

    expect(setViewModeMock).toHaveBeenCalledTimes(2);
    expect(setViewModeMock).toHaveBeenCalledWith('numeric');
  });

  it('shows loading skeleton when VariableTable suspends', () => {
    shouldSuspend = true;
    const { getByTestId, queryByTestId } = render(<VariablesPage />);

    expect(getByTestId('variable-page')).toBeInTheDocument();
    expect(getByTestId('variable-table-loading')).toBeInTheDocument();
    expect(queryByTestId('variable-table')).not.toBeInTheDocument();
  });
});
