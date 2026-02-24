/**
 * Tests for Button component
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '@/components/ui/Button';

describe('Button', () => {
  it('should render with children text', () => {
    render(<Button>Click me</Button>);

    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should apply primary variant classes', () => {
    render(<Button variant="primary">Primary</Button>);

    const button = screen.getByText('Primary');
    expect(button).toHaveClass('bg-blue-600');
    expect(button).toHaveClass('text-white');
  });

  it('should apply secondary variant classes', () => {
    render(<Button variant="secondary">Secondary</Button>);

    const button = screen.getByText('Secondary');
    expect(button).toHaveClass('bg-purple-600');
    expect(button).toHaveClass('text-white');
  });

  it('should apply outline variant classes', () => {
    render(<Button variant="outline">Outline</Button>);

    const button = screen.getByText('Outline');
    expect(button).toHaveClass('border-2');
    expect(button).toHaveClass('border-blue-600');
  });

  it('should apply ghost variant classes', () => {
    render(<Button variant="ghost">Ghost</Button>);

    const button = screen.getByText('Ghost');
    expect(button).toHaveClass('text-gray-700');
  });

  it('should apply size classes', () => {
    const { rerender } = render(<Button size="sm">Small</Button>);

    expect(screen.getByText('Small')).toHaveClass('px-3');
    expect(screen.getByText('Small')).toHaveClass('py-1.5');

    rerender(<Button size="md">Medium</Button>);
    expect(screen.getByText('Medium')).toHaveClass('px-4');
    expect(screen.getByText('Medium')).toHaveClass('py-2');

    rerender(<Button size="lg">Large</Button>);
    expect(screen.getByText('Large')).toHaveClass('px-6');
    expect(screen.getByText('Large')).toHaveClass('py-3');
  });

  it('should show loading spinner when loading=true', () => {
    render(<Button loading={true}>Loading</Button>);

    const spinner = screen.getByText('⚙️');
    expect(spinner).toBeInTheDocument();
  });

  it('should be disabled when disabled=true', () => {
    render(<Button disabled={true}>Disabled</Button>);

    const button = screen.getByText('Disabled') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });

  it('should be disabled when loading=true', () => {
    render(<Button loading={true}>Loading</Button>);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('should call onClick handler', () => {
    const handleClick = jest.fn();

    render(<Button onClick={handleClick}>Click me</Button>);

    const button = screen.getByText('Click me');
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should not call onClick when disabled', () => {
    const handleClick = jest.fn();

    render(
      <Button onClick={handleClick} disabled={true}>
        Click me
      </Button>
    );

    const button = screen.getByText('Click me');
    fireEvent.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('should apply custom className', () => {
    render(<Button className="custom-class">Custom</Button>);

    const button = screen.getByText('Custom');
    expect(button).toHaveClass('custom-class');
  });

  it('should use primary variant as default', () => {
    render(<Button>Default</Button>);

    const button = screen.getByText('Default');
    expect(button).toHaveClass('bg-blue-600');
  });

  it('should use md size as default', () => {
    render(<Button>Default</Button>);

    const button = screen.getByText('Default');
    expect(button).toHaveClass('px-4');
    expect(button).toHaveClass('py-2');
  });

  it('should render with multiple children elements', () => {
    render(
      <Button>
        <span>Icon</span>
        <span>Text</span>
      </Button>
    );

    expect(screen.getByText('Icon')).toBeInTheDocument();
    expect(screen.getByText('Text')).toBeInTheDocument();
  });

  it('should have flex layout', () => {
    render(<Button>Button</Button>);

    const button = screen.getByText('Button');
    expect(button).toHaveClass('flex');
    expect(button).toHaveClass('items-center');
    expect(button).toHaveClass('justify-center');
  });

  it('should apply transition classes', () => {
    render(<Button>Button</Button>);

    const button = screen.getByText('Button');
    expect(button).toHaveClass('transition-colors');
    expect(button).toHaveClass('duration-200');
  });
});
