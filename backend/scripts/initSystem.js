/**
 * Initialize RAG System
 * Helper script to initialize the system via API
 */

const axios = require('axios');

const API_URL = process.env.API_URL || 'http://localhost:5000';

async function initializeSystem() {
  console.log('🚀 Initializing RAG system...\n');
  console.log(`API URL: ${API_URL}/api/initialize\n`);

  try {
    const startTime = Date.now();

    const response = await axios.post(
      `${API_URL}/api/initialize`,
      { forceRebuild: process.argv.includes('--force') },
      { timeout: 300000 } // 5 minutes timeout
    );

    const endTime = Date.now();
    const totalTime = ((endTime - startTime) / 1000).toFixed(2);

    if (response.data.success) {
      console.log('✅ System initialized successfully!\n');
      console.log('📊 Summary:');
      console.log(`   - Chunks Processed: ${response.data.data.chunksProcessed}`);
      console.log(`   - Pages: ${response.data.data.pages}`);
      console.log(`   - Source: ${response.data.data.source}`);
      console.log(`   - Duration: ${response.data.data.duration}`);
      console.log(`   - Total Time: ${totalTime}s\n`);
      console.log('🎉 You can now query the system!');
    } else {
      console.log('⚠️  System already initialized.');
      console.log(response.data.message);
      console.log('\n💡 Use --force flag to rebuild: npm run init-system -- --force');
    }
  } catch (error) {
    console.error('❌ Initialization failed!\n');
    
    if (error.response) {
      console.error(`Status: ${error.response.status}`);
      console.error(`Message: ${error.response.data.error?.message || error.response.data.message}`);
    } else if (error.request) {
      console.error('No response from server. Make sure the backend is running.');
    } else {
      console.error(`Error: ${error.message}`);
    }
    
    console.error('\n🔍 Troubleshooting:');
    console.error('   1. Make sure the backend server is running (npm run dev)');
    console.error('   2. Check that the PDF file exists in backend/data/');
    console.error('   3. Verify OPENAI_API_KEY is set in .env file');
    
    process.exit(1);
  }
}

// Run initialization
initializeSystem();
