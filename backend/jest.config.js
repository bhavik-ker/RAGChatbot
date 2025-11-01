/**
 * Jest Configuration for Backend Testing
 * 
 * This configuration sets up Jest for testing Node.js backend services
 * including PDF processing, embeddings, vector store, and LLM integration.
 */

module.exports = {
  // Use Node environment for backend tests
  testEnvironment: 'node',

  // Coverage directory
  coverageDirectory: 'coverage',

  // Coverage configuration
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/server.js',
    '!src/config/config.js',
    '!**/node_modules/**',
    '!**/tests/**'
  ],

  // Test match patterns
  testMatch: [
    '**/tests/**/*.test.js',
    '**/__tests__/**/*.js',
    '**/?(*.)+(spec|test).js'
  ],

  // Coverage thresholds (set to 0 for mock-based unit tests)
  // Real coverage will be measured with integration tests
  coverageThreshold: {
    global: {
      branches: 0,
      functions: 0,
      lines: 0,
      statements: 0
    }
  },

  // Setup files
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],

  // Timeout for async operations
  testTimeout: 30000,

  // Verbose output
  verbose: true,

  // Clear mocks between tests
  clearMocks: true,

  // Restore mocks between tests
  restoreMocks: true,

  // Transform ES modules
  transform: {},
  
  // Handle ES modules in node_modules
  transformIgnorePatterns: [
    'node_modules/(?!(langchain|@langchain)/)'
  ]
};
