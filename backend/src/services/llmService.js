/**
 * LLM Service
 * Handles interaction with OpenAI's language models for generating responses
 * Implements prompt engineering and context management for RAG pipeline
 */

const { ChatOpenAI } = require('@langchain/openai');
const { HumanMessage, SystemMessage } = require('@langchain/core/messages');
const config = require('../config/config');
const logger = require('../utils/logger');

class LLMService {
  constructor() {
    this.llm = null;
    this.systemPrompt = this.createSystemPrompt();
  }

  /**
   * Initialize the OpenAI LLM client
   */
  async initialize() {
    try {
      if (!config.openai.apiKey) {
        throw new Error('OpenAI API key is not configured');
      }

      this.llm = new ChatOpenAI({
        openAIApiKey: config.openai.apiKey,
        modelName: config.openai.model,
        temperature: 0.7, // Balance between creativity and consistency
        maxTokens: 500, // Limit response length
        streaming: false, // Can be set to true for streaming responses
      });

      logger.info('LLM Service initialized successfully');
      return true;
    } catch (error) {
      logger.error('Failed to initialize LLM Service:', error);
      throw error;
    }
  }

  /**
   * Create the system prompt that defines the LLM's behavior
   * @returns {string} System prompt
   */
  createSystemPrompt() {
    return `You are an expert on Philippine History with deep knowledge of historical events, figures, and cultural developments.

Your role is to:
1. Answer questions accurately based on the provided context
2. Cite specific information from the context when relevant
3. Be honest when information is not in the context
4. Provide clear, informative, and engaging responses
5. Use proper historical terminology and dates

Guidelines:
- If the answer is in the context, provide a detailed response with relevant details
- If the context doesn't contain enough information, say so clearly
- Never make up facts or dates
- When mentioning historical events, include dates if available
- Be respectful and educational in tone
- Keep responses concise but informative (2-4 paragraphs)`;
  }

  /**
   * Build context string from retrieved document chunks
   * @param {Array} chunks - Array of document chunks from vector search
   * @returns {string} Formatted context string
   */
  buildContext(chunks) {
    if (!chunks || chunks.length === 0) {
      logger.warn('No chunks provided for context building');
      return 'No relevant context found.';
    }

    logger.info(`Building context from ${chunks.length} chunks`);

    // Format each chunk with metadata
    const contextParts = chunks.map((chunk, index) => {
      const content = chunk.pageContent || chunk.content || '';
      const metadata = chunk.metadata || {};
      const pageNum = metadata.page || metadata.pageNumber || 'Unknown';
      
      return `[Source ${index + 1} - Page ${pageNum}]:\n${content}`;
    });

    return contextParts.join('\n\n---\n\n');
  }

  /**
   * Create the complete prompt with context and question
   * @param {string} query - User's question
   * @param {string} context - Built context from retrieved chunks
   * @returns {string} Complete prompt
   */
  createPromptTemplate(query, context) {
    return `Context from Philippine History documents:

${context}

---

Question: ${query}

Please provide a comprehensive answer based on the context above. If the context doesn't contain relevant information to answer the question, please state that clearly.`;
  }

  /**
   * Generate a response using the LLM with context
   * @param {string} query - User's question
   * @param {Array} chunks - Retrieved document chunks
   * @param {Array} conversationHistory - Optional conversation history
   * @returns {Object} Response object with answer and metadata
   */
  async generateResponse(query, chunks, conversationHistory = []) {
    try {
      if (!this.llm) {
        await this.initialize();
      }

      // Build context from chunks
      const context = this.buildContext(chunks);
      
      // Create the prompt
      const prompt = this.createPromptTemplate(query, context);

      logger.info('Generating LLM response for query');

      // Prepare messages
      const messages = [
        new SystemMessage(this.systemPrompt),
      ];

      // Add conversation history if provided
      if (conversationHistory && conversationHistory.length > 0) {
        conversationHistory.forEach(msg => {
          if (msg.role === 'user') {
            messages.push(new HumanMessage(msg.content));
          } else if (msg.role === 'assistant') {
            messages.push(new SystemMessage(msg.content));
          }
        });
      }

      // Add current query
      messages.push(new HumanMessage(prompt));

      // Call OpenAI
      const startTime = Date.now();
      const response = await this.llm.invoke(messages);
      const duration = Date.now() - startTime;

      logger.info(`LLM response generated in ${duration}ms`);

      // Extract the answer
      const answer = response.content;

      // Prepare sources from chunks
      const sources = chunks.map((chunk, index) => ({
        id: index + 1,
        content: chunk.pageContent || chunk.content || '',
        page: chunk.metadata?.page || chunk.metadata?.pageNumber || 'Unknown',
        chunkIndex: chunk.metadata?.chunkIndex || index
      }));

      return {
        answer,
        sources,
        context,
        metadata: {
          model: config.openai.model,
          chunksUsed: chunks.length,
          responseTime: duration,
          timestamp: new Date().toISOString()
        }
      };

    } catch (error) {
      logger.error('Error generating LLM response:', error);
      
      // Provide more specific error messages
      if (error.message.includes('API key')) {
        throw new Error('OpenAI API key is invalid or not configured');
      } else if (error.message.includes('rate limit')) {
        throw new Error('OpenAI rate limit exceeded. Please try again later.');
      } else if (error.message.includes('timeout')) {
        throw new Error('Request timed out. Please try again.');
      }
      
      throw error;
    }
  }

  /**
   * Generate a simple response without context (fallback)
   * @param {string} query - User's question
   * @returns {Object} Response object
   */
  async generateSimpleResponse(query) {
    try {
      if (!this.llm) {
        await this.initialize();
      }

      const messages = [
        new SystemMessage(this.systemPrompt),
        new HumanMessage(`The user asked: "${query}"\n\nHowever, no relevant context was found in the Philippine History documents. Please provide a brief, helpful response explaining this limitation.`)
      ];

      const response = await this.llm.invoke(messages);

      return {
        answer: response.content,
        sources: [],
        context: 'No relevant context found',
        metadata: {
          model: config.openai.model,
          chunksUsed: 0,
          responseTime: 0,
          timestamp: new Date().toISOString()
        }
      };

    } catch (error) {
      logger.error('Error generating simple response:', error);
      throw error;
    }
  }

  /**
   * Check if LLM service is ready
   * @returns {boolean}
   */
  isReady() {
    return this.llm !== null;
  }
}

// Export singleton instance
module.exports = new LLMService();
