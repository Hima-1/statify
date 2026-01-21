import React from 'react';
import { render, screen } from '@testing-library/react';
import ResultPage from '@/app/dashboard/result/page';

let suspendSidebar = true;
let suspendOutput = true;

// Mock children to suspend so we can assert fallbacks or render markers
jest.mock('../result/components/Sidebar', () => {
  const Sidebar = () => {
    if (suspendSidebar) {
      throw new Promise(() => {});
    }
    return <div data-testid="result-sidebar" />;
  };
  return { __esModule: true, default: Sidebar };
});

jest.mock('../result/components/ResultOutput', () => {
  const ResultOutput = () => {
    if (suspendOutput) {
      throw new Promise(() => {});
    }
    return <div data-testid="result-output" />;
  };
  return { __esModule: true, default: ResultOutput };
});

describe('ResultPage', () => {
  beforeEach(() => {
    suspendSidebar = true;
    suspendOutput = true;
  });

  it('renders grid structure and shows skeleton fallbacks via Suspense', () => {
    render(<ResultPage />);

    // container structure
    expect(screen.getByTestId('result-page')).toBeInTheDocument();
    expect(screen.getByTestId('result-content')).toBeInTheDocument();

    // Suspense fallbacks when children suspend
    expect(screen.getByTestId('result-sidebar-loading')).toBeInTheDocument();
    expect(screen.getByTestId('result-output-loading')).toBeInTheDocument();
  });

  it('renders children when not suspending and does not show fallbacks', () => {
    suspendSidebar = false;
    suspendOutput = false;

    render(<ResultPage />);

    expect(screen.getByTestId('result-page')).toBeInTheDocument();
    expect(screen.getByTestId('result-content')).toBeInTheDocument();

    expect(screen.queryByTestId('result-sidebar-loading')).not.toBeInTheDocument();
    expect(screen.queryByTestId('result-output-loading')).not.toBeInTheDocument();

    expect(screen.getByTestId('result-sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('result-output')).toBeInTheDocument();
  });
});
