/**
 * Jest Test Setup for Backend
 * 
 * This file runs before all tests to set up the test environment.
 */

// Set default environment variables for testing
process.env.NODE_ENV = 'test';
process.env.PORT = process.env.PORT || '5001';
process.env.OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'test-api-key';

// Global test timeout
jest.setTimeout(30000);

// Suppress console output during tests (optional)
global.console = {
  ...console,
  // Uncomment to suppress logs during tests
  // log: jest.fn(),
  // debug: jest.fn(),
  // info: jest.fn(),
  // warn: jest.fn(),
  error: console.error, // Keep errors visible
};
