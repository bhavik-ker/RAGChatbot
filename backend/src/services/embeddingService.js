/**
 * Embedding Service
 * Handles text embedding generation using OpenAI
 */

const { OpenAIEmbeddings } = require('@langchain/openai');
const logger = require('../utils/logger');
const config = require('../config/config');

class EmbeddingService {
  constructor() {
    this.embeddings = null;
    this.isInitialized = false;
  }

  /**
   * Initialize OpenAI embeddings
   */
  initialize() {
    if (this.isInitialized) {
      return;
    }

    try {
      this.embeddings = new OpenAIEmbeddings({
        openAIApiKey: config.openai.apiKey,
        modelName: config.openai.embeddingModel,
      });
      
      this.isInitialized = true;
      logger.info('Embedding service initialized', {
        model: config.openai.embeddingModel,
      });
    } catch (error) {
      logger.error('Failed to initialize embedding service', {
        error: error.message,
      });
      throw new Error(`Embedding service initialization failed: ${error.message}`);
    }
  }

  /**
   * Generate embeddings for text chunks
   * @param {Array<string>} texts - Array of text chunks
   * @returns {Promise<Array<Array<number>>>} Array of embeddings
   */
  async generateEmbeddings(texts) {
    try {
      if (!this.isInitialized) {
        this.initialize();
      }

      if (!Array.isArray(texts) || texts.length === 0) {
        throw new Error('Invalid input: texts must be a non-empty array');
      }

      logger.info('Generating embeddings', { count: texts.length });

      // Generate embeddings for all texts
      const embeddings = await this.embeddings.embedDocuments(texts);

      logger.info('Embeddings generated successfully', {
        count: embeddings.length,
        dimensions: embeddings[0]?.length || 0,
      });

      return embeddings;
    } catch (error) {
      logger.error('Failed to generate embeddings', {
        error: error.message,
        textCount: texts?.length,
      });
      throw new Error(`Embedding generation failed: ${error.message}`);
    }
  }

  /**
   * Generate embedding for a single query
   * @param {string} query - Query text
   * @returns {Promise<Array<number>>} Query embedding
   */
  async generateQueryEmbedding(query) {
    try {
      if (!this.isInitialized) {
        this.initialize();
      }

      if (!query || typeof query !== 'string') {
        throw new Error('Invalid input: query must be a non-empty string');
      }

      logger.info('Generating query embedding', {
        queryLength: query.length,
      });

      // Generate embedding for single query
      const embedding = await this.embeddings.embedQuery(query);

      logger.info('Query embedding generated', {
        dimensions: embedding.length,
      });

      return embedding;
    } catch (error) {
      logger.error('Failed to generate query embedding', {
        error: error.message,
      });
      throw new Error(`Query embedding generation failed: ${error.message}`);
    }
  }

  /**
   * Generate embeddings in batches to avoid rate limits
   * @param {Array<string>} texts - Array of text chunks
   * @param {number} batchSize - Size of each batch
   * @returns {Promise<Array<Array<number>>>} Array of embeddings
   */
  async generateEmbeddingsBatch(texts, batchSize = 100) {
    try {
      if (!this.isInitialized) {
        this.initialize();
      }

      logger.info('Generating embeddings in batches', {
        totalTexts: texts.length,
        batchSize,
      });

      const allEmbeddings = [];
      
      for (let i = 0; i < texts.length; i += batchSize) {
        const batch = texts.slice(i, i + batchSize);
        logger.debug(`Processing batch ${Math.floor(i / batchSize) + 1}`, {
          batchSize: batch.length,
        });
        
        const batchEmbeddings = await this.generateEmbeddings(batch);
        allEmbeddings.push(...batchEmbeddings);
        
        // Small delay to avoid rate limits
        if (i + batchSize < texts.length) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }

      logger.info('Batch embedding generation completed', {
        totalEmbeddings: allEmbeddings.length,
      });

      return allEmbeddings;
    } catch (error) {
      logger.error('Batch embedding generation failed', {
        error: error.message,
      });
      throw error;
    }
  }
}

module.exports = new EmbeddingService();
