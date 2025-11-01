/**
 * Chat Controller
 * Handles chat-related HTTP requests
 */

const { asyncHandler, AppError } = require('../middleware/errorHandler');
const logger = require('../utils/logger');
const pdfService = require('../services/pdfService');
const vectorStoreService = require('../services/vectorStoreService');
const llmService = require('../services/llmService');
const config = require('../config/config');

/**
 * Handle chat query
 * POST /api/chat
 */
const handleChatQuery = asyncHandler(async (req, res) => {
  const { query, conversationId, conversationHistory, topK } = req.body;

  // Validate input
  if (!query || typeof query !== 'string' || !query.trim()) {
    throw new AppError('Query is required and must be a non-empty string', 400);
  }

  const trimmedQuery = query.trim();
  const k = topK || config.rag?.topK || 4; // Default to 4 relevant chunks

  logger.info('Chat query received', { 
    query: trimmedQuery, 
    conversationId,
    topK: k 
  });

  // Check if vector store is initialized
  const indexExists = await vectorStoreService.indexExists();
  if (!indexExists) {
    throw new AppError(
      'System not initialized. Please run the initialization process first.',
      400
    );
  }

  const startTime = Date.now();

  try {
    // Step 1: Initialize services if needed
    if (!vectorStoreService.isVectorStoreLoaded()) {
      logger.info('Loading vector store from disk');
      await vectorStoreService.load();
    }

    if (!llmService.isReady()) {
      logger.info('Initializing LLM service');
      await llmService.initialize();
    }

    // Step 2: Perform similarity search to retrieve relevant chunks
    logger.info(`Performing similarity search with k=${k}`);
    const retrievedChunks = await vectorStoreService.similaritySearch(trimmedQuery, k);

    if (!retrievedChunks || retrievedChunks.length === 0) {
      logger.warn('No relevant chunks found for query');
      
      // Generate response without context
      const fallbackResponse = await llmService.generateSimpleResponse(trimmedQuery);
      
      return res.status(200).json({
        success: true,
        message: 'No relevant context found in documents',
        data: {
          query: trimmedQuery,
          answer: fallbackResponse.answer,
          sources: [],
          metadata: {
            ...fallbackResponse.metadata,
            retrievedChunks: 0,
            totalDuration: Date.now() - startTime,
            conversationId: conversationId || null,
          },
        },
      });
    }

    logger.info(`Retrieved ${retrievedChunks.length} relevant chunks`);

    // Step 3: Generate response using LLM with retrieved context
    logger.info('Generating LLM response');
    const response = await llmService.generateResponse(
      trimmedQuery,
      retrievedChunks,
      conversationHistory || []
    );

    const totalDuration = Date.now() - startTime;

    logger.info('Chat query completed successfully', {
      duration: `${totalDuration}ms`,
      chunksRetrieved: retrievedChunks.length,
    });

    // Step 4: Return structured response
    res.status(200).json({
      success: true,
      message: 'Query processed successfully',
      data: {
        query: trimmedQuery,
        answer: response.answer,
        sources: response.sources.map(source => ({
          id: source.id,
          page: source.page,
          excerpt: source.content.substring(0, 200) + '...' // First 200 chars
        })),
        metadata: {
          ...response.metadata,
          retrievedChunks: retrievedChunks.length,
          totalDuration: `${totalDuration}ms`,
          conversationId: conversationId || null,
        },
      },
    });

  } catch (error) {
    logger.error('Error processing chat query', {
      error: error.message,
      stack: error.stack,
    });

    // Provide helpful error messages
    if (error.message.includes('API key')) {
      throw new AppError(
        'OpenAI API key is not configured or invalid. Please check your environment variables.',
        500
      );
    } else if (error.message.includes('rate limit')) {
      throw new AppError(
        'OpenAI rate limit exceeded. Please try again in a few moments.',
        429
      );
    }

    throw error;
  }
});

/**
 * Initialize RAG system (process PDF and create index)
 * POST /api/initialize
 */
const initializeSystem = asyncHandler(async (req, res) => {
  logger.info('System initialization requested');

  const startTime = Date.now();

  try {
    // Check if index already exists
    const indexExists = await vectorStoreService.indexExists();
    if (indexExists) {
      const forceRebuild = req.body.forceRebuild === true;
      
      if (!forceRebuild) {
        return res.status(200).json({
          success: true,
          message: 'System already initialized',
          data: {
            note: 'Use forceRebuild: true to recreate the index',
          },
        });
      }

      logger.info('Force rebuild requested, deleting existing index');
      await vectorStoreService.deleteIndex();
    }

    // Step 1: Process PDF (extract text and chunk)
    logger.info('Step 1: Processing PDF');
    const { chunks, metadata } = await pdfService.processPDF();

    if (!chunks || chunks.length === 0) {
      throw new AppError('No chunks extracted from PDF', 500);
    }

    // Step 2: Create vector store with embeddings
    logger.info('Step 2: Creating vector store with embeddings');
    await vectorStoreService.createFromDocuments(chunks);

    // Step 3: Save index to disk
    logger.info('Step 3: Saving vector store to disk');
    await vectorStoreService.save();

    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);

    logger.info('System initialization completed', {
      duration: `${duration}s`,
      chunksProcessed: chunks.length,
    });

    res.status(200).json({
      success: true,
      message: 'System initialized successfully',
      data: {
        chunksProcessed: chunks.length,
        pages: metadata.numPages,
        source: metadata.source,
        duration: `${duration}s`,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    logger.error('System initialization failed', {
      error: error.message,
      stack: error.stack,
    });

    // Clean up if initialization failed
    try {
      await vectorStoreService.deleteIndex();
    } catch (cleanupError) {
      logger.error('Cleanup after failure failed', {
        error: cleanupError.message,
      });
    }

    throw error;
  }
});

/**
 * Get system status
 * GET /api/status
 */
const getSystemStatus = asyncHandler(async (req, res) => {
  logger.info('System status check requested');

  const indexExists = await vectorStoreService.indexExists();

  res.status(200).json({
    success: true,
    data: {
      initialized: indexExists,
      pdfPath: config.pdf.path,
      indexPath: config.faiss.indexPath,
      timestamp: new Date().toISOString(),
    },
  });
});

module.exports = {
  handleChatQuery,
  initializeSystem,
  getSystemStatus,
};
