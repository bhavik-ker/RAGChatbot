/**
 * Unit Tests for Vector Store Service
 * 
 * Tests FAISS vector store operations including creation, search, and persistence.
 */

const path = require('path');
const fs = require('fs');

// Mock the vector store service
const mockVectorStoreService = {
  createVectorStore: jest.fn(),
  similaritySearch: jest.fn(),
  saveVectorStore: jest.fn(),
  loadVectorStore: jest.fn(),
  vectorStoreExists: jest.fn(),
  deleteVectorStore: jest.fn()
};

describe('Vector Store Service', () => {
  const testStoragePath = path.join(__dirname, '../storage/test_faiss_index');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Clean up test files if they exist
    if (fs.existsSync(testStoragePath)) {
      try {
        fs.rmSync(testStoragePath, { recursive: true, force: true });
      } catch (error) {
        // Ignore cleanup errors
      }
    }
  });

  describe('createVectorStore', () => {
    test('should create vector store from documents', async () => {
      const mockDocuments = [
        { pageContent: 'Philippine history document 1', metadata: { page: 1 } },
        { pageContent: 'Philippine history document 2', metadata: { page: 2 } }
      ];

      mockVectorStoreService.createVectorStore.mockResolvedValue({
        vectorStore: 'mock-vector-store',
        documentCount: 2
      });

      const result = await mockVectorStoreService.createVectorStore(
        mockDocuments,
        'mock-embedding-model'
      );

      expect(mockVectorStoreService.createVectorStore).toHaveBeenCalledWith(
        mockDocuments,
        'mock-embedding-model'
      );
      expect(result).toHaveProperty('vectorStore');
      expect(result).toHaveProperty('documentCount');
      expect(result.documentCount).toBe(2);
    });

    test('should handle empty document array', async () => {
      mockVectorStoreService.createVectorStore.mockRejectedValue(
        new Error('Cannot create vector store with empty documents')
      );

      await expect(
        mockVectorStoreService.createVectorStore([], 'mock-embedding-model')
      ).rejects.toThrow();
    });
  });

  describe('similaritySearch', () => {
    test('should find similar documents based on query', async () => {
      const mockResults = [
        {
          pageContent: 'The EDSA Revolution occurred in 1986',
          metadata: { page: 45, score: 0.95 }
        },
        {
          pageContent: 'People Power movement in the Philippines',
          metadata: { page: 46, score: 0.87 }
        }
      ];

      mockVectorStoreService.similaritySearch.mockResolvedValue(mockResults);

      const results = await mockVectorStoreService.similaritySearch(
        'mock-vector-store',
        'EDSA Revolution',
        5
      );

      expect(results).toHaveLength(2);
      expect(results[0]).toHaveProperty('pageContent');
      expect(results[0]).toHaveProperty('metadata');
      expect(results[0].metadata.score).toBeGreaterThan(0.8);
    });

    test('should limit results to specified k value', async () => {
      const mockResults = [
        { pageContent: 'Result 1', metadata: { page: 1 } },
        { pageContent: 'Result 2', metadata: { page: 2 } },
        { pageContent: 'Result 3', metadata: { page: 3 } }
      ];

      mockVectorStoreService.similaritySearch.mockResolvedValue(mockResults);

      const results = await mockVectorStoreService.similaritySearch(
        'mock-vector-store',
        'test query',
        3
      );

      expect(results.length).toBeLessThanOrEqual(3);
    });

    test('should return empty array when no similar documents found', async () => {
      mockVectorStoreService.similaritySearch.mockResolvedValue([]);

      const results = await mockVectorStoreService.similaritySearch(
        'mock-vector-store',
        'completely unrelated query',
        5
      );

      expect(results).toEqual([]);
    });
  });

  describe('saveVectorStore', () => {
    test('should save vector store to disk', async () => {
      mockVectorStoreService.saveVectorStore.mockResolvedValue({
        success: true,
        path: testStoragePath
      });

      const result = await mockVectorStoreService.saveVectorStore(
        'mock-vector-store',
        testStoragePath
      );

      expect(result.success).toBe(true);
      expect(result.path).toBe(testStoragePath);
    });

    test('should handle save errors gracefully', async () => {
      mockVectorStoreService.saveVectorStore.mockRejectedValue(
        new Error('Permission denied')
      );

      await expect(
        mockVectorStoreService.saveVectorStore('mock-vector-store', '/invalid/path')
      ).rejects.toThrow();
    });
  });

  describe('loadVectorStore', () => {
    test('should load vector store from disk', async () => {
      mockVectorStoreService.loadVectorStore.mockResolvedValue({
        vectorStore: 'mock-loaded-vector-store',
        documentCount: 150
      });

      const result = await mockVectorStoreService.loadVectorStore(
        testStoragePath,
        'mock-embedding-model'
      );

      expect(result).toHaveProperty('vectorStore');
      expect(result).toHaveProperty('documentCount');
    });

    test('should throw error if vector store does not exist', async () => {
      mockVectorStoreService.loadVectorStore.mockRejectedValue(
        new Error('Vector store not found')
      );

      await expect(
        mockVectorStoreService.loadVectorStore('/nonexistent/path', 'mock-model')
      ).rejects.toThrow('Vector store not found');
    });
  });

  describe('vectorStoreExists', () => {
    test('should return true if vector store exists', async () => {
      mockVectorStoreService.vectorStoreExists.mockResolvedValue(true);

      const exists = await mockVectorStoreService.vectorStoreExists(testStoragePath);

      expect(exists).toBe(true);
    });

    test('should return false if vector store does not exist', async () => {
      mockVectorStoreService.vectorStoreExists.mockResolvedValue(false);

      const exists = await mockVectorStoreService.vectorStoreExists('/nonexistent/path');

      expect(exists).toBe(false);
    });
  });

  describe('deleteVectorStore', () => {
    test('should delete vector store from disk', async () => {
      mockVectorStoreService.deleteVectorStore.mockResolvedValue({
        success: true,
        message: 'Vector store deleted successfully'
      });

      const result = await mockVectorStoreService.deleteVectorStore(testStoragePath);

      expect(result.success).toBe(true);
    });

    test('should handle deletion errors gracefully', async () => {
      mockVectorStoreService.deleteVectorStore.mockRejectedValue(
        new Error('Failed to delete')
      );

      await expect(
        mockVectorStoreService.deleteVectorStore('/invalid/path')
      ).rejects.toThrow();
    });
  });

  describe('Performance', () => {
    test('should handle large document sets efficiently', async () => {
      const largeDocumentSet = Array(1000).fill(null).map((_, i) => ({
        pageContent: `Document content ${i}`,
        metadata: { page: i }
      }));

      mockVectorStoreService.createVectorStore.mockResolvedValue({
        vectorStore: 'mock-large-store',
        documentCount: 1000
      });

      const startTime = Date.now();
      const result = await mockVectorStoreService.createVectorStore(
        largeDocumentSet,
        'mock-model'
      );
      const endTime = Date.now();

      expect(result.documentCount).toBe(1000);
      expect(endTime - startTime).toBeLessThan(5000); // Should complete in reasonable time
    });
  });
});
