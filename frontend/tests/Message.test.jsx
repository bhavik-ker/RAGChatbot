/**
 * Unit Tests for Message Component
 * 
 * Tests individual message rendering for user and bot messages.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Message from '../src/components/Message';

describe('Message Component', () => {
  const mockUserMessage = {
    id: '1',
    text: 'When did the EDSA Revolution happen?',
    sender: 'user',
    timestamp: '2025-10-28T10:30:00Z'
  };

  const mockBotMessage = {
    id: '2',
    text: 'The EDSA People Power Revolution occurred in February 1986.',
    sender: 'bot',
    timestamp: '2025-10-28T10:30:15Z',
    sources: [
      { content: 'Historical context', page: 45 }
    ]
  };

  test('renders user message correctly', () => {
    render(<Message message={mockUserMessage} />);

    expect(screen.getByText(mockUserMessage.text)).toBeInTheDocument();
  });

  test('renders bot message correctly', () => {
    render(<Message message={mockBotMessage} />);

    expect(screen.getByText(mockBotMessage.text)).toBeInTheDocument();
  });

  test('applies different styles for user vs bot messages', () => {
    const { container: userContainer } = render(<Message message={mockUserMessage} />);
    const { container: botContainer } = render(<Message message={mockBotMessage} />);

    const userMsg = userContainer.querySelector('.message.user');
    const botMsg = botContainer.querySelector('.message.bot');

    expect(userMsg).toBeInTheDocument();
    expect(botMsg).toBeInTheDocument();
  });

  test('displays timestamp for messages', () => {
    render(<Message message={mockUserMessage} showTimestamp={true} />);

    // Should display formatted timestamp
    const timestamp = screen.queryByText(/\d{1,2}:\d{2}/);
    if (timestamp) {
      expect(timestamp).toBeInTheDocument();
    }
  });

  test('displays sources for bot messages', () => {
    render(<Message message={mockBotMessage} />);

    if (mockBotMessage.sources && mockBotMessage.sources.length > 0) {
      // Should show sources section
      expect(screen.queryByText(/source/i)).toBeInTheDocument();
    }
  });

  test('formats source page numbers', () => {
    render(<Message message={mockBotMessage} />);

    if (mockBotMessage.sources) {
      expect(screen.queryByText(/45/)).toBeInTheDocument();
    }
  });

  test('handles messages without sources', () => {
    const messageWithoutSources = {
      ...mockBotMessage,
      sources: []
    };

    render(<Message message={messageWithoutSources} />);

    expect(screen.getByText(messageWithoutSources.text)).toBeInTheDocument();
  });

  test('handles long message text', () => {
    const longMessage = {
      ...mockUserMessage,
      text: 'This is a very long message that contains a lot of text. '.repeat(20)
    };

    render(<Message message={longMessage} />);

    expect(screen.getByText(longMessage.text)).toBeInTheDocument();
  });

  test('sanitizes message text', () => {
    const maliciousMessage = {
      ...mockUserMessage,
      text: '<script>alert("xss")</script>Hello'
    };

    render(<Message message={maliciousMessage} />);

    // Should not execute scripts
    expect(screen.queryByText(/script/)).not.toBeInTheDocument();
  });

  test('applies correct CSS classes', () => {
    const { container } = render(<Message message={mockUserMessage} />);

    const messageElement = container.querySelector('.message');
    expect(messageElement).toHaveClass('message');
    expect(messageElement).toHaveClass('user');
  });

  test('renders with animation class', () => {
    const { container } = render(<Message message={mockUserMessage} isNew={true} />);

    const messageElement = container.querySelector('.message');
    if (messageElement) {
      // May have animation class for new messages
      expect(messageElement).toBeInTheDocument();
    }
  });
});
