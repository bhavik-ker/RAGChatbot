/**
 * Test Chat Functionality
 * Script to test the complete RAG pipeline with sample queries
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Sample Philippine History queries
const testQueries = [
  "When did the EDSA People Power Revolution happen?",
  "Who is José Rizal and why is he important?",
  "Tell me about the Spanish colonization of the Philippines.",
  "What happened during the Battle of Mactan?",
  "Explain the significance of the Katipunan."
];

/**
 * Test a single query
 */
async function testQuery(query, index) {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`Test ${index + 1}: ${query}`);
  console.log('='.repeat(80));

  try {
    const startTime = Date.now();
    
    const response = await axios.post(`${BASE_URL}/chat`, {
      query: query,
      topK: 4
    });

    const duration = Date.now() - startTime;

    if (response.data.success) {
      console.log('\n✅ SUCCESS\n');
      console.log('📝 Answer:');
      console.log(response.data.data.answer);
      console.log('\n📚 Sources:');
      response.data.data.sources.forEach((source, i) => {
        console.log(`  ${i + 1}. Page ${source.page}: ${source.excerpt}`);
      });
      console.log('\n📊 Metadata:');
      console.log(`  - Chunks Retrieved: ${response.data.data.metadata.retrievedChunks}`);
      console.log(`  - Model: ${response.data.data.metadata.model}`);
      console.log(`  - Response Time: ${response.data.data.metadata.responseTime}`);
      console.log(`  - Total Duration: ${duration}ms`);
    } else {
      console.log('\n❌ FAILED\n');
      console.log('Message:', response.data.message);
    }

  } catch (error) {
    console.log('\n❌ ERROR\n');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Message:', error.response.data.message || error.response.data);
    } else if (error.request) {
      console.log('No response received. Is the server running?');
    } else {
      console.log('Error:', error.message);
    }
  }
}

/**
 * Check system status
 */
async function checkStatus() {
  console.log('\n🔍 Checking system status...\n');
  
  try {
    const response = await axios.get(`${BASE_URL}/status`);
    
    if (response.data.success) {
      console.log('✅ System Status:');
      console.log(`  - Initialized: ${response.data.data.initialized}`);
      console.log(`  - PDF Path: ${response.data.data.pdfPath}`);
      console.log(`  - Index Path: ${response.data.data.indexPath}`);
      return response.data.data.initialized;
    }
  } catch (error) {
    console.log('❌ Failed to check status');
    if (error.response) {
      console.log('Error:', error.response.data.message);
    } else {
      console.log('Error:', error.message);
    }
    return false;
  }
}

/**
 * Run all tests
 */
async function runTests() {
  console.log('\n' + '='.repeat(80));
  console.log('🧪 PHILIPPINE HISTORY RAG CHATBOT - TEST SUITE');
  console.log('='.repeat(80));

  // Check if system is initialized
  const isInitialized = await checkStatus();
  
  if (!isInitialized) {
    console.log('\n⚠️  System not initialized. Please run:');
    console.log('   npm run init-system');
    console.log('\nOr make a POST request to /api/initialize\n');
    process.exit(1);
  }

  // Run test queries
  console.log('\n🚀 Running test queries...\n');
  
  for (let i = 0; i < testQueries.length; i++) {
    await testQuery(testQueries[i], i);
    
    // Add a small delay between requests
    if (i < testQueries.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  console.log('\n' + '='.repeat(80));
  console.log('✅ All tests completed!');
  console.log('='.repeat(80) + '\n');
}

// Run the tests
runTests().catch(error => {
  console.error('\n❌ Test suite failed:', error.message);
  process.exit(1);
});
