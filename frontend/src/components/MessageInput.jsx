import React, { useState, useRef, useEffect } from 'react';

/**
 * MessageInput Component
 * Enhanced input field with keyboard shortcuts and better UX
 */
const MessageInput = ({ onSendMessage, disabled, placeholder = 'Ask about Philippine History...' }) => {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, [inputValue]);

  // Focus on input when component mounts
  useEffect(() => {
    if (textareaRef.current && !disabled) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (inputValue.trim() && !disabled) {
      onSendMessage(inputValue.trim());
      setInputValue('');
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    // Enter to send (Shift+Enter for new line)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    
    // Escape to clear
    if (e.key === 'Escape') {
      setInputValue('');
      setIsTyping(false);
    }

    // Ctrl/Cmd + L to clear input
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
      e.preventDefault();
      setInputValue('');
      setIsTyping(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    setIsTyping(value.trim().length > 0);
  };

  const fillSuggestion = (text) => {
    if (!disabled) {
      setInputValue(text);
      setIsTyping(true);
      textareaRef.current?.focus();
    }
  };

  const clearInput = () => {
    setInputValue('');
    setIsTyping(false);
    textareaRef.current?.focus();
  };

  return (
    <div className="message-input-container">
      <form onSubmit={handleSubmit} className="message-input-form">
        <div className="input-wrapper">
          <textarea
            ref={textareaRef}
            className={`message-input ${isTyping ? 'typing' : ''}`}
            placeholder={placeholder}
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            rows={1}
            maxLength={1000}
            aria-label="Type your question about Philippine History"
          />
          
          {inputValue && (
            <button
              type="button"
              className="clear-input-button"
              onClick={clearInput}
              title="Clear input (Esc)"
              disabled={disabled}
            >
              ×
            </button>
          )}
        </div>
        
        <button
          type="submit"
          className={`send-button ${inputValue.trim() ? 'active' : ''}`}
          disabled={disabled || !inputValue.trim()}
          title="Send message (Enter)"
        >
          {disabled ? '⏳' : '🚀'}
        </button>
      </form>

      <div className="input-footer">
        <div className="keyboard-hints">
          <small>
            <kbd>Enter</kbd> to send • <kbd>Shift+Enter</kbd> for new line • <kbd>Esc</kbd> to clear
          </small>
        </div>
        
        <div className="character-count">
          <small className={inputValue.length > 800 ? 'warning' : ''}>
            {inputValue.length}/1000
          </small>
        </div>
      </div>

      {!isTyping && (
        <div className="quick-suggestions">
          <small>Quick suggestions:</small>
          <div className="suggestion-chips">
            <button
              className="suggestion-chip"
              onClick={() => fillSuggestion('When did the EDSA People Power Revolution happen?')}
              disabled={disabled}
              title="Click to fill input"
            >
              🗳️ EDSA Revolution
            </button>
            <button
              className="suggestion-chip"
              onClick={() => fillSuggestion('Who is José Rizal and why is he important?')}
              disabled={disabled}
              title="Click to fill input"
            >
              📚 José Rizal
            </button>
            <button
              className="suggestion-chip"
              onClick={() => fillSuggestion('Tell me about the Spanish colonization of the Philippines.')}
              disabled={disabled}
              title="Click to fill input"
            >
              ⛵ Spanish Era
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageInput;
