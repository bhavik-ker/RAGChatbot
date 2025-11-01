# 📚 Philippine History RAG Chatbot - User Guide

Welcome to the Philippine History RAG Chatbot! This guide will help you get the most out of your experience exploring Philippine History through AI-powered conversations.

---

## 🎯 What is this Chatbot?

This chatbot is an **intelligent question-answering system** that uses **Retrieval-Augmented Generation (RAG)** to provide accurate answers about Philippine History. Unlike general chatbots, it:

- ✅ **Retrieves information** from actual historical documents
- ✅ **Cites sources** so you can verify the information
- ✅ **Maintains conversation context** for natural dialogue
- ✅ **Admits when it doesn't know** rather than making things up

---

## 🚀 Getting Started

### Accessing the Chatbot

1. Open your web browser
2. Navigate to `http://localhost:3000` (or your deployed URL)
3. You'll see the chat interface with a welcome message

### First Steps

1. **Read the welcome message** to understand what the chatbot can do
2. **Try a suggested question** by clicking one of the 6 category cards
3. **Wait for the response** (typically 3-5 seconds)
4. **Review the answer and sources** provided

---

## 💡 How to Ask Questions

### Types of Questions

**✅ Good Questions:**
- "When did the EDSA Revolution happen?"
- "Who was José Rizal and what were his contributions?"
- "Tell me about the Spanish colonization period"
- "What happened during the Battle of Mactan?"
- "Explain the significance of the Katipunan"

**❌ Questions to Avoid:**
- Questions outside Philippine History ("What is the capital of France?")
- Very vague questions ("Tell me about history")
- Questions requiring real-time information ("Who is the current president?")
- Personal opinions ("Was Rizal the best hero?")

### Question Strategies

#### 1. Start Broad, Then Go Specific
```
You: "Tell me about the EDSA Revolution"
Bot: [Provides overview with context]

You: "Who were the key leaders?"
Bot: [Lists leaders with details]

You: "What role did Cardinal Sin play?"
Bot: [Focuses on Cardinal Sin's specific role]
```

#### 2. Ask for Connections
```
You: "How did the Spanish colonization affect Filipino culture?"
Bot: [Explains cultural impacts]

You: "What about the relationship with religion?"
Bot: [Connects colonization to religious changes]
```

#### 3. Request Clarification
```
You: "Tell me about José Rizal"
Bot: [General information]

You: "What were his most famous works?"
Bot: [Focuses on literary works]
```

---

## 🎨 Using the Interface

### Suggested Questions

**What are they?**
- 6 pre-made questions covering different historical periods
- Designed to help you explore various topics
- Great starting points if you're not sure what to ask

**How to use:**
1. Click any of the 6 category cards
2. The question automatically fills the input box
3. Click "Send" or press Enter
4. The bot responds with relevant information

**Categories:**
- 🗳️ **Modern History**: EDSA Revolution
- 📚 **Heroes**: José Rizal
- ⛵ **Colonial Period**: Spanish colonization
- ⚔️ **Pre-Colonial**: Battle of Mactan
- 🔥 **Revolution**: Katipunan movement
- 🌍 **World Wars**: WWII in the Philippines

### Message Input

**Features:**
- **Auto-resize**: Textbox grows as you type longer messages
- **Character counter**: Shows remaining characters (1000 max)
- **Clear button**: ❌ icon to quickly clear your input
- **Send button**: 📤 icon to submit your question

**Keyboard Shortcuts:**
- `Enter`: Send message
- `Shift + Enter`: New line
- `Escape`: Clear input field
- `Ctrl/Cmd + L`: Clear input field

### Theme Toggle

**Switching Themes:**
1. Click the sun (☀️) or moon (🌙) icon in the header
2. Interface instantly switches between light and dark modes
3. Your preference is saved for next time

**Auto-detection:**
- On first visit, the chatbot detects your system theme preference
- Changes automatically if you update your system settings

### Conversation Management

**Clear Conversation:**
- Click the "Clear" button in the header
- Confirms you want to start fresh
- Removes all messages and resets conversation history
- Suggested questions reappear

**Conversation Persistence:**
- Your conversation is automatically saved
- Reload the page and your messages are still there
- Stays until you clear it or clear browser data

---

## 📖 Understanding Responses

### Answer Structure

Each bot response contains:

1. **Main Answer**
   - Direct answer to your question
   - Contextual information from the knowledge base
   - Written in clear, accessible language

2. **Source Citations**
   - Page numbers from the source document
   - Brief excerpt from each source
   - Helps you verify the information

### Reading Source Citations

```
Sources:
📄 Page 45: "The EDSA Revolution occurred in 1986..."
📄 Page 46: "Millions of Filipinos participated..."
```

**What this means:**
- The information came from pages 45 and 46
- You can reference these pages in the original document
- Multiple sources indicate comprehensive coverage

### Loading Indicators

**Multi-stage Process:**
1. 🔍 **"Searching documents..."** - Finding relevant content
2. 🧠 **"Analyzing content..."** - Processing information
3. ✍️ **"Generating response..."** - Creating answer

**Why it takes 3-5 seconds:**
- System searches through hundreds of document chunks
- Retrieves most relevant 5 chunks
- Builds context and generates accurate response
- Quality takes time!

---

## 🎯 Best Practices

### ✅ Do This

1. **Ask Specific Questions**
   - "When was Rizal executed?" ✅
   - vs. "Tell me about Rizal" (too broad)

2. **Use Follow-up Questions**
   - Build on previous answers
   - The bot remembers your conversation

3. **Check Sources**
   - Verify information with provided page numbers
   - Cross-reference with original documents

4. **Explore Categories**
   - Try all 6 suggested question types
   - Discover different historical periods

5. **Be Patient**
   - Wait for complete responses
   - Quality answers take 3-5 seconds

### ❌ Avoid This

1. **Don't Ask Multiple Questions at Once**
   - "When was EDSA and who were the leaders and what happened?" ❌
   - Ask one at a time for better answers

2. **Don't Expect Instant Responses**
   - RAG pipeline needs time to search and generate
   - Wait for the loading indicator to complete

3. **Don't Ask for Opinions**
   - "Was Rizal better than Bonifacio?" ❌
   - Ask factual questions instead

4. **Don't Send Empty Messages**
   - System will prompt you to enter a question

5. **Don't Exceed Character Limit**
   - Keep questions under 1000 characters
   - Counter shows remaining space

---

## 🔍 Advanced Features

### Multi-turn Conversations

**What it is:**
- Bot remembers your previous questions
- Understands context from earlier in the conversation
- Can reference past topics without re-explaining

**Example:**
```
Turn 1:
You: "Tell me about the Philippine Revolution"
Bot: [Explains revolution of 1896-1898]

Turn 2:
You: "What weapons did they use?"
Bot: "During the Philippine Revolution we just discussed, 
      the revolutionaries used bolos, rifles, and cannons..."
```

**How to use it:**
- Ask an initial broad question
- Follow up with specific details
- Use pronouns like "they," "it," "this event"
- Bot connects to previous context

### Source Verification

**Why it matters:**
- Ensures information accuracy
- Allows you to learn more
- Supports academic research

**How to verify:**
1. Note the page numbers in "Sources"
2. Reference the original PDF document
3. Read the full context around the excerpt
4. Cross-reference with other sources

### Conversation Export

**Coming Soon:**
- Download conversation as PDF
- Save interesting Q&A sessions
- Share with students or colleagues

---

## 🐛 Troubleshooting

### Common Issues

#### "No response received"
**Cause:** Backend server not running or network issue  
**Solution:**
- Check if backend is running (`npm run dev` in backend folder)
- Verify frontend can reach backend (check console for errors)
- Ensure OPENAI_API_KEY is set correctly

#### "System not initialized"
**Cause:** Vector store not created  
**Solution:**
- Run `npm run init-system` in backend folder
- Wait for initialization to complete
- Restart backend server

#### "Suggested questions not showing"
**Cause:** Already in a conversation  
**Solution:**
- Click "Clear" button to reset
- Suggested questions reappear

#### "Theme not switching"
**Cause:** JavaScript issue or cache problem  
**Solution:**
- Hard refresh (Ctrl+F5 or Cmd+Shift+R)
- Clear browser cache
- Try different browser

#### "Conversation not saving"
**Cause:** localStorage disabled or full  
**Solution:**
- Enable localStorage in browser settings
- Clear browser data to free space
- Use private/incognito mode

### Error Messages

| Message | Meaning | Action |
|---------|---------|--------|
| "Query is required" | Empty message sent | Type a question first |
| "Query too long" | Exceeded 1000 characters | Shorten your question |
| "Failed to generate response" | Server error | Try again or check logs |
| "Vector store not ready" | System not initialized | Run init-system script |

---

## 📚 Learning Resources

### Understanding RAG

**What is RAG?**
- Stands for "Retrieval-Augmented Generation"
- Combines document search with AI generation
- More accurate than pure AI responses

**How it works:**
1. Your question → Converted to numbers (embedding)
2. Search → Find similar content in knowledge base
3. Context → Build context from relevant chunks
4. Generate → AI creates answer based on context
5. Response → Return answer with sources

### Philippine History Topics

**Major Periods Covered:**
- Pre-Colonial Era (Before 1565)
- Spanish Colonial Period (1565-1898)
- Philippine Revolution (1896-1898)
- American Period (1898-1946)
- Japanese Occupation (1942-1945)
- Post-War & Modern Era (1946-present)

**Key Events:**
- Battle of Mactan (1521)
- Spanish Colonization (1565)
- Katipunan Formation (1892)
- Philippine Revolution (1896)
- Philippine-American War (1899)
- World War II (1941-1945)
- EDSA Revolution (1986)

---

## 💬 Feedback and Support

### How to Provide Feedback

- Report bugs or issues
- Suggest new features
- Share interesting conversations
- Request additional topics

### Getting Help

1. **Check this User Guide** - Common questions answered
2. **Review API Documentation** - Technical details
3. **Check GitHub Issues** - Known problems and solutions
4. **Contact Support** - For persistent issues

---

## 🎓 Tips for Students and Educators

### For Students

**Research:**
- Use chatbot for quick historical facts
- Verify with cited page numbers
- Include sources in your bibliography
- Cross-reference with other materials

**Study:**
- Ask clarifying questions about topics
- Request connections between events
- Explore cause-and-effect relationships
- Test your knowledge with questions

**Essays:**
- Get background information
- Find relevant historical context
- Discover interesting angles
- Note page numbers for citations

### For Educators

**Classroom Use:**
- Demonstrate RAG technology
- Supplement textbook material
- Encourage critical thinking
- Teach source verification

**Assignments:**
- Have students verify chatbot answers
- Compare with traditional research
- Analyze source citations
- Discuss AI limitations

**Discussion Prompts:**
- How accurate are AI responses?
- Why are source citations important?
- What are RAG limitations?
- How can AI support learning?

---

## 🔐 Privacy and Data

### What We Collect
- **Conversation History**: Stored in your browser only
- **No Personal Information**: We don't collect names, emails, etc.
- **No Account Required**: Use anonymously

### Data Storage
- **LocalStorage**: Conversations saved in your browser
- **No Cloud Sync**: Data doesn't leave your device
- **Clear Anytime**: Use "Clear" button to delete

### API Usage
- **OpenAI**: Queries sent to OpenAI for processing
- **No Storage**: OpenAI doesn't store your queries (per their policy)
- **Privacy**: Follow OpenAI's privacy policy

---

## 🌟 Quick Start Checklist

- [ ] Open chatbot in browser
- [ ] Read welcome message
- [ ] Try a suggested question
- [ ] Wait for response
- [ ] Check source citations
- [ ] Ask a follow-up question
- [ ] Try different categories
- [ ] Toggle theme (optional)
- [ ] Clear conversation when done

---

**Happy Learning! 🇵🇭**

Explore Philippine History with confidence using AI-powered intelligence combined with verified historical sources.
