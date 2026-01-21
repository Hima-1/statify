import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DashboardPage from '@/app/dashboard/page';
import { ModalType } from '@/types/modalTypes';

// Mocks
const pushMock = jest.fn();
const openModalMock = jest.fn();
const setMetaMock = jest.fn();
const resetDataMock = jest.fn().mockResolvedValue(undefined);
const resetVariablesMock = jest.fn().mockResolvedValue(undefined);

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

jest.mock('@/stores/useMetaStore', () => ({
  useMetaStore: jest.fn(),
}));

jest.mock('@/stores/useDataStore', () => ({
  useDataStore: jest.fn(),
}));

jest.mock('@/stores/useVariableStore', () => ({
  useVariableStore: jest.fn(),
}));

jest.mock('@/hooks/useModal', () => {
  const actualModalTypes = jest.requireActual('@/types/modalTypes');
  return {
    useModal: () => ({ openModal: openModalMock }),
    ModalType: actualModalTypes.ModalType,
  };
});

describe('DashboardPage', () => {
  const { useMetaStore } = jest.requireMock('@/stores/useMetaStore') as { useMetaStore: jest.Mock };
  const { useDataStore } = jest.requireMock('@/stores/useDataStore') as { useDataStore: jest.Mock };
  const { useVariableStore } = jest.requireMock('@/stores/useVariableStore') as { useVariableStore: jest.Mock };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const setupMeta = (overrides?: Partial<{ meta: any; isLoading: boolean; isLoaded: boolean }>) => {
    useMetaStore.mockImplementation(() => ({
      meta: { name: '', location: '', created: new Date(), weight: '', dates: '', filter: '', ...(overrides?.meta || {}) },
      isLoading: overrides?.isLoading ?? false,
      isLoaded: overrides?.isLoaded ?? true,
      setMeta: setMetaMock,
    }));
  };

  const setupDataStores = () => {
    useDataStore.mockImplementation(() => ({ resetData: resetDataMock }));
    useVariableStore.mockImplementation(() => ({ resetVariables: resetVariablesMock }));
  };

  it('renders loading skeleton when meta is loading', () => {
    setupMeta({ isLoading: true, isLoaded: false });
    setupDataStores();

    render(<DashboardPage />);

    expect(screen.getByTestId('dashboard-loading')).toBeInTheDocument();
    expect(pushMock).not.toHaveBeenCalled();
  });

  it('redirects to /dashboard/data when meta is loaded and has name', async () => {
    setupMeta({ isLoading: false, isLoaded: true, meta: { name: 'My Project' } });
    setupDataStores();

    render(<DashboardPage />);

    await waitFor(() => expect(pushMock).toHaveBeenCalledWith('/dashboard/data'));
  });

  it('renders DashboardLanding when meta is loaded and name is empty', () => {
    setupMeta({ isLoading: false, isLoaded: true, meta: { name: '' } });
    setupDataStores();

    render(<DashboardPage />);

    expect(screen.getByTestId('dashboard-page')).toBeInTheDocument();
    expect(screen.getByTestId('dashboard-landing')).toBeInTheDocument();
  });

  it('clicking New Project calls resetData, resetVariables, and setMeta', async () => {
    setupMeta({ isLoading: false, isLoaded: true, meta: { name: '' } });
    setupDataStores();

    render(<DashboardPage />);

    const newCard = screen.getByTestId('data-action-card-new');
    await userEvent.click(newCard);

    await waitFor(() => {
      expect(resetDataMock).toHaveBeenCalled();
      expect(resetVariablesMock).toHaveBeenCalled();
      expect(setMetaMock).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'New Project', location: '', created: expect.any(Date) })
      );
    });
  });

  it('clicking Open Project opens OpenData modal', async () => {
    setupMeta({ isLoading: false, isLoaded: true, meta: { name: '' } });
    setupDataStores();

    render(<DashboardPage />);

    const openCard = screen.getByTestId('data-action-card-open');
    await userEvent.click(openCard);

    expect(openModalMock).toHaveBeenCalledWith(ModalType.OpenData);
  });

  it('clicking Example Datasets opens ExampleDataset modal', async () => {
    setupMeta({ isLoading: false, isLoaded: true, meta: { name: '' } });
    setupDataStores();

    render(<DashboardPage />);

    const exampleCard = screen.getByTestId('data-action-card-example');
    await userEvent.click(exampleCard);

    expect(openModalMock).toHaveBeenCalledWith(ModalType.ExampleDataset);
  });
});
