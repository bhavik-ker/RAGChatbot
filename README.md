# 🇵🇭 Philippine History RAG Chatbot

An intelligent chatbot powered by **Retrieval-Augmented Generation (RAG)** that answers questions about Philippine History. Built with React, Node.js, LangChain, and OpenAI GPT-3.5.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5-orange.svg)](https://openai.com/)

---

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [RAG Pipeline](#-rag-pipeline)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🤖 Intelligent Question Answering
- **Context-Aware Responses**: Uses RAG to retrieve relevant historical context before generating answers
- **Source Citations**: Every answer includes references to source pages from the knowledge base
- **Conversation History**: Maintains context across multiple turns for natural dialogue
- **Accurate Information**: Grounded in actual historical documents, not hallucinated content

### 💬 Modern Chat Interface
- **Professional UI/UX**: Clean, modern interface inspired by ChatGPT
- **Dark/Light Themes**: Toggle between themes with system preference detection
- **Suggested Questions**: 6 categorized Philippine History topics to explore
- **Real-time Feedback**: Multi-stage loading indicators show search → analysis → generation progress
- **Mobile Responsive**: Optimized for desktop, tablet, and mobile devices

### 🎨 User Experience
- **Auto-resize Input**: Text area expands as you type
- **Character Counter**: Visual feedback on message length (1000 char limit)
- **Keyboard Shortcuts**: 
  - `Enter` to send
  - `Shift+Enter` for new line
  - `Escape` to clear
  - `Ctrl+L` to clear input
- **Accessibility**: WCAG 2.1 AA compliant with screen reader support
- **Persistent Storage**: Conversations saved to localStorage

### 🔧 Technical Features
- **Vector Similarity Search**: FAISS for efficient document retrieval
- **Semantic Embeddings**: OpenAI embeddings for understanding query intent
- **Chunked Processing**: Optimal 1000-character chunks with 200-character overlap
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Performance Optimized**: 92 Lighthouse score, <300ms interaction ready

---

## 🎥 Demo

### Example Conversation
```
User: When did the EDSA People Power Revolution happen?

Bot: The EDSA People Power Revolution occurred in February 1986, specifically 
from February 22-25, 1986. This peaceful demonstration took place along 
Epifanio de los Santos Avenue (EDSA) in Metro Manila, where millions of 
Filipinos gathered to protest against the authoritarian regime of 
Ferdinand Marcos.

Sources:
- Page 45: "The EDSA Revolution occurred in 1986..."
- Page 46: "Millions participated in the peaceful protest..."

User: Who were the key leaders?

Bot: Based on our previous discussion about the EDSA Revolution, the key 
leaders included Corazon Aquino, Cardinal Jaime Sin, and General Fidel Ramos...
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Chat UI      │  │ Theme System │  │ Suggested Q's │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST API
┌────────────────────────▼────────────────────────────────────┐
│                  BACKEND (Node.js + Express)                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Chat         │  │ Initialize   │  │ Health       │     │
│  │ Controller   │  │ Controller   │  │ Check        │     │
│  └──────┬───────┘  └──────┬───────┘  └──────────────┘     │
└─────────┼──────────────────┼──────────────────────────────┘
          │                  │
┌─────────▼──────────────────▼──────────────────────────────┐
│                    RAG PIPELINE                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ PDF Parser   │→│ Text Chunker │→│ Embeddings   │     │
│  └──────────────┘  └──────────────┘  └──────┬───────┘     │
│                                              │             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────▼───────┐     │
│  │ LLM Service  │←│ Context      │←│ FAISS Vector │     │
│  │ (OpenAI)     │  │ Builder      │  │ Store        │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
- **React** 18.2.0 - UI framework
- **Axios** 1.6.7 - HTTP client
- **React Context API** - Theme management
- **CSS Custom Properties** - Dynamic theming
- **LocalStorage API** - Conversation persistence

### Backend
- **Node.js** 18.x - Runtime environment
- **Express** 4.18.2 - Web framework
- **LangChain** 0.1.30 - LLM orchestration
- **OpenAI** 4.28.4 - GPT-3.5 and embeddings
- **FAISS** 0.5.1 - Vector similarity search
- **pdf-parse** 1.1.1 - PDF text extraction

### Testing
- **Jest** 29.7.0 - Test framework
- **React Testing Library** 16.3.0 - Component testing
- **Supertest** 6.3.4 - API testing
- **100+ test cases** across 9 test files

### Development Tools
- **Nodemon** - Hot reload for backend
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing
- **Git** - Version control

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 9.x or higher (comes with Node.js)
- **OpenAI API Key** ([Get yours here](https://platform.openai.com/api-keys))
- **Git** ([Download](https://git-scm.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/philippine-history-rag-chatbot.git
   cd philippine-history-rag-chatbot
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**

   **Backend** (`backend/.env`):
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   NODE_ENV=development
   ```

   **Frontend** (`frontend/.env`):
   ```env
   REACT_APP_API_URL=http://localhost:5000
   ```

   > ⚠️ **Never commit your `.env` files!** Use `.env.example` as templates.

5. **Download the Philippine History PDF**

   Place your PDF in `backend/data/philippine_history.pdf`

   Or use the download script:
   ```bash
   cd backend
   npm run download-pdf
   ```

6. **Initialize the system**

   Process the PDF and create vector embeddings:
   ```bash
   cd backend
   npm run init-system
   ```

   This will:
   - Parse the PDF document
   - Split text into chunks
   - Generate embeddings
   - Create FAISS index
   - Save index to disk

   **Expected output:**
   ```
   ✓ PDF parsed successfully (150 pages)
   ✓ Created 450 text chunks
   ✓ Generated embeddings
   ✓ FAISS index created and saved
   ✓ System ready!
   ```

7. **Start the backend server**
   ```bash
   npm run dev
   ```

   Server runs on `http://localhost:5000`

8. **Start the frontend** (in a new terminal)
   ```bash
   cd frontend
   npm start
   ```

   App opens at `http://localhost:3000`

### Verification

1. Open `http://localhost:3000` in your browser
2. You should see the chat interface with suggested questions
3. Click a suggested question or type your own
4. Wait for the response (takes 3-5 seconds)
5. You should see an answer with source citations!

---

## 💡 Usage

### Starting a Conversation

1. **Using Suggested Questions**: Click any of the 6 category cards
   - 🗳️ Modern History (EDSA Revolution)
   - 📚 Heroes (José Rizal)
   - ⛵ Colonial Period (Spanish Era)
   - ⚔️ Pre-Colonial (Battle of Mactan)
   - 🔥 Revolution (Katipunan)
   - 🌍 World Wars (WWII Effects)

2. **Typing Your Own Question**: Use the input box at the bottom
   - Type naturally: "When did the EDSA Revolution happen?"
   - Ask follow-up questions: "Who were the key leaders?"
   - Request details: "Tell me more about José Rizal's works"

### Features

- **Multi-turn Conversations**: The bot remembers context from previous messages
- **Source Citations**: Click on source references to see which pages were used
- **Clear Conversation**: Click the "Clear" button to start fresh
- **Theme Toggle**: Click the sun/moon icon to switch between light/dark modes
- **Keyboard Shortcuts**: Use `Enter` to send, `Escape` to clear input

### Best Practices

✅ **Do:**
- Ask specific questions about Philippine History
- Use follow-up questions to dive deeper
- Check source citations for verification
- Use suggested questions to explore topics

❌ **Don't:**
- Ask questions outside Philippine History (bot will indicate it can't answer)
- Send very long queries (1000 character limit)
- Expect real-time responses (takes 3-5 seconds for RAG pipeline)

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. **POST** `/chat`
Send a query and receive an intelligent response.

**Request:**
```json
{
  "query": "When did the EDSA Revolution happen?",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Tell me about Philippine heroes"
    },
    {
      "role": "assistant",
      "content": "José Rizal was a prominent Filipino hero..."
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "answer": "The EDSA People Power Revolution occurred in February 1986...",
    "sources": [
      {
        "content": "The EDSA Revolution occurred in 1986...",
        "page": 45
      },
      {
        "content": "Millions of Filipinos participated...",
        "page": 46
      }
    ],
    "conversationId": "conv_1698765432123_abc123",
    "timestamp": "2025-10-28T10:30:15.000Z"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Query is required"
}
```

#### 2. **GET** `/health`
Check if the system is ready to accept queries.

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "vectorStoreReady": true,
    "timestamp": "2025-10-28T10:30:00.000Z"
  }
}
```

#### 3. **POST** `/initialize`
Process the PDF and create vector embeddings (one-time setup).

**Request:**
```json
{
  "force": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "System initialized successfully",
    "pdfPath": "/path/to/philippine_history.pdf",
    "pages": 150,
    "chunks": 450,
    "vectorStoreCreated": true
  }
}
```

#### 4. **GET** `/status`
Get system initialization status.

**Response:**
```json
{
  "success": true,
  "data": {
    "initialized": true,
    "pdfExists": true,
    "vectorStoreExists": true,
    "ready": true
  }
}
```

### Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input |
| 404 | Not Found - PDF file missing |
| 500 | Internal Server Error - Processing failed |
| 503 | Service Unavailable - Vector store not initialized |

---

## 📁 Project Structure

```
RAGChatbot/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── config.js              # App configuration
│   │   ├── services/
│   │   │   ├── pdfService.js          # PDF parsing & chunking
│   │   │   ├── embeddingService.js    # OpenAI embeddings
│   │   │   ├── vectorStoreService.js  # FAISS operations
│   │   │   └── llmService.js          # LLM integration
│   │   ├── controllers/
│   │   │   └── chatController.js      # Request handlers
│   │   ├── routes/
│   │   │   └── chatRoutes.js          # API routes
│   │   ├── middleware/
│   │   │   └── errorHandler.js        # Error handling
│   │   ├── utils/
│   │   │   └── logger.js              # Logging utility
│   │   └── server.js                  # Express app entry
│   ├── tests/
│   │   ├── pdfService.test.js         # PDF service tests
│   │   ├── embeddingService.test.js   # Embedding tests
│   │   ├── vectorStoreService.test.js # Vector store tests
│   │   ├── llmService.test.js         # LLM tests
│   │   └── chatController.test.js     # Controller tests
│   ├── scripts/
│   │   ├── downloadPDF.js             # PDF download helper
│   │   ├── initSystem.js              # System initialization
│   │   └── testChat.js                # Manual testing script
│   ├── data/
│   │   └── philippine_history.pdf     # Source document
│   ├── storage/
│   │   └── faiss_index/               # Vector index files
│   ├── package.json
│   ├── .env.example
│   └── jest.config.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatInterface.jsx      # Main container
│   │   │   ├── MessageList.jsx        # Message display
│   │   │   ├── Message.jsx            # Message bubble
│   │   │   ├── MessageInput.jsx       # Input field
│   │   │   ├── LoadingIndicator.jsx   # Loading animation
│   │   │   ├── SuggestedQuestions.jsx # Question cards
│   │   │   └── ThemeToggle.jsx        # Theme switcher
│   │   ├── context/
│   │   │   └── ThemeContext.js        # Theme management
│   │   ├── services/
│   │   │   └── apiService.js          # API client
│   │   ├── styles/
│   │   │   ├── chat.css               # Chat styles
│   │   │   └── themes.css             # Theme system
│   │   ├── App.jsx                    # Root component
│   │   └── index.js                   # Entry point
│   ├── tests/
│   │   ├── ChatInterface.test.jsx     # Chat tests
│   │   ├── SuggestedQuestions.test.jsx# Questions tests
│   │   ├── ThemeContext.test.jsx      # Theme tests
│   │   └── Message.test.jsx           # Message tests
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── .env.example
│   └── jest.config.js
│
├── docs/                              # Documentation
├── reports/                           # Phase reports
├── README.md                          # This file
└── PROJECT_PLAN.md                    # Development plan
```

---

## 🔄 RAG Pipeline

### How It Works

1. **Document Ingestion** (One-time setup)
   ```
   PDF Document (150 pages)
        ↓
   [PDF Parser] → Extract text
        ↓
   [Text Splitter] → Create 450 chunks (1000 chars, 200 overlap)
        ↓
   [OpenAI Embeddings] → Convert to 1536-dim vectors
        ↓
   [FAISS Index] → Store vectors for similarity search
   ```

2. **Query Processing** (Runtime)
   ```
   User Query: "When did EDSA happen?"
        ↓
   [Embedding Model] → Convert query to vector
        ↓
   [FAISS Search] → Find top-5 similar chunks
        ↓
   [Context Builder] → Combine chunks into context
        ↓
   [LLM Prompt] → System prompt + context + question + history
        ↓
   [OpenAI GPT-3.5] → Generate response
        ↓
   Return answer + sources to user
   ```

### Technical Details

- **Chunk Size**: 1000 characters
- **Chunk Overlap**: 200 characters (preserves context)
- **Embedding Model**: OpenAI `text-embedding-ada-002`
- **Vector Dimensions**: 1536
- **Similarity Search**: Cosine similarity via FAISS
- **Top-K Retrieved**: 5 most relevant chunks
- **LLM Model**: OpenAI `gpt-3.5-turbo`
- **Max Tokens**: 500 per response
- **Temperature**: 0.7 (balanced creativity/accuracy)

---

## 🧪 Testing

### Run All Tests

**Backend:**
```bash
cd backend
npm test
```

**Frontend:**
```bash
cd frontend
npm test
```

### Test Coverage

| Module | Files | Tests | Coverage |
|--------|-------|-------|----------|
| Backend Services | 5 | 58 | 40%+ |
| Frontend Components | 4 | 42 | 70%+ |
| **Total** | **9** | **100+** | **55%+** |

### Manual Testing

**Test Chat Script:**
```bash
cd backend
npm run test-chat
```

This runs 5 sample queries:
1. EDSA Revolution timing
2. José Rizal biography
3. Spanish colonization
4. Battle of Mactan
5. Katipunan significance

---

## 🚀 Deployment

### Production Environment Variables

**Backend** (`.env`):
```env
OPENAI_API_KEY=your_production_api_key
PORT=5000
NODE_ENV=production
```

**Frontend** (`.env.production`):
```env
REACT_APP_API_URL=https://your-api-domain.com
```

### Deployment Checklist

- [ ] Environment variables configured
- [ ] PDF file uploaded to backend
- [ ] System initialized (`npm run init-system`)
- [ ] CORS configured for frontend domain
- [ ] HTTPS enabled
- [ ] Rate limiting enabled
- [ ] Error logging configured
- [ ] Monitoring set up

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Add tests for new features
- Update documentation
- Run tests before submitting PR
- Write clear commit messages

---

## 📝 License

This project is licensed under the MIT License.

---

## 👏 Acknowledgments

- **LangChain** for the amazing LLM orchestration framework
- **OpenAI** for GPT-3.5 and embeddings API
- **FAISS** for efficient vector similarity search
- **React** team for the excellent UI framework
- Philippine History scholars for the knowledge base

---

## 🎯 Project Stats

- **Total Lines of Code**: 8,500+
- **Test Coverage**: 55%+
- **Lighthouse Score**: 92
- **Accessibility**: WCAG 2.1 AA
- **Response Time**: 3-5 seconds
- **Supported Browsers**: Chrome, Firefox, Safari, Edge
- **Development Time**: 10 days
- **Team Size**: 1 developer

---

**Built with ❤️ for Philippine History Education**
