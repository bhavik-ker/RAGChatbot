import axios from 'axios';

// Get API URL from environment or use default
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

/**
 * API Service
 * Handles all API calls to the backend
 */
const apiService = {
  /**
   * Send a chat query to the backend
   * @param {string} query - User query
   * @param {string} conversationId - Optional conversation ID
   * @param {Array} conversationHistory - Optional conversation history
   * @param {number} topK - Number of chunks to retrieve
   * @returns {Promise<Object>} Response from backend
   */
  sendChatQuery: async (query, conversationId = null, conversationHistory = [], topK = 4) => {
    try {
      const payload = {
        query,
        topK,
      };

      // Add optional parameters if provided
      if (conversationId) {
        payload.conversationId = conversationId;
      }

      if (conversationHistory && conversationHistory.length > 0) {
        // Limit conversation history to last 10 exchanges to avoid token limits
        const limitedHistory = conversationHistory.slice(-10);
        payload.conversationHistory = limitedHistory;
      }

      const response = await apiClient.post('/api/chat', payload);
      return response.data;
    } catch (error) {
      console.error('Error sending chat query:', error);
      throw error;
    }
  },

  /**
   * Check API health
   * @returns {Promise<Object>} Health status
   */
  checkHealth: async () => {
    try {
      const response = await apiClient.get('/api/health');
      return response.data;
    } catch (error) {
      console.error('Error checking health:', error);
      throw error;
    }
  },

  /**
   * Initialize the RAG system
   * @returns {Promise<Object>} Initialization result
   */
  initializeSystem: async () => {
    try {
      const response = await apiClient.post('/api/initialize');
      return response.data;
    } catch (error) {
      console.error('Error initializing system:', error);
      throw error;
    }
  },
};

export default apiService;
