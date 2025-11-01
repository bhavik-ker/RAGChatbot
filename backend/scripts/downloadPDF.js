/**
 * Download Philippine History PDF
 * Helper script to download the source PDF from NCCA
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const PDF_URL = 'https://ncca.gov.ph/wp-content/uploads/2021/09/PHILIPPINE-HISTORY-SOURCE-BOOK-FINAL-SEP022021.pdf';
const OUTPUT_DIR = path.join(__dirname, '../data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'philippine_history.pdf');

async function downloadPDF() {
  console.log('📥 Starting PDF download...');
  console.log(`URL: ${PDF_URL}`);
  console.log(`Output: ${OUTPUT_FILE}\n`);

  // Create data directory if it doesn't exist
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Check if file already exists
  if (fs.existsSync(OUTPUT_FILE)) {
    const answer = await askQuestion('File already exists. Overwrite? (y/n): ');
    if (answer.toLowerCase() !== 'y') {
      console.log('❌ Download cancelled.');
      process.exit(0);
    }
  }

  const file = fs.createWriteStream(OUTPUT_FILE);

  https.get(PDF_URL, (response) => {
    if (response.statusCode !== 200) {
      console.error(`❌ Failed to download: HTTP ${response.statusCode}`);
      process.exit(1);
    }

    const totalSize = parseInt(response.headers['content-length'], 10);
    let downloadedSize = 0;

    response.on('data', (chunk) => {
      downloadedSize += chunk.length;
      const progress = ((downloadedSize / totalSize) * 100).toFixed(2);
      process.stdout.write(`\r⏳ Progress: ${progress}% (${(downloadedSize / 1024 / 1024).toFixed(2)} MB)`);
    });

    response.pipe(file);

    file.on('finish', () => {
      file.close();
      console.log('\n✅ PDF downloaded successfully!');
      console.log(`📁 Location: ${OUTPUT_FILE}`);
      console.log(`📊 Size: ${(fs.statSync(OUTPUT_FILE).size / 1024 / 1024).toFixed(2)} MB\n`);
      console.log('🚀 You can now run: npm run init-system');
    });
  }).on('error', (err) => {
    fs.unlink(OUTPUT_FILE, () => {});
    console.error(`❌ Download failed: ${err.message}`);
    process.exit(1);
  });
}

function askQuestion(question) {
  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    readline.question(question, (answer) => {
      readline.close();
      resolve(answer);
    });
  });
}

// Run the download
downloadPDF();
