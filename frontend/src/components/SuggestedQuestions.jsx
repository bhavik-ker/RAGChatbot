import React from 'react';

/**
 * SuggestedQuestions Component
 * Displays clickable suggested questions to help users get started
 */
const SuggestedQuestions = ({ onQuestionClick, disabled = false }) => {
  const suggestedQuestions = [
    {
      id: 1,
      question: "When did the EDSA People Power Revolution happen?",
      category: "Modern History",
      icon: "🗳️"
    },
    {
      id: 2,
      question: "Who is José Rizal and why is he important?",
      category: "Heroes",
      icon: "📚"
    },
    {
      id: 3,
      question: "Tell me about the Spanish colonization of the Philippines.",
      category: "Colonial Period",
      icon: "⛵"
    },
    {
      id: 4,
      question: "What happened during the Battle of Mactan?",
      category: "Pre-Colonial",
      icon: "⚔️"
    },
    {
      id: 5,
      question: "Explain the significance of the Katipunan.",
      category: "Revolution",
      icon: "🔥"
    },
    {
      id: 6,
      question: "How did World War II affect the Philippines?",
      category: "World Wars",
      icon: "🌍"
    }
  ];

  const handleQuestionClick = (question) => {
    if (!disabled && onQuestionClick) {
      onQuestionClick(question);
    }
  };

  return (
    <div className="suggested-questions">
      <div className="suggestions-header">
        <h3>💡 Suggested Questions</h3>
        <p>Click any question below to get started, or type your own!</p>
      </div>
      
      <div className="questions-grid">
        {suggestedQuestions.map((item) => (
          <button
            key={item.id}
            className={`question-card ${disabled ? 'disabled' : ''}`}
            onClick={() => handleQuestionClick(item.question)}
            disabled={disabled}
            title={`Click to ask: ${item.question}`}
          >
            <div className="question-icon">{item.icon}</div>
            <div className="question-content">
              <div className="question-category">{item.category}</div>
              <div className="question-text">{item.question}</div>
            </div>
            <div className="question-action">
              <span className="ask-arrow">→</span>
            </div>
          </button>
        ))}
      </div>
      
      <div className="suggestions-footer">
        <small>
          💭 These are just examples! You can ask any question about Philippine History.
        </small>
      </div>
    </div>
  );
};

export default SuggestedQuestions;