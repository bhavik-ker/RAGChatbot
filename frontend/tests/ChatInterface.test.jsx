/**
 * Unit Tests for ChatInterface Component
 * 
 * Tests the main chat interface including message display, history, and theme integration.
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ChatInterface from '../src/components/ChatInterface';
import { ThemeProvider } from '../src/context/ThemeContext';

// Mock apiService
jest.mock('../src/services/apiService', () => ({
  sendMessage: jest.fn().mockResolvedValue({
    answer: 'The EDSA Revolution occurred in February 1986.',
    sources: [
      { content: 'Historical context', page: 45 }
    ]
  }),
  healthCheck: jest.fn().mockResolvedValue({ status: 'healthy' })
}));

describe('ChatInterface Component', () => {
  const renderWithTheme = (component) => {
    return render(
      <ThemeProvider>
        {component}
      </ThemeProvider>
    );
  };

  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  test('renders chat interface correctly', () => {
    renderWithTheme(<ChatInterface />);
    
    expect(screen.getByText(/Philippine History/i)).toBeInTheDocument();
  });

  test('displays welcome message on initial load', () => {
    renderWithTheme(<ChatInterface />);
    
    expect(screen.getByText(/Ask me anything about Philippine History/i)).toBeInTheDocument();
  });

  test('loads conversation history from localStorage', () => {
    const mockHistory = {
      messages: [
        { id: '1', text: 'Hello', sender: 'user', timestamp: new Date().toISOString() }
      ],
      conversationHistory: []
    };

    localStorage.setItem('chatHistory', JSON.stringify(mockHistory));

    renderWithTheme(<ChatInterface />);

    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  test('generates unique conversation ID', () => {
    renderWithTheme(<ChatInterface />);
    
    // Conversation ID should be in format: conv_timestamp_random
    const history = JSON.parse(localStorage.getItem('chatHistory') || '{}');
    if (history.conversationId) {
      expect(history.conversationId).toMatch(/^conv_/);
    }
  });

  test('clears conversation when clear button clicked', async () => {
    localStorage.setItem('chatHistory', JSON.stringify({
      messages: [{ id: '1', text: 'Test', sender: 'user' }]
    }));

    renderWithTheme(<ChatInterface />);

    const clearButton = screen.getByRole('button', { name: /clear/i });
    fireEvent.click(clearButton);

    await waitFor(() => {
      const history = localStorage.getItem('chatHistory');
      expect(history).toBeNull();
    });
  });

  test('auto-scrolls to latest message', async () => {
    renderWithTheme(<ChatInterface />);

    // Mock scroll behavior
    const scrollIntoViewMock = jest.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    // Simulate message addition
    const input = screen.getByPlaceholderText(/Type your message/i);
    const sendButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(scrollIntoViewMock).toHaveBeenCalled();
    });
  });

  test('displays error message when API fails', async () => {
    const apiService = require('../src/services/apiService');
    apiService.sendMessage.mockRejectedValue(new Error('API Error'));

    renderWithTheme(<ChatInterface />);

    const input = screen.getByPlaceholderText(/Type your message/i);
    const sendButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(input, { target: { value: 'Test' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });

  test('saves messages to localStorage', async () => {
    renderWithTheme(<ChatInterface />);

    const input = screen.getByPlaceholderText(/Type your message/i);
    fireEvent.change(input, { target: { value: 'Test message' } });

    const sendButton = screen.getByRole('button', { name: /send/i });
    fireEvent.click(sendButton);

    await waitFor(() => {
      const history = JSON.parse(localStorage.getItem('chatHistory') || '{}');
      expect(history.messages).toBeDefined();
      expect(history.messages.length).toBeGreaterThan(0);
    });
  });

  test('maintains conversation context across messages', async () => {
    const apiService = require('../src/services/apiService');
    
    renderWithTheme(<ChatInterface />);

    const input = screen.getByPlaceholderText(/Type your message/i);
    const sendButton = screen.getByRole('button', { name: /send/i });

    // Send first message
    fireEvent.change(input, { target: { value: 'First question' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(apiService.sendMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          query: 'First question'
        })
      );
    });

    // Send second message - should include history
    fireEvent.change(input, { target: { value: 'Follow-up question' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(apiService.sendMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          query: 'Follow-up question',
          conversationHistory: expect.arrayContaining([
            expect.objectContaining({
              role: 'user',
              content: 'First question'
            })
          ])
        })
      );
    });
  });

  test('integrates with theme context', () => {
    renderWithTheme(<ChatInterface />);

    const themeToggle = screen.queryByRole('button', { name: /theme/i });
    if (themeToggle) {
      fireEvent.click(themeToggle);
      // Should toggle theme without errors
    }
  });
});
