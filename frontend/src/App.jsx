import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import ChatInterface from './components/ChatInterface';
import './styles/themes.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <ChatInterface />
      </div>
    </ThemeProvider>
  );
}

export default App;
