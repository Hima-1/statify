import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { ValueLabelsDialog } from '../ValueLabelsDialog';
import type { ValueLabel } from '@/types/Variable';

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
  Button: ({ children, onClick, disabled, ...props }: any) => (
    <button 
      onClick={onClick} 
      disabled={disabled}
      data-testid={props['data-testid'] || 'button'} 
      {...props}
    >
      {children}
    </button>
  ),
}));

jest.mock('@/components/ui/input', () => ({
  Input: ({ value, onChange, placeholder, ...props }: any) => (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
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

jest.mock('@/hooks/useMobile', () => ({
  useMobile: () => ({ isMobile: false }),
}));

jest.mock('@/lib/utils', () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(' '),
}));

describe('ValueLabelsDialog', () => {
  const mockOnOpenChange = jest.fn();
  const mockOnSave = jest.fn();

  const initialValues: ValueLabel[] = [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
  ];

  const defaultProps = {
    open: true,
    onOpenChange: mockOnOpenChange,
    onSave: mockOnSave,
    initialValues,
    variableId: 1,
    variableType: 'NUMERIC',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders when open is true', () => {
    render(<ValueLabelsDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    expect(screen.getByTestId('dialog-content')).toBeInTheDocument();
  });

  it('does not render when open is false', () => {
    render(<ValueLabelsDialog {...defaultProps} open={false} />);
    
    expect(screen.queryByTestId('dialog')).not.toBeInTheDocument();
  });

  it('displays dialog title', () => {
    render(<ValueLabelsDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog-title')).toBeInTheDocument();
  });

  it('initializes with provided initial values', () => {
    render(<ValueLabelsDialog {...defaultProps} />);
    
    expect(screen.getByDisplayValue('1')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Option 1')).toBeInTheDocument();
    expect(screen.getByDisplayValue('2')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Option 2')).toBeInTheDocument();
  });

  it('handles empty initial values', () => {
    render(<ValueLabelsDialog {...defaultProps} initialValues={[]} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    // Should not have any value/label inputs initially
    expect(screen.queryByDisplayValue('1')).not.toBeInTheDocument();
  });

  it('calls onSave with current values when save button is clicked', async () => {
    render(<ValueLabelsDialog {...defaultProps} />);
    
    const saveButton = screen.getByText('Save') || screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith(initialValues);
    });
  });

  it('allows adding new value label pairs', async () => {
    const user = userEvent.setup();
    render(<ValueLabelsDialog {...defaultProps} initialValues={[]} />);
    
    // Find value and label inputs
    const valueInput = screen.getByPlaceholderText('Value') || screen.getAllByTestId('input')[0];
    const labelInput = screen.getByPlaceholderText('Label') || screen.getAllByTestId('input')[1];
    
    // Add new value-label pair
    await user.type(valueInput, '3');
    await user.type(labelInput, 'Option 3');
    
    // Click add button
    const addButton = screen.getByText('Add') || screen.getByTestId('button');
    fireEvent.click(addButton);

    // Check if the value was added
    await waitFor(() => {
      expect(screen.getByDisplayValue('3')).toBeInTheDocument();
      expect(screen.getByDisplayValue('Option 3')).toBeInTheDocument();
    });
  });

  it('allows editing existing value label pairs', async () => {
    const user = userEvent.setup();
    render(<ValueLabelsDialog {...defaultProps} />);
    
    // Find the first value input and edit it
    const valueInputs = screen.getAllByDisplayValue('1');
    if (valueInputs.length > 0) {
      await user.clear(valueInputs[0]);
      await user.type(valueInputs[0], '10');
      
      expect(valueInputs[0]).toHaveValue('10');
    }
  });

  it('allows deleting value label pairs', async () => {
    render(<ValueLabelsDialog {...defaultProps} />);
    
    // Look for delete buttons (might be represented as X buttons or specific delete buttons)
    const deleteButtons = screen.getAllByText('×') || screen.getAllByText('Delete');
    if (deleteButtons.length > 0) {
      fireEvent.click(deleteButtons[0]);
      
      await waitFor(() => {
        // Should have one less pair
        const valueInputs = screen.queryAllByDisplayValue('1');
        expect(valueInputs.length).toBe(0);
      });
    }
  });

  it('validates duplicate values', async () => {
    const user = userEvent.setup();
    render(<ValueLabelsDialog {...defaultProps} />);
    
    // Try to add a duplicate value
    const valueInput = screen.getByPlaceholderText('Value') || screen.getAllByTestId('input')[0];
    const labelInput = screen.getByPlaceholderText('Label') || screen.getAllByTestId('input')[1];
    
    await user.type(valueInput, '1'); // This should duplicate existing value
    await user.type(labelInput, 'Duplicate');
    
    const addButton = screen.getByText('Add') || screen.getByTestId('button');
    fireEvent.click(addButton);

    // Should show error or prevent addition
    await waitFor(() => {
      // Either error message appears or value is not added
      const errorMessage = screen.queryByTestId('alert');
      const duplicateInputs = screen.queryAllByDisplayValue('Duplicate');
      expect(errorMessage || duplicateInputs.length === 0).toBeTruthy();
    });
  });

  it('handles empty value or label validation', async () => {
    const user = userEvent.setup();
    render(<ValueLabelsDialog {...defaultProps} initialValues={[]} />);
    
    // Try to add with empty value
    const labelInput = screen.getByPlaceholderText('Label') || screen.getAllByTestId('input')[1];
    await user.type(labelInput, 'Label only');
    
    const addButton = screen.getByText('Add') || screen.getByTestId('button');
    fireEvent.click(addButton);

    // Should not add or show validation error
    await waitFor(() => {
      const errorMessage = screen.queryByTestId('alert');
      const newInputs = screen.queryAllByDisplayValue('Label only');
      expect(errorMessage || newInputs.length === 0).toBeTruthy();
    });
  });

  it('handles string vs numeric variable types appropriately', () => {
    const { rerender } = render(<ValueLabelsDialog {...defaultProps} variableType="NUMERIC" />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    
    // Test with STRING type
    rerender(<ValueLabelsDialog {...defaultProps} variableType="STRING" />);
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
  });

  it('clears input fields after adding a value', async () => {
    const user = userEvent.setup();
    render(<ValueLabelsDialog {...defaultProps} initialValues={[]} />);
    
    const valueInput = screen.getByPlaceholderText('Value') || screen.getAllByTestId('input')[0];
    const labelInput = screen.getByPlaceholderText('Label') || screen.getAllByTestId('input')[1];
    
    await user.type(valueInput, '3');
    await user.type(labelInput, 'Option 3');
    
    const addButton = screen.getByText('Add') || screen.getByTestId('button');
    fireEvent.click(addButton);

    await waitFor(() => {
      // Input fields should be cleared
      expect(valueInput).toHaveValue('');
      expect(labelInput).toHaveValue('');
    });
  });

  it('handles cancel action', () => {
    render(<ValueLabelsDialog {...defaultProps} />);
    
    const cancelButton = screen.getByText('Cancel') || screen.getAllByTestId('button')[1];
    fireEvent.click(cancelButton);

    expect(mockOnOpenChange).toHaveBeenCalledWith(false);
  });

  it('renders footer with action buttons', () => {
    render(<ValueLabelsDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog-footer')).toBeInTheDocument();
    
    // Should have Save and Cancel buttons
    const buttons = screen.getAllByTestId('button');
    expect(buttons.length).toBeGreaterThanOrEqual(1);
  });

  it('handles undefined variable type gracefully', () => {
    render(<ValueLabelsDialog {...defaultProps} variableType={undefined} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
  });

  it('maintains state when dialog is reopened', () => {
    const { rerender } = render(<ValueLabelsDialog {...defaultProps} open={false} />);
    
    // Reopen dialog
    rerender(<ValueLabelsDialog {...defaultProps} open={true} />);
    
    // Should maintain initial values
    expect(screen.getByDisplayValue('1')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Option 1')).toBeInTheDocument();
  });
});
