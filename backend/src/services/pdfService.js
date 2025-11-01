/**
 * PDF Service
 * Handles PDF parsing and text extraction
 */

const fs = require('fs').promises;
const path = require('path');
const pdfParse = require('pdf-parse');
const { RecursiveCharacterTextSplitter } = require('langchain/text_splitter');
const logger = require('../utils/logger');
const config = require('../config/config');

class PDFService {
  constructor() {
    this.textSplitter = null;
  }

  /**
   * Initialize text splitter with configuration
   */
  initializeTextSplitter(chunkSize = 1000, chunkOverlap = 200) {
    this.textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: chunkSize,
      chunkOverlap: chunkOverlap,
      separators: ['\n\n', '\n', '. ', ' ', ''],
    });
    logger.info('Text splitter initialized', { chunkSize, chunkOverlap });
  }

  /**
   * Extract text from PDF file
   * @param {string} pdfPath - Path to PDF file
   * @returns {Promise<Object>} Extracted text and metadata
   */
  async extractText(pdfPath) {
    try {
      logger.info('Starting PDF extraction', { pdfPath });

      // Check if file exists
      try {
        await fs.access(pdfPath);
      } catch (error) {
        throw new Error(`PDF file not found at path: ${pdfPath}`);
      }

      // Read PDF file
      const dataBuffer = await fs.readFile(pdfPath);
      
      // Parse PDF
      const pdfData = await pdfParse(dataBuffer);
      
      // Clean extracted text
      const cleanedText = this.cleanText(pdfData.text);
      
      logger.info('PDF extraction completed', {
        pages: pdfData.numpages,
        textLength: cleanedText.length,
      });

      return {
        text: cleanedText,
        numPages: pdfData.numpages,
        metadata: {
          title: pdfData.info?.Title || 'Unknown',
          author: pdfData.info?.Author || 'Unknown',
          creationDate: pdfData.info?.CreationDate || null,
        },
      };
    } catch (error) {
      logger.error('PDF extraction failed', { error: error.message });
      throw new Error(`Failed to extract text from PDF: ${error.message}`);
    }
  }

  /**
   * Clean extracted text
   * @param {string} text - Raw text from PDF
   * @returns {string} Cleaned text
   */
  cleanText(text) {
    if (!text) return '';
    
    return text
      // Remove excessive whitespace
      .replace(/\s+/g, ' ')
      // Remove special characters that might cause issues
      .replace(/[\x00-\x1F\x7F-\x9F]/g, '')
      // Normalize line breaks
      .replace(/\r\n/g, '\n')
      // Remove multiple consecutive line breaks
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  /**
   * Split text into chunks with metadata
   * @param {string} text - Text to split
   * @param {number} chunkSize - Size of each chunk
   * @param {number} overlap - Overlap between chunks
   * @returns {Promise<Array<Object>>} Array of chunks with metadata
   */
  async chunkText(text, chunkSize = null, overlap = null) {
    try {
      // Use provided values or defaults from config
      const finalChunkSize = chunkSize || config.chunking.size;
      const finalOverlap = overlap || config.chunking.overlap;

      // Initialize splitter if not already done
      if (!this.textSplitter) {
        this.initializeTextSplitter(finalChunkSize, finalOverlap);
      }

      logger.info('Starting text chunking', {
        textLength: text.length,
        chunkSize: finalChunkSize,
        overlap: finalOverlap,
      });

      // Split text into chunks
      const chunks = await this.textSplitter.splitText(text);

      // Add metadata to each chunk
      const chunksWithMetadata = chunks.map((chunk, index) => ({
        content: chunk,
        metadata: {
          chunkIndex: index,
          chunkSize: chunk.length,
          totalChunks: chunks.length,
        },
      }));

      logger.info('Text chunking completed', {
        totalChunks: chunks.length,
        avgChunkSize: Math.round(
          chunks.reduce((sum, chunk) => sum + chunk.length, 0) / chunks.length
        ),
      });

      return chunksWithMetadata;
    } catch (error) {
      logger.error('Text chunking failed', { error: error.message });
      throw new Error(`Failed to chunk text: ${error.message}`);
    }
  }

  /**
   * Process PDF: Extract text and split into chunks
   * @param {string} pdfPath - Path to PDF file
   * @returns {Promise<Object>} Processed chunks and metadata
   */
  async processPDF(pdfPath = null) {
    try {
      const finalPath = pdfPath || config.pdf.path;
      
      logger.info('Processing PDF', { path: finalPath });

      // Extract text from PDF
      const extractedData = await this.extractText(finalPath);

      // Split text into chunks
      const chunks = await this.chunkText(extractedData.text);

      return {
        chunks,
        metadata: {
          source: finalPath,
          numPages: extractedData.numPages,
          totalChunks: chunks.length,
          ...extractedData.metadata,
        },
      };
    } catch (error) {
      logger.error('PDF processing failed', { error: error.message });
      throw error;
    }
  }
}

module.exports = new PDFService();
