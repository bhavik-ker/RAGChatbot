const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const config = {
  // Server configuration
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // OpenAI configuration
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
    embeddingModel: process.env.EMBEDDING_MODEL || 'text-embedding-ada-002',
    temperature: parseFloat(process.env.TEMPERATURE) || 0.7,
    maxTokens: parseInt(process.env.MAX_TOKENS) || 500
  },

  // FAISS configuration
  faiss: {
    indexPath: process.env.FAISS_INDEX_PATH || path.join(__dirname, '../../storage/faiss_index')
  },

  // PDF configuration
  pdf: {
    path: process.env.PDF_PATH || path.join(__dirname, '../../data/philippine_history.pdf')
  },

  // Chunking configuration
  chunking: {
    size: parseInt(process.env.CHUNK_SIZE) || 1000,
    overlap: parseInt(process.env.CHUNK_OVERLAP) || 200
  },

  // Retrieval configuration
  retrieval: {
    topK: parseInt(process.env.TOP_K_RESULTS) || 4
  },

  // RAG configuration (alias for retrieval)
  rag: {
    topK: parseInt(process.env.TOP_K_RESULTS) || 4
  },

  // CORS configuration
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
  }
};

// Validate required configuration
const validateConfig = () => {
  const errors = [];

  if (!config.openai.apiKey) {
    errors.push('OPENAI_API_KEY is required in environment variables');
  }

  if (errors.length > 0) {
    console.error('Configuration errors:');
    errors.forEach(error => console.error(`  - ${error}`));
    // Don't exit in development to allow testing other features
    if (config.nodeEnv === 'production') {
      process.exit(1);
    }
  }
};

validateConfig();

module.exports = config;
