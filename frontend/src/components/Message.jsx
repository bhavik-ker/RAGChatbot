import React from 'react';

/**
 * Message Component
 * Displays a single message bubble
 */
const Message = ({ message }) => {
  const { text, sender, timestamp, sources } = message;

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`message ${sender}`}>
      <div className="message-content">
        <div className="message-text">{text}</div>

        {sources && sources.length > 0 && (
          <div className="message-sources">
            <details>
              <summary>📚 Sources ({sources.length})</summary>
              <ul>
                {sources.map((source, index) => (
                  <li key={source.id || index}>
                    <strong>Page {source.page}:</strong>
                    <br />
                    <small>{source.excerpt || source.content?.substring(0, 200) || 'No excerpt available'}</small>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        )}

        <div className="message-timestamp">{formatTime(timestamp)}</div>
      </div>
    </div>
  );
};

export default Message;
