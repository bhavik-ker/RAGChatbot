import React, { useState, useEffect, useCallback } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import SuggestedQuestions from './SuggestedQuestions';
import ThemeToggle from './ThemeToggle';
import apiService from '../services/apiService';

/**
 * ChatInterface Component
 * Main container for the chat application with conversation history
 */
const ChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);

  // Generate conversation ID on mount
  useEffect(() => {
    const newConversationId = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setConversationId(newConversationId);
    checkBackendConnection();
  }, []);

  // Load conversation history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('chatHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setMessages(parsed.messages || []);
        setConversationHistory(parsed.conversationHistory || []);
        setShowSuggestions(parsed.messages?.length === 0);
      } catch (error) {
        console.error('Error loading chat history:', error);
      }
    }
  }, []);

  // Save conversation history to localStorage whenever it changes
  useEffect(() => {
    if (messages.length > 0 || conversationHistory.length > 0) {
      const historyData = {
        messages,
        conversationHistory,
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem('chatHistory', JSON.stringify(historyData));
    }
  }, [messages, conversationHistory]);

  const checkBackendConnection = async () => {
    try {
      await apiService.checkHealth();
      setIsConnected(true);
      
      // Only add welcome message if no existing messages
      if (messages.length === 0) {
        const welcomeMessage = {
          id: 'welcome_' + Date.now(),
          text: 'Hello! I\'m your Philippine History assistant. Ask me anything about Philippine History, or choose from the suggested questions below!',
          sender: 'bot',
          timestamp: new Date().toISOString(),
        };
        setMessages([welcomeMessage]);
      }
    } catch (error) {
      setIsConnected(false);
      setError('Unable to connect to backend. Please make sure the server is running.');
    }
  };

  const clearConversation = useCallback(() => {
    setMessages([]);
    setConversationHistory([]);
    setShowSuggestions(true);
    localStorage.removeItem('chatHistory');
    
    // Add new welcome message
    const welcomeMessage = {
      id: 'welcome_' + Date.now(),
      text: 'Hello! I\'m your Philippine History assistant. Ask me anything about Philippine History!',
      sender: 'bot',
      timestamp: new Date().toISOString(),
    };
    setMessages([welcomeMessage]);
    
    // Generate new conversation ID
    const newConversationId = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setConversationId(newConversationId);
  }, []);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // Hide suggestions after first message
    setShowSuggestions(false);

    // Add user message
    const userMessage = {
      id: 'user_' + Date.now(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    // Add user message to conversation history
    const userHistoryEntry = {
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };

    setConversationHistory((prev) => [...prev, userHistoryEntry]);

    try {
      // Send to backend with conversation context
      const response = await apiService.sendChatQuery(
        text.trim(),
        conversationId,
        conversationHistory
      );

      // Add bot response
      const botMessage = {
        id: 'bot_' + Date.now(),
        text: response.data?.answer || 'I apologize, but I encountered an issue processing your request.',
        sender: 'bot',
        timestamp: new Date().toISOString(),
        sources: response.data?.sources || [],
        metadata: response.data?.metadata || {},
      };

      setMessages((prev) => [...prev, botMessage]);

      // Add bot response to conversation history
      const botHistoryEntry = {
        role: 'assistant',
        content: response.data?.answer || 'Error processing request',
        timestamp: new Date().toISOString(),
        sources: response.data?.sources || [],
      };

      setConversationHistory((prev) => [...prev, botHistoryEntry]);

    } catch (error) {
      console.error('Chat error:', error);
      
      let errorText = 'Sorry, I encountered an error processing your request.';
      
      if (error.response?.status === 400) {
        errorText = 'Please make sure the system is initialized. Try refreshing the page.';
      } else if (error.response?.status === 429) {
        errorText = 'Too many requests. Please wait a moment before trying again.';
      } else if (error.response?.status >= 500) {
        errorText = 'Server error. Please try again later.';
      } else if (!navigator.onLine) {
        errorText = 'No internet connection. Please check your network.';
      }

      setError(errorText);
      
      const errorMessage = {
        id: 'error_' + Date.now(),
        text: errorText,
        sender: 'bot',
        timestamp: new Date().toISOString(),
        isError: true,
      };
      
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestedQuestion = (question) => {
    handleSendMessage(question);
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h1>🇵🇭 Philippine History RAG Chatbot</h1>
        <div className="header-actions">
          <ThemeToggle />
          <div className="connection-status">
            <span className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
              {isConnected ? '● Connected' : '● Disconnected'}
            </span>
          </div>
          <button 
            className="clear-button" 
            onClick={clearConversation}
            title="Clear conversation"
            disabled={isLoading}
          >
            🗑️ Clear
          </button>
        </div>
      </div>

      <MessageList messages={messages} isLoading={isLoading} />

      {showSuggestions && (
        <SuggestedQuestions 
          onQuestionClick={handleSuggestedQuestion}
          disabled={!isConnected || isLoading}
        />
      )}

      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={() => setError(null)} className="close-error">×</button>
        </div>
      )}

      <MessageInput 
        onSendMessage={handleSendMessage} 
        disabled={!isConnected || isLoading}
        placeholder={isLoading ? "Thinking..." : "Ask about Philippine History..."}
      />
      
      {conversationHistory.length > 0 && (
        <div className="conversation-info">
          <small>
            Conversation ID: {conversationId} | 
            Messages: {conversationHistory.length} | 
            <button onClick={clearConversation} className="link-button">Start New</button>
          </small>
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
