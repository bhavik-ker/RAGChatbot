const express = require('express');
const router = express.Router();
const {
  handleChatQuery,
  initializeSystem,
  getSystemStatus,
} = require('../controllers/chatController');

/**
 * Chat Routes
 * Define API endpoints for the chatbot
 */

// Chat endpoint (Phase 3 - partially implemented)
router.post('/chat', handleChatQuery);

// Initialize system endpoint (Phase 2 - implemented)
router.post('/initialize', initializeSystem);

// System status endpoint
router.get('/status', getSystemStatus);

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
