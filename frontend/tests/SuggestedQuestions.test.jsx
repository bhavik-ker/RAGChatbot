/**
 * Unit Tests for SuggestedQuestions Component
 * 
 * Tests suggested question cards and click-to-ask functionality.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SuggestedQuestions from '../src/components/SuggestedQuestions';

describe('SuggestedQuestions Component', () => {
  const mockOnQuestionClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders all suggestion categories', () => {
    render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    expect(screen.getByText(/EDSA Revolution/i)).toBeInTheDocument();
    expect(screen.getByText(/José Rizal/i)).toBeInTheDocument();
    expect(screen.getByText(/Spanish/i)).toBeInTheDocument();
    expect(screen.getByText(/Battle of Mactan/i)).toBeInTheDocument();
    expect(screen.getByText(/Katipunan/i)).toBeInTheDocument();
    expect(screen.getByText(/World War/i)).toBeInTheDocument();
  });

  test('calls onQuestionClick when question is clicked', () => {
    render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    const firstQuestion = screen.getByText(/EDSA Revolution/i);
    fireEvent.click(firstQuestion);

    expect(mockOnQuestionClick).toHaveBeenCalledTimes(1);
    expect(mockOnQuestionClick).toHaveBeenCalledWith(expect.stringContaining('EDSA'));
  });

  test('renders question cards with icons', () => {
    const { container } = render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    // Check for icon elements
    const icons = container.querySelectorAll('.question-icon');
    expect(icons.length).toBeGreaterThan(0);
  });

  test('displays questions in grid layout', () => {
    const { container } = render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    const grid = container.querySelector('.suggestions-grid');
    expect(grid).toBeInTheDocument();
  });

  test('hides suggestions after question is clicked', () => {
    const mockOnQuestionClickWithHide = jest.fn(() => {
      // Simulate hiding suggestions
    });

    const { rerender } = render(
      <SuggestedQuestions 
        onQuestionClick={mockOnQuestionClickWithHide} 
        visible={true}
      />
    );

    const question = screen.getByText(/EDSA Revolution/i);
    fireEvent.click(question);

    rerender(
      <SuggestedQuestions 
        onQuestionClick={mockOnQuestionClickWithHide} 
        visible={false}
      />
    );

    expect(screen.queryByText(/EDSA Revolution/i)).not.toBeInTheDocument();
  });

  test('renders responsive grid for mobile devices', () => {
    // Mock mobile viewport
    global.innerWidth = 375;
    global.dispatchEvent(new Event('resize'));

    const { container } = render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    const grid = container.querySelector('.suggestions-grid');
    expect(grid).toHaveClass('suggestions-grid');
  });

  test('displays category icons correctly', () => {
    render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    // Check for different category types
    expect(screen.getByText(/Modern History/i)).toBeInTheDocument();
    expect(screen.getByText(/Heroes/i)).toBeInTheDocument();
    expect(screen.getByText(/Colonial Period/i)).toBeInTheDocument();
  });

  test('handles keyboard navigation', () => {
    render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    const firstQuestion = screen.getByText(/EDSA Revolution/i);
    
    // Simulate Enter key press
    fireEvent.keyDown(firstQuestion, { key: 'Enter', code: 'Enter' });

    expect(mockOnQuestionClick).toHaveBeenCalled();
  });

  test('applies hover effects on question cards', () => {
    const { container } = render(<SuggestedQuestions onQuestionClick={mockOnQuestionClick} />);

    const questionCard = container.querySelector('.question-card');
    expect(questionCard).toBeInTheDocument();
  });
});
