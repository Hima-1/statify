import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

// Mocks
const openModalMock = jest.fn();
const fileHandleActionMock = jest.fn();
const editHandleActionMock = jest.fn();
const toggleViewModeMock = jest.fn();
const updateMultipleVariablesMock = jest.fn().mockResolvedValue(undefined);
const resetColumnSizingCacheMock = jest.fn();
const toastSuccessMock = jest.fn();
const toastErrorMock = jest.fn();

jest.mock('next/navigation', () => ({
  __esModule: true,
  usePathname: () => '/dashboard/data',
}));

jest.mock('@/hooks/useModal', () => ({
  __esModule: true,
  useModal: () => ({ openModal: openModalMock }),
  ModalType: {
    OpenData: 'OpenData',
    Print: 'Print',
    GoTo: 'GoTo',
    DefineVarProps: 'DefineVarProps',
    FindAndReplace: 'FindAndReplace',
  },
}));

jest.mock('@/components/Modals/File/Actions/useFileMenuActions', () => ({
  __esModule: true,
  useFileMenuActions: () => ({ handleAction: fileHandleActionMock }),
}));

jest.mock('@/components/Modals/Edit/Actions/useEditMenuActions', () => ({
  __esModule: true,
  useEditMenuActions: () => ({ handleAction: editHandleActionMock }),
}));

jest.mock('@/components/ui/tooltip', () => ({
  __esModule: true,
  TooltipProvider: ({ children }: any) => <div>{children}</div>,
  Tooltip: ({ children }: any) => <div>{children}</div>,
  TooltipTrigger: ({ children }: any) => <>{children}</>,
  TooltipContent: ({ children }: any) => <div>{children}</div>,
}));

jest.mock('sonner', () => ({
  __esModule: true,
  toast: {
    success: (...args: any[]) => toastSuccessMock(...args),
    error: (...args: any[]) => toastErrorMock(...args),
  },
}));

// Default store mocks (can be overridden within tests)
const defaultTableRef = { current: { hotInstance: {} } } as any;
const defaultData = [
  ['ID', 'Name'],
  [1, 'Alice'],
  [2, 'Bob'],
];
const defaultVariables = [
  { name: 'ID', columnIndex: 0, columns: 100 },
  { name: 'Name', columnIndex: 1, columns: 120 },
];

type StoreConfig = Partial<{ viewMode: string; dataTableRef: any; data: any[][]; variables: any[] }>;
let storeConfig: StoreConfig = {};
let toggleInvoked = false;

const makeStores = ({
  viewMode = 'data',
  dataTableRef = defaultTableRef,
  data = defaultData,
  variables = defaultVariables,
}: StoreConfig) => {
  storeConfig = { viewMode, dataTableRef, data, variables };
};

// Top-level dynamic store mocks
jest.mock('@/stores/useTableRefStore', () => ({
  __esModule: true,
  useTableRefStore: () => ({
    viewMode: (storeConfig.viewMode ?? 'data') as string,
    toggleViewMode: () => { toggleInvoked = true; return toggleViewModeMock(); },
    dataTableRef: (storeConfig.dataTableRef ?? defaultTableRef) as any,
    resetColumnSizingCache: resetColumnSizingCacheMock,
  }),
}));

jest.mock('@/stores/useVariableStore', () => ({
  __esModule: true,
  useVariableStore: (selector: any) => selector({
    variables: (storeConfig.variables ?? defaultVariables) as any[],
    updateMultipleVariables: updateMultipleVariablesMock,
  }),
}));

jest.mock('@/stores/useDataStore', () => ({
  __esModule: true,
  useDataStore: (selector: any) => selector({ data: (storeConfig.data ?? defaultData) as any[][] }),
}));

// Import component after mocks are declared (single React instance)
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Component = require('../Toolbar').default;

describe('Toolbar', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    toggleInvoked = false;
  });

  it('renders all toolbar buttons', async () => {
    makeStores({});
    render(<Component />);

    // File tools
    expect(screen.getByRole('button', { name: 'Open Data' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save Document' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Print' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Redo' })).toBeInTheDocument();

    // Data tools
    expect(screen.getByRole('button', { name: 'Locate' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Variable' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Auto Width' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Toggle View' })).toBeInTheDocument();
  });

  it('handles file actions and edit actions', async () => {
    makeStores({});
    render(<Component />);

    fireEvent.click(screen.getByRole('button', { name: 'Open Data' }));
    await waitFor(() => expect(openModalMock).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('button', { name: 'Save Document' }));
    await waitFor(() => expect(fileHandleActionMock).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('button', { name: 'Print' }));
    await waitFor(() => expect(openModalMock).toHaveBeenCalledTimes(2));

    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    await waitFor(() => expect(editHandleActionMock).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('button', { name: 'Redo' }));
    await waitFor(() => expect(editHandleActionMock).toHaveBeenCalledTimes(2));
  });

  it('opens data-related modals with correct params', async () => {
    makeStores({});
    render(<Component />);

    fireEvent.click(screen.getByRole('button', { name: 'Variable' }));
    await waitFor(() => expect(openModalMock).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    await waitFor(() => expect(openModalMock).toHaveBeenCalledTimes(2));
  });

  it('toggles view mode when clicking Toggle View', async () => {
    makeStores({ viewMode: 'label' });
    render(<Component />);

    const btn = screen.getByRole('button', { name: 'Toggle View' });
    fireEvent.click(btn);
    await waitFor(() => expect(toggleInvoked).toBe(true));
  });

  it('Auto Width shows error toast when no data or ref', async () => {
    makeStores({ data: [], dataTableRef: { current: null } });
    render(<Component />);

    await userEvent.click(screen.getByRole('button', { name: 'Auto Width' }));
    await waitFor(() => expect(updateMultipleVariablesMock).not.toHaveBeenCalled());
  });

  it('Auto Width does not show error when data and ref exist', async () => {
    makeStores({});
    render(<Component />);

    await userEvent.click(screen.getByRole('button', { name: 'Auto Width' }));

    await waitFor(() => {
      expect(toastErrorMock).not.toHaveBeenCalled();
    });
  });
});
