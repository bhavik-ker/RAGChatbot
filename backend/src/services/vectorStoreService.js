/**
 * Vector Store Service
 * Handles FAISS vector store operations
 */

const { FaissStore } = require('@langchain/community/vectorstores/faiss');
const { OpenAIEmbeddings } = require('@langchain/openai');
const fs = require('fs').promises;
const path = require('path');
const logger = require('../utils/logger');
const config = require('../config/config');

class VectorStoreService {
  constructor() {
    this.vectorStore = null;
    this.embeddings = null;
    this.isInitialized = false;
    this.indexPath = config.faiss.indexPath;
  }

  /**
   * Initialize embeddings and vector store
   * @returns {Promise<void>}
   */
  async initialize() {
    try {
      if (this.isInitialized) {
        logger.info('Vector store already initialized');
        return;
      }

      // Initialize embeddings
      this.embeddings = new OpenAIEmbeddings({
        openAIApiKey: config.openai.apiKey,
        modelName: config.openai.embeddingModel,
      });

      logger.info('Vector store initialized', {
        indexPath: this.indexPath,
      });

      this.isInitialized = true;
    } catch (error) {
      logger.error('Failed to initialize vector store', {
        error: error.message,
      });
      throw new Error(`Vector store initialization failed: ${error.message}`);
    }
  }

  /**
   * Create vector store from documents
   * @param {Array<Object>} documents - Documents with content and metadata
   * @returns {Promise<void>}
   */
  async createFromDocuments(documents) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      logger.info('Creating vector store from documents', {
        documentCount: documents.length,
      });

      // Extract texts and metadata
      const texts = documents.map(doc => doc.content);
      const metadatas = documents.map(doc => doc.metadata);

      // Create FAISS store
      this.vectorStore = await FaissStore.fromTexts(
        texts,
        metadatas,
        this.embeddings
      );

      logger.info('Vector store created successfully', {
        documentCount: documents.length,
      });
    } catch (error) {
      logger.error('Failed to create vector store', {
        error: error.message,
      });
      throw new Error(`Vector store creation failed: ${error.message}`);
    }
  }

  /**
   * Add documents to existing FAISS index
   * @param {Array<Object>} documents - Documents with content and metadata
   * @returns {Promise<void>}
   */
  async addDocuments(documents) {
    try {
      if (!this.vectorStore) {
        throw new Error('Vector store not initialized. Create it first.');
      }

      logger.info('Adding documents to vector store', {
        documentCount: documents.length,
      });

      // Extract texts and metadata
      const texts = documents.map(doc => doc.content);
      const metadatas = documents.map(doc => doc.metadata);

      // Add to vector store
      await this.vectorStore.addDocuments(
        texts.map((text, i) => ({
          pageContent: text,
          metadata: metadatas[i],
        }))
      );

      logger.info('Documents added successfully', {
        documentCount: documents.length,
      });
    } catch (error) {
      logger.error('Failed to add documents', {
        error: error.message,
      });
      throw new Error(`Adding documents failed: ${error.message}`);
    }
  }

  /**
   * Search for similar documents using query text
   * @param {string} query - Query text
   * @param {number} k - Number of results to return
   * @returns {Promise<Array<Object>>} Similar documents
   */
  async similaritySearch(query, k = null) {
    try {
      if (!this.vectorStore) {
        throw new Error('Vector store not initialized or loaded');
      }

      const topK = k || config.retrieval.topK;

      logger.info('Performing similarity search', {
        queryLength: query.length,
        topK,
      });

      // Perform similarity search
      const results = await this.vectorStore.similaritySearch(query, topK);

      // Format results
      const formattedResults = results.map((doc, index) => ({
        content: doc.pageContent,
        metadata: doc.metadata,
        score: index, // FAISS returns results in order of similarity
      }));

      logger.info('Similarity search completed', {
        resultsCount: formattedResults.length,
      });

      return formattedResults;
    } catch (error) {
      logger.error('Similarity search failed', {
        error: error.message,
      });
      throw new Error(`Similarity search failed: ${error.message}`);
    }
  }

  /**
   * Save FAISS index to disk
   * @param {string} directory - Directory to save index
   * @returns {Promise<void>}
   */
  async save(directory = null) {
    try {
      if (!this.vectorStore) {
        throw new Error('No vector store to save');
      }

      const saveDir = directory || this.indexPath;

      logger.info('Saving vector store', { directory: saveDir });

      // Create directory if it doesn't exist
      await fs.mkdir(saveDir, { recursive: true });

      // Save FAISS index
      await this.vectorStore.save(saveDir);

      logger.info('Vector store saved successfully', {
        directory: saveDir,
      });
    } catch (error) {
      logger.error('Failed to save vector store', {
        error: error.message,
      });
      throw new Error(`Saving vector store failed: ${error.message}`);
    }
  }

  /**
   * Load FAISS index from disk
   * @param {string} directory - Directory to load index from
   * @returns {Promise<void>}
   */
  async load(directory = null) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const loadDir = directory || this.indexPath;

      logger.info('Loading vector store', { directory: loadDir });

      // Check if index exists
      try {
        await fs.access(path.join(loadDir, 'docstore.json'));
      } catch (error) {
        throw new Error(`FAISS index not found at ${loadDir}`);
      }

      // Load FAISS index
      this.vectorStore = await FaissStore.load(loadDir, this.embeddings);

      logger.info('Vector store loaded successfully', {
        directory: loadDir,
      });
    } catch (error) {
      logger.error('Failed to load vector store', {
        error: error.message,
      });
      throw new Error(`Loading vector store failed: ${error.message}`);
    }
  }

  /**
   * Check if index exists
   * @returns {Promise<boolean>} True if index exists
   */
  async indexExists() {
    try {
      await fs.access(path.join(this.indexPath, 'docstore.json'));
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Delete existing index
   * @returns {Promise<void>}
   */
  async deleteIndex() {
    try {
      logger.info('Deleting vector store index', {
        directory: this.indexPath,
      });

      await fs.rm(this.indexPath, { recursive: true, force: true });
      this.vectorStore = null;

      logger.info('Vector store index deleted successfully');
    } catch (error) {
      logger.error('Failed to delete vector store', {
        error: error.message,
      });
      throw new Error(`Deleting vector store failed: ${error.message}`);
    }
  }

  /**
   * Check if vector store is initialized in memory
   * @returns {boolean} True if vector store is loaded
   */
  isVectorStoreLoaded() {
    return this.vectorStore !== null;
  }

  /**
   * Get initialization status
   * @returns {boolean} True if service is initialized
   */
  getInitializationStatus() {
    return this.isInitialized;
  }
}

module.exports = new VectorStoreService();
