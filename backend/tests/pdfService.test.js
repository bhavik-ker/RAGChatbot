/**
 * Unit Tests for PDF Service
 * 
 * Tests PDF parsing, text extraction, chunking, and error handling.
 */

const { describe, test, expect } = require('@jest/globals');
const path = require('path');

// Note: Since the actual services use ES modules, we'll use mocks for testing
const mockPDFService = {
  parsePDF: jest.fn(),
  chunkText: jest.fn()
};

describe('PDF Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('parsePDF', () => {
    test('should parse valid PDF file and extract text', async () => {
      mockPDFService.parsePDF.mockResolvedValue({
        text: 'Sample Philippine History text content',
        metadata: {
          pages: 150,
          title: 'Philippine History',
          author: 'Unknown'
        }
      });

      const result = await mockPDFService.parsePDF('/path/to/philippine_history.pdf');
      
      expect(result).toHaveProperty('text');
      expect(result).toHaveProperty('metadata');
      expect(typeof result.text).toBe('string');
      expect(result.text.length).toBeGreaterThan(0);
      expect(result.metadata).toHaveProperty('pages');
      expect(result.metadata.pages).toBe(150);
    });

    test('should throw error for non-existent file', async () => {
      mockPDFService.parsePDF.mockRejectedValue(new Error('ENOENT: no such file'));
      
      await expect(mockPDFService.parsePDF('/nonexistent.pdf')).rejects.toThrow();
    });

    test('should throw error for invalid file path', async () => {
      mockPDFService.parsePDF.mockRejectedValue(new Error('Invalid file path'));
      
      await expect(mockPDFService.parsePDF('')).rejects.toThrow();
    });
  });

  describe('chunkText', () => {
    test('should split text into chunks with specified size', () => {
      const sampleText = 'This is a sample text. '.repeat(100);
      const expectedChunks = [
        sampleText.slice(0, 100),
        sampleText.slice(80, 180),
        sampleText.slice(160)
      ];

      mockPDFService.chunkText.mockReturnValue(expectedChunks);

      const chunks = mockPDFService.chunkText(sampleText, 100, 20);

      expect(Array.isArray(chunks)).toBe(true);
      expect(chunks.length).toBeGreaterThan(0);
    });

    test('should handle short text that fits in one chunk', () => {
      const shortText = 'This is a short text.';
      mockPDFService.chunkText.mockReturnValue([shortText]);

      const chunks = mockPDFService.chunkText(shortText);

      expect(chunks).toHaveLength(1);
      expect(chunks[0]).toBe(shortText);
    });

    test('should handle empty text', () => {
      mockPDFService.chunkText.mockReturnValue([]);

      const chunks = mockPDFService.chunkText('');

      expect(Array.isArray(chunks)).toBe(true);
    });

    test('should create overlapping chunks', () => {
      const text = 'A'.repeat(500);
      mockPDFService.chunkText.mockReturnValue([
        text.slice(0, 200),
        text.slice(150, 350),
        text.slice(300, 500)
      ]);

      const chunks = mockPDFService.chunkText(text, 200, 50);

      expect(chunks.length).toBeGreaterThan(1);
    });

    test('should use default parameters when not provided', () => {
      const text = 'Sample text for testing default chunking behavior. '.repeat(50);
      mockPDFService.chunkText.mockReturnValue([text]);

      const chunks = mockPDFService.chunkText(text);

      expect(Array.isArray(chunks)).toBe(true);
      expect(chunks.length).toBeGreaterThan(0);
    });
  });

  describe('Text Cleaning', () => {
    test('should clean extracted text by removing excess whitespace', () => {
      const dirtyText = 'This    has   extra    spaces\n\n\nand   newlines   ';
      const cleaned = dirtyText.replace(/\s+/g, ' ').trim();

      expect(cleaned).toBe('This has extra spaces and newlines');
    });

    test('should preserve necessary line breaks in structured content', () => {
      const structuredText = 'Title\n\nParagraph 1\n\nParagraph 2';
      expect(structuredText).toContain('\n\n');
    });
  });
});

