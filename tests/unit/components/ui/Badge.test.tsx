/**
 * Tests for Badge component
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import Badge from '@/components/ui/Badge';

describe('Badge', () => {
  it('should render children text', () => {
    render(<Badge>Math</Badge>);

    expect(screen.getByText('Math')).toBeInTheDocument();
  });

  it('should apply Math subject color (blue)', () => {
    render(<Badge variant="subject">Math</Badge>);

    const badge = screen.getByText('Math');
    expect(badge).toHaveClass('bg-blue-100');
    expect(badge).toHaveClass('text-blue-800');
  });

  it('should apply Science subject color (purple)', () => {
    render(<Badge variant="subject">Science</Badge>);

    const badge = screen.getByText('Science');
    expect(badge).toHaveClass('bg-purple-100');
    expect(badge).toHaveClass('text-purple-800');
  });

  it('should apply Reading subject color (accent)', () => {
    render(<Badge variant="subject">Reading</Badge>);

    const badge = screen.getByText('Reading');
    expect(badge).toHaveClass('bg-accent-100');
    expect(badge).toHaveClass('text-accent-800');
  });

  it('should apply Art subject color (pink)', () => {
    render(<Badge variant="subject">Art</Badge>);

    const badge = screen.getByText('Art');
    expect(badge).toHaveClass('bg-pink-100');
    expect(badge).toHaveClass('text-pink-800');
  });

  it('should apply Easy difficulty color (green)', () => {
    render(<Badge variant="difficulty">Easy</Badge>);

    const badge = screen.getByText('Easy');
    expect(badge).toHaveClass('bg-green-100');
    expect(badge).toHaveClass('text-green-800');
  });

  it('should apply Medium difficulty color (yellow)', () => {
    render(<Badge variant="difficulty">Medium</Badge>);

    const badge = screen.getByText('Medium');
    expect(badge).toHaveClass('bg-yellow-100');
    expect(badge).toHaveClass('text-yellow-800');
  });

  it('should apply Hard difficulty color (red)', () => {
    render(<Badge variant="difficulty">Hard</Badge>);

    const badge = screen.getByText('Hard');
    expect(badge).toHaveClass('bg-red-100');
    expect(badge).toHaveClass('text-red-800');
  });

  it('should apply age variant color (indigo)', () => {
    render(<Badge variant="age">8 years old</Badge>);

    const badge = screen.getByText('8 years old');
    expect(badge).toHaveClass('bg-indigo-100');
    expect(badge).toHaveClass('text-indigo-800');
  });

  it('should use gray color for unknown subject', () => {
    render(<Badge variant="subject">Unknown</Badge>);

    const badge = screen.getByText('Unknown');
    expect(badge).toHaveClass('bg-gray-100');
    expect(badge).toHaveClass('text-gray-800');
  });

  it('should use gray color for unknown difficulty', () => {
    render(<Badge variant="difficulty">Unknown</Badge>);

    const badge = screen.getByText('Unknown');
    expect(badge).toHaveClass('bg-gray-100');
    expect(badge).toHaveClass('text-gray-800');
  });

  it('should apply base badge styles', () => {
    render(<Badge>Badge</Badge>);

    const badge = screen.getByText('Badge');
    expect(badge).toHaveClass('inline-flex');
    expect(badge).toHaveClass('items-center');
    expect(badge).toHaveClass('px-2.5');
    expect(badge).toHaveClass('py-0.5');
    expect(badge).toHaveClass('rounded-full');
    expect(badge).toHaveClass('text-xs');
    expect(badge).toHaveClass('font-medium');
  });

  it('should apply custom className', () => {
    render(<Badge className="custom-class">Badge</Badge>);

    const badge = screen.getByText('Badge');
    expect(badge).toHaveClass('custom-class');
  });

  it('should use subject variant as default', () => {
    render(<Badge>Math</Badge>);

    const badge = screen.getByText('Math');
    expect(badge).toHaveClass('bg-blue-100');
    expect(badge).toHaveClass('text-blue-800');
  });

  it('should render with multiple children elements', () => {
    render(
      <Badge>
        <span>Icon</span>
        <span>Text</span>
      </Badge>
    );

    expect(screen.getByText('Icon')).toBeInTheDocument();
    expect(screen.getByText('Text')).toBeInTheDocument();
  });

  it('should accept all subjects', () => {
    const subjects = ['Math', 'Science', 'Reading', 'Art'];

    subjects.forEach((subject) => {
      const { unmount } = render(<Badge variant="subject">{subject}</Badge>);

      expect(screen.getByText(subject)).toBeInTheDocument();
      unmount();
    });
  });

  it('should handle numeric content', () => {
    render(<Badge variant="difficulty">5</Badge>);

    expect(screen.getByText('5')).toBeInTheDocument();
  });
});
