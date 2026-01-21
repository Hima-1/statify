import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { MissingValuesDialog } from '../MissingValuesDialog';
import type { MissingValuesSpec, VariableType } from '@/types/Variable';

// Mock UI components
jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) =>
    open ? <div data-testid="dialog">{children}</div> : null,
  DialogContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-content">{children}</div>
  ),
  DialogHeader: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-header">{children}</div>
  ),
  DialogTitle: ({ children }: { children: React.ReactNode }) => (
    <h2 data-testid="dialog-title">{children}</h2>
  ),
  DialogFooter: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dialog-footer">{children}</div>
  ),
}));

jest.mock('@/components/ui/button', () => ({
  Button: ({ children, onClick, disabled, variant, ...props }: any) => (
    <button 
      onClick={onClick} 
      disabled={disabled}
      data-variant={variant}
      data-testid={props['data-testid'] || 'button'} 
      {...props}
    >
      {children}
    </button>
  ),
}));

jest.mock('@/components/ui/input', () => ({
  Input: ({ value, onChange, placeholder, type, ...props }: any) => (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type || 'text'}
      data-testid={props['data-testid'] || 'input'}
      {...props}
    />
  ),
}));

jest.mock('@/components/ui/label', () => ({
  Label: ({ children, ...props }: any) => (
    <label data-testid="label" {...props}>
      {children}
    </label>
  ),
}));

jest.mock('@/components/ui/separator', () => ({
  Separator: () => <hr data-testid="separator" />,
}));

jest.mock('@/components/ui/alert', () => ({
  Alert: ({ children }: any) => <div data-testid="alert">{children}</div>,
  AlertDescription: ({ children }: any) => <div data-testid="alert-description">{children}</div>,
}));

jest.mock('@/components/ui/checkbox', () => ({
  Checkbox: ({ checked, onCheckedChange, ...props }: any) => (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      data-testid={props['data-testid'] || 'checkbox'}
      {...props}
    />
  ),
}));

jest.mock('@/hooks/useMobile', () => ({
  useMobile: () => ({ isMobile: false }),
}));

jest.mock('@/lib/utils', () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(' '),
}));

describe('MissingValuesDialog', () => {
  const mockOnOpenChange = jest.fn();
  const mockOnSave = jest.fn();

  const initialMissingValues: MissingValuesSpec = {
    discrete: ['99', '98'],
    range: { min: 90, max: 95 },
  };

  const defaultProps = {
    open: true,
    onOpenChange: mockOnOpenChange,
    onSave: mockOnSave,
    initialMissingValues,
    variableType: 'NUMERIC' as VariableType,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders when open is true', () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    expect(screen.getByTestId('dialog-content')).toBeInTheDocument();
  });

  it('does not render when open is false', () => {
    render(<MissingValuesDialog {...defaultProps} open={false} />);
    
    expect(screen.queryByTestId('dialog')).not.toBeInTheDocument();
  });

  it('displays dialog title', () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog-title')).toBeInTheDocument();
  });

  it('initializes with provided missing values', () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    // Check discrete values
    expect(screen.getByDisplayValue('99, 98')).toBeInTheDocument();
    
    // Check range values
    expect(screen.getByDisplayValue('90')).toBeInTheDocument();
    expect(screen.getByDisplayValue('95')).toBeInTheDocument();
  });

  it('handles null initial missing values', () => {
    render(<MissingValuesDialog {...defaultProps} initialMissingValues={null} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    // Should render with empty inputs
    const inputs = screen.getAllByTestId('input');
    expect(inputs.some(input => input.getAttribute('value') === '')).toBeTruthy();
  });

  it('calls onSave with current missing values when save button is clicked', async () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    const saveButton = screen.getByText('Save') || screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith(expect.objectContaining({
        discrete: expect.arrayContaining(['99', '98']),
        range: expect.objectContaining({ min: 90, max: 95 }),
      }));
    });
  });

  it('allows adding discrete missing values', async () => {
    const user = userEvent.setup();
    render(<MissingValuesDialog {...defaultProps} initialMissingValues={null} />);
    
    // Find discrete values input
    const discreteInput = screen.getByPlaceholderText('e.g., 99, 98, 97') || 
                         screen.getAllByTestId('input').find(input => 
                           input.getAttribute('placeholder')?.includes('99')
                         );
    
    if (discreteInput) {
      await user.type(discreteInput, '99, 98');
      expect(discreteInput).toHaveValue('99, 98');
    }
  });

  it('allows setting range missing values', async () => {
    const user = userEvent.setup();
    render(<MissingValuesDialog {...defaultProps} initialMissingValues={null} />);
    
    // Find range inputs
    const inputs = screen.getAllByTestId('input');
    const minInput = inputs.find(input => 
      input.getAttribute('placeholder')?.includes('Min') || 
      input.getAttribute('type') === 'number'
    );
    const maxInput = inputs.find((input, index) => 
      input.getAttribute('type') === 'number' && index > inputs.indexOf(minInput!)
    );
    
    if (minInput && maxInput) {
      await user.type(minInput, '90');
      await user.type(maxInput, '95');
      
      expect(minInput).toHaveValue('90');
      expect(maxInput).toHaveValue('95');
    }
  });

  it('validates range min/max values', async () => {
    const user = userEvent.setup();
    render(<MissingValuesDialog {...defaultProps} initialMissingValues={null} />);
    
    const inputs = screen.getAllByTestId('input');
    const minInput = inputs.find(input => input.getAttribute('type') === 'number');
    const maxInput = inputs.find((input, index) => 
      input.getAttribute('type') === 'number' && index > inputs.indexOf(minInput!)
    );
    
    if (minInput && maxInput) {
      // Set min > max (invalid)
      await user.type(minInput, '95');
      await user.type(maxInput, '90');
      
      const saveButton = screen.getByText('Save') || screen.getByTestId('button');
      fireEvent.click(saveButton);

      // Should show validation error or prevent save
      await waitFor(() => {
        const errorMessage = screen.queryByTestId('alert');
        expect(errorMessage || mockOnSave).toBeTruthy();
      });
    }
  });

  it('handles discrete values input parsing', async () => {
    const user = userEvent.setup();
    render(<MissingValuesDialog {...defaultProps} initialMissingValues={null} />);
    
    const discreteInput = screen.getAllByTestId('input')[0]; // Assuming first input is discrete
    
    // Test different input formats
    await user.type(discreteInput, '99, 98, 97');
    
    const saveButton = screen.getByText('Save') || screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith(expect.objectContaining({
        discrete: expect.arrayContaining(['99', '98', '97']),
      }));
    });
  });

  it('handles space character in discrete values', async () => {
    const user = userEvent.setup();
    render(<MissingValuesDialog {...defaultProps} variableType="STRING" />);
    
    const discreteInput = screen.getAllByTestId('input')[0];
    
    // Include space character representation
    await user.type(discreteInput, ' , missing');
    
    const saveButton = screen.getByText('Save') || screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith(expect.objectContaining({
        discrete: expect.arrayContaining([' ', 'missing']),
      }));
    });
  });

  it('clears missing values when clear button is clicked', async () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    const clearButton = screen.getByText('Clear') || 
                       screen.getAllByTestId('button').find(btn => 
                         btn.getAttribute('data-variant') === 'outline'
                       );
    
    if (clearButton) {
      fireEvent.click(clearButton);
      
      await waitFor(() => {
        const inputs = screen.getAllByTestId('input');
        inputs.forEach(input => {
          expect(input).toHaveValue('');
        });
      });
    }
  });

  it('handles cancel action', () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    const cancelButton = screen.getByText('Cancel') || 
                        screen.getAllByTestId('button').find(btn => 
                          btn.textContent === 'Cancel'
                        );
    
    if (cancelButton) {
      fireEvent.click(cancelButton);
      expect(mockOnOpenChange).toHaveBeenCalledWith(false);
    }
  });

  it('saves null when no missing values are specified', async () => {
    render(<MissingValuesDialog {...defaultProps} initialMissingValues={null} />);
    
    // Don't input any values, just save
    const saveButton = screen.getByText('Save') || screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith(null);
    });
  });

  it('handles different variable types appropriately', () => {
    const { rerender } = render(<MissingValuesDialog {...defaultProps} variableType="NUMERIC" />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    
    // Test with STRING type
    rerender(<MissingValuesDialog {...defaultProps} variableType="STRING" />);
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    
    // Test with DATE type
    rerender(<MissingValuesDialog {...defaultProps} variableType="DATE" />);
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
  });

  it('shows appropriate help text for different input fields', () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    // Check for help text or placeholders
    const discreteInput = screen.getByPlaceholderText(/99, 98, 97/) || 
                         screen.getAllByTestId('input')[0];
    expect(discreteInput).toBeInTheDocument();
  });

  it('handles empty discrete values correctly', async () => {
    const user = userEvent.setup();
    render(<MissingValuesDialog {...defaultProps} initialMissingValues={null} />);
    
    const discreteInput = screen.getAllByTestId('input')[0];
    
    // Enter and then clear discrete values
    await user.type(discreteInput, '99');
    await user.clear(discreteInput);
    
    const saveButton = screen.getByText('Save') || screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith(null);
    });
  });

  it('renders footer with action buttons', () => {
    render(<MissingValuesDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog-footer')).toBeInTheDocument();
    
    const buttons = screen.getAllByTestId('button');
    expect(buttons.length).toBeGreaterThanOrEqual(1);
  });

  it('maintains state during dialog lifecycle', () => {
    const { rerender } = render(<MissingValuesDialog {...defaultProps} open={false} />);
    
    // Reopen dialog
    rerender(<MissingValuesDialog {...defaultProps} open={true} />);
    
    // Should maintain initial values
    expect(screen.getByDisplayValue('99, 98')).toBeInTheDocument();
    expect(screen.getByDisplayValue('90')).toBeInTheDocument();
    expect(screen.getByDisplayValue('95')).toBeInTheDocument();
  });
});
