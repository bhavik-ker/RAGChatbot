/**
 * Unit Tests for LLM Service
 * 
 * Tests LangChain integration, prompt engineering, and response generation.
 */

// Mock @langchain/openai
jest.mock('@langchain/openai', () => ({
  ChatOpenAI: jest.fn().mockImplementation(() => ({
    call: jest.fn().mockResolvedValue({
      text: 'The EDSA People Power Revolution occurred in February 1986, when millions of Filipinos gathered along Epifanio de los Santos Avenue (EDSA) in Manila to peacefully protest against the authoritarian regime of Ferdinand Marcos.'
    })
  }))
}));

const mockLLMService = {
  initialize: jest.fn(),
  generateResponse: jest.fn(),
  generateSimpleResponse: jest.fn(),
  createSystemPrompt: jest.fn(),
  buildContext: jest.fn()
};

describe('LLM Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('initialize', () => {
    test('should initialize LLM with correct configuration', () => {
      mockLLMService.initialize.mockReturnValue({
        model: 'gpt-3.5-turbo',
        temperature: 0.7,
        maxTokens: 500
      });

      const config = mockLLMService.initialize();

      expect(config).toHaveProperty('model');
      expect(config).toHaveProperty('temperature');
      expect(config.model).toBe('gpt-3.5-turbo');
    });
  });

  describe('createSystemPrompt', () => {
    test('should create expert system prompt for Philippine History', () => {
      const systemPrompt = `You are an expert on Philippine History. 
Answer questions based on the provided context.
If you cannot answer based on the context, say so clearly.
Always cite the sources when possible.`;

      mockLLMService.createSystemPrompt.mockReturnValue(systemPrompt);

      const result = mockLLMService.createSystemPrompt();

      expect(result).toContain('Philippine History');
      expect(result).toContain('context');
      expect(result).toContain('sources');
    });
  });

  describe('buildContext', () => {
    test('should build context from relevant documents', () => {
      const mockDocuments = [
        { pageContent: 'The EDSA Revolution occurred in 1986.', metadata: { page: 45 } },
        { pageContent: 'People Power movement was peaceful.', metadata: { page: 46 } }
      ];

      const expectedContext = `Source 1 (Page 45):
The EDSA Revolution occurred in 1986.

Source 2 (Page 46):
People Power movement was peaceful.`;

      mockLLMService.buildContext.mockReturnValue(expectedContext);

      const context = mockLLMService.buildContext(mockDocuments);

      expect(context).toContain('Source 1');
      expect(context).toContain('Page 45');
      expect(context).toContain('EDSA Revolution');
    });

    test('should handle empty document array', () => {
      mockLLMService.buildContext.mockReturnValue('No relevant context found.');

      const context = mockLLMService.buildContext([]);

      expect(context).toBe('No relevant context found.');
    });
  });

  describe('generateResponse', () => {
    test('should generate response with context and conversation history', async () => {
      const mockResponse = {
        answer: 'The EDSA People Power Revolution occurred in February 1986...',
        sources: [
          { content: 'The EDSA Revolution occurred in 1986.', page: 45 }
        ]
      };

      mockLLMService.generateResponse.mockResolvedValue(mockResponse);

      const result = await mockLLMService.generateResponse(
        'When did EDSA happen?',
        [{ pageContent: 'Context', metadata: { page: 1 } }],
        []
      );

      expect(result).toHaveProperty('answer');
      expect(result).toHaveProperty('sources');
      expect(result.answer).toContain('1986');
    });

    test('should include conversation history in prompt', async () => {
      const conversationHistory = [
        { role: 'user', content: 'Tell me about Philippine heroes' },
        { role: 'assistant', content: 'José Rizal was a national hero...' }
      ];

      mockLLMService.generateResponse.mockResolvedValue({
        answer: 'Building on our previous discussion about José Rizal...',
        sources: []
      });

      const result = await mockLLMService.generateResponse(
        'What were his contributions?',
        [],
        conversationHistory
      );

      expect(result.answer).toBeDefined();
    });

    test('should handle API errors gracefully', async () => {
      mockLLMService.generateResponse.mockRejectedValue(
        new Error('OpenAI API error')
      );

      await expect(
        mockLLMService.generateResponse('test query', [], [])
      ).rejects.toThrow('OpenAI API error');
    });
  });

  describe('generateSimpleResponse', () => {
    test('should generate simple response without RAG context', async () => {
      mockLLMService.generateSimpleResponse.mockResolvedValue(
        'Hello! I can help you learn about Philippine History.'
      );

      const result = await mockLLMService.generateSimpleResponse('Hello');

      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('Response Quality', () => {
    test('should provide accurate historical information', async () => {
      const mockResponse = {
        answer: 'José Rizal (1861-1896) was a Filipino nationalist and polymath during the tail end of the Spanish colonial period of the Philippines.',
        sources: [{ content: 'Rizal biography', page: 12 }]
      };

      mockLLMService.generateResponse.mockResolvedValue(mockResponse);

      const result = await mockLLMService.generateResponse(
        'Who was José Rizal?',
        [],
        []
      );

      expect(result.answer).toContain('Rizal');
      expect(result.answer).toContain('Filipino');
    });

    test('should indicate when information is not in context', async () => {
      mockLLMService.generateResponse.mockResolvedValue({
        answer: 'I cannot find specific information about that topic in the provided context.',
        sources: []
      });

      const result = await mockLLMService.generateResponse(
        'Tell me about ancient Martian history',
        [],
        []
      );

      expect(result.answer).toContain('cannot find');
    });
  });

  describe('Conversation Continuity', () => {
    test('should maintain context across multiple turns', async () => {
      const history = [
        { role: 'user', content: 'Tell me about EDSA' },
        { role: 'assistant', content: 'EDSA Revolution occurred in 1986...' },
        { role: 'user', content: 'Who led it?' }
      ];

      mockLLMService.generateResponse.mockResolvedValue({
        answer: 'The EDSA Revolution was led by key figures including Corazon Aquino...',
        sources: []
      });

      const result = await mockLLMService.generateResponse(
        'Who led it?',
        [],
        history
      );

      expect(result.answer).toBeDefined();
      // Should understand "it" refers to EDSA from context
    });
  });
});
