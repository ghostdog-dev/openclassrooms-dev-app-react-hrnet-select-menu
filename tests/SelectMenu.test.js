import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SelectMenu from '../src/components/SelectMenu';

describe('SelectMenu', () => {
  const mockOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' }
  ];

  test('renders with placeholder', () => {
    render(<SelectMenu options={mockOptions} placeholder="Select an option" />);
    expect(screen.getByText('Select an option')).toBeInTheDocument();
  });

  test('opens dropdown when clicked', () => {
    render(<SelectMenu options={mockOptions} />);
    const trigger = screen.getByRole('button');
    fireEvent.click(trigger);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  test('displays options when opened', () => {
    render(<SelectMenu options={mockOptions} />);
    const trigger = screen.getByRole('button');
    fireEvent.click(trigger);
    
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  test('selects option when clicked', () => {
    const mockOnChange = jest.fn();
    render(
      <SelectMenu 
        options={mockOptions} 
        onChange={mockOnChange}
        name="test-select"
      />
    );
    
    const trigger = screen.getByRole('button');
    fireEvent.click(trigger);
    
    const option = screen.getByText('Option 1');
    fireEvent.click(option);
    
    expect(mockOnChange).toHaveBeenCalledWith({
      target: { value: 'option1', name: 'test-select' }
    });
  });

  test('handles keyboard navigation', () => {
    render(<SelectMenu options={mockOptions} />);
    const trigger = screen.getByRole('button');
    
    // Open with Enter
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    
    // Navigate with arrow down
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(screen.getByText('Option 1')).toHaveClass('highlight');
    
    // Select with Enter
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  test('closes on Escape key', () => {
    render(<SelectMenu options={mockOptions} />);
    const trigger = screen.getByRole('button');
    
    fireEvent.click(trigger);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  test('shows selected value', () => {
    render(
      <SelectMenu 
        options={mockOptions} 
        value="option2"
      />
    );
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  test('supports controlled mode', () => {
    const mockOnChange = jest.fn();
    render(
      <SelectMenu 
        options={mockOptions} 
        value="option1"
        onChange={mockOnChange}
      />
    );
    
    expect(screen.getByText('Option 1')).toBeInTheDocument();
  });
});
