const express = require('express');
const cors = require('cors');
const config = require('./config/config');
const { errorHandler } = require('./middleware/errorHandler');
const chatRoutes = require('./routes/chatRoutes');
const logger = require('./utils/logger');

// Initialize Express app
const app = express();

// Middleware
app.use(cors(config.cors));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// API Routes
app.use('/api', chatRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Philippine History RAG Chatbot API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      chat: 'POST /api/chat',
      initialize: 'POST /api/initialize'
    }
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`Environment: ${config.nodeEnv}`);
  logger.info(`API available at http://localhost:${PORT}`);
});

module.exports = app;
