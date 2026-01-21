import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import DashboardLoading from '../loading';

/**
 * Unit tests for app/dashboard/loading.tsx
 * Verifies presence and counts of key skeleton sections via data-testid attributes.
 */
describe('DashboardLoading', () => {
  it('renders the root loading container', () => {
    render(<DashboardLoading />);
    expect(screen.getByTestId('dashboard-loading')).toBeInTheDocument();
  });

  it('renders 3 data action skeleton cards', () => {
    render(<DashboardLoading />);
    expect(screen.getByTestId('data-actions-loading')).toBeInTheDocument();
    // There should be exactly 3 indexed skeletons: 0,1,2
    expect(screen.getByTestId('data-action-skeleton-0')).toBeInTheDocument();
    expect(screen.getByTestId('data-action-skeleton-1')).toBeInTheDocument();
    expect(screen.getByTestId('data-action-skeleton-2')).toBeInTheDocument();
  });

  it('renders 3 recent project skeleton items', () => {
    render(<DashboardLoading />);
    expect(screen.getByTestId('recent-projects-loading')).toBeInTheDocument();
    expect(screen.getByTestId('recent-project-skeleton-0')).toBeInTheDocument();
    expect(screen.getByTestId('recent-project-skeleton-1')).toBeInTheDocument();
    expect(screen.getByTestId('recent-project-skeleton-2')).toBeInTheDocument();
  });

  it('renders 2 resource skeleton items', () => {
    render(<DashboardLoading />);
    expect(screen.getByTestId('resources-loading')).toBeInTheDocument();
    expect(screen.getByTestId('resource-skeleton-0')).toBeInTheDocument();
    expect(screen.getByTestId('resource-skeleton-1')).toBeInTheDocument();
  });
});
