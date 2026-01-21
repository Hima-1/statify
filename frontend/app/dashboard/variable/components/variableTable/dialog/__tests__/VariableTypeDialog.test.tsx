import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { VariableTypeDialog } from '../VariableTypeDialog';
import type { VariableType } from '@/types/Variable';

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
  Button: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} data-testid={props['data-testid'] || 'button'} {...props}>
      {children}
    </button>
  ),
}));

jest.mock('@/components/ui/input', () => ({
  Input: ({ value, onChange, ...props }: any) => (
    <input
      value={value}
      onChange={onChange}
      data-testid={props['data-testid'] || 'input'}
      {...props}
    />
  ),
}));

jest.mock('@/components/ui/radio-group', () => ({
  RadioGroup: ({ children, value, onValueChange }: any) => (
    <div data-testid="radio-group" data-value={value}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { onValueChange }),
      )}
    </div>
  ),
  RadioGroupItem: ({ value, onValueChange }: any) => (
    <input
      type="radio"
      value={value}
      onChange={() => onValueChange?.(value)}
      data-testid={`radio-${value}`}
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

jest.mock('@/components/ui/select', () => ({
  Select: ({ children, value, onValueChange }: any) => (
    <div data-testid="select" data-value={value}>
      <select onChange={(e) => onValueChange?.(e.target.value)} value={value}>
        {children}
      </select>
    </div>
  ),
  SelectContent: ({ children }: any) => <>{children}</>,
  SelectItem: ({ value, children }: any) => <option value={value}>{children}</option>,
  SelectTrigger: ({ children }: any) => <div data-testid="select-trigger">{children}</div>,
  SelectValue: ({ placeholder }: any) => <span>{placeholder}</span>,
}));

jest.mock('@/components/ui/separator', () => ({
  Separator: () => <hr data-testid="separator" />,
}));

jest.mock('@/hooks/useMobile', () => ({
  useMobile: () => ({ isMobile: false }),
}));

jest.mock('@/lib/utils', () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(' '),
}));

describe('VariableTypeDialog', () => {
  const mockOnOpenChange = jest.fn();
  const mockOnSave = jest.fn();

  const defaultProps = {
    open: true,
    onOpenChange: mockOnOpenChange,
    onSave: mockOnSave,
    initialType: 'NUMERIC' as VariableType,
    initialWidth: 8,
    initialDecimals: 2,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders when open is true', () => {
    render(<VariableTypeDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    expect(screen.getByTestId('dialog-content')).toBeInTheDocument();
  });

  it('does not render when open is false', () => {
    render(<VariableTypeDialog {...defaultProps} open={false} />);
    
    expect(screen.queryByTestId('dialog')).not.toBeInTheDocument();
  });

  it('displays dialog title', () => {
    render(<VariableTypeDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog-title')).toBeInTheDocument();
  });

  it('initializes with provided initial values', () => {
    render(<VariableTypeDialog {...defaultProps} initialWidth={12} initialDecimals={3} />);
    
    // Check if width and decimals inputs have initial values
    const inputs = screen.getAllByTestId('input');
    expect(inputs.some(input => input.getAttribute('value') === '12')).toBeTruthy();
    expect(inputs.some(input => input.getAttribute('value') === '3')).toBeTruthy();
  });

  it('calls onSave with correct parameters when save button is clicked', async () => {
    render(<VariableTypeDialog {...defaultProps} />);
    
    const saveButton = screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith('NUMERIC', 8, 2);
    });
  });

  it('handles type selection change', async () => {
    render(<VariableTypeDialog {...defaultProps} />);
    
    const stringRadio = screen.getByTestId('radio-STRING');
    fireEvent.click(stringRadio);

    // Wait for state update
    await waitFor(() => {
      expect(stringRadio).toBeChecked();
    });
  });

  it('updates width and decimals when type changes to STRING', async () => {
    render(<VariableTypeDialog {...defaultProps} />);
    
    const stringRadio = screen.getByTestId('radio-STRING');
    fireEvent.click(stringRadio);

    // Check if values are updated for STRING type
    await waitFor(() => {
      const inputs = screen.getAllByTestId('input');
      expect(inputs.some(input => input.getAttribute('value') === '8')).toBeTruthy();
      expect(inputs.some(input => input.getAttribute('value') === '0')).toBeTruthy();
    });
  });

  it('allows manual width input change', async () => {
    const user = userEvent.setup();
    render(<VariableTypeDialog {...defaultProps} />);
    
    const widthInput = screen.getAllByTestId('input').find(
      input => input.getAttribute('value') === '8'
    );
    
    if (widthInput) {
      await user.clear(widthInput);
      await user.type(widthInput, '15');
      
      expect(widthInput).toHaveValue('15');
    }
  });

  it('allows manual decimals input change', async () => {
    const user = userEvent.setup();
    render(<VariableTypeDialog {...defaultProps} />);
    
    const decimalsInput = screen.getAllByTestId('input').find(
      input => input.getAttribute('value') === '2'
    );
    
    if (decimalsInput) {
      await user.clear(decimalsInput);
      await user.type(decimalsInput, '4');
      
      expect(decimalsInput).toHaveValue('4');
    }
  });

  it('handles date format selection', () => {
    render(<VariableTypeDialog {...defaultProps} initialType="DATE" />);
    
    const select = screen.getByTestId('select');
    expect(select).toBeInTheDocument();
  });

  it('handles dollar format selection', () => {
    render(<VariableTypeDialog {...defaultProps} initialType="DOLLAR" />);
    
    const select = screen.getByTestId('select');
    expect(select).toBeInTheDocument();
  });

  it('shows appropriate UI elements for different variable types', () => {
    const { rerender } = render(<VariableTypeDialog {...defaultProps} initialType="NUMERIC" />);
    
    // Check for radio group
    expect(screen.getByTestId('radio-group')).toBeInTheDocument();
    
    // Test with DATE type
    rerender(<VariableTypeDialog {...defaultProps} initialType="DATE" />);
    expect(screen.getByTestId('select')).toBeInTheDocument();
    
    // Test with DOLLAR type
    rerender(<VariableTypeDialog {...defaultProps} initialType="DOLLAR" />);
    expect(screen.getByTestId('select')).toBeInTheDocument();
  });

  it('calls onSave with updated values after changes', async () => {
    const user = userEvent.setup();
    render(<VariableTypeDialog {...defaultProps} />);
    
    // Change to STRING type
    const stringRadio = screen.getByTestId('radio-STRING');
    fireEvent.click(stringRadio);
    
    // Modify width
    const widthInput = screen.getAllByTestId('input')[0];
    await user.clear(widthInput);
    await user.type(widthInput, '10');
    
    // Click save
    const saveButton = screen.getByTestId('button');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledWith('STRING', 10, 0);
    });
  });

  it('handles missing initial type gracefully', () => {
    render(<VariableTypeDialog {...defaultProps} initialType={undefined} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
  });

  it('renders footer with action buttons', () => {
    render(<VariableTypeDialog {...defaultProps} />);
    
    expect(screen.getByTestId('dialog-footer')).toBeInTheDocument();
    expect(screen.getByTestId('button')).toBeInTheDocument();
  });
});
