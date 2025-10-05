import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Upload from './pages/Upload';
import Results from './pages/Results';

function App() {
  const [theme, setTheme] = useState('light');
 
  useEffect(() => {
    // Apply theme to document
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
 
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };
 
  return (
    <Router>
      <div className={theme === 'dark' ? 'dark' : ''}>
        <div className="min-h-screen bg-background text-foreground">
          <Routes>
            <Route path="/" element={<Index theme={theme} toggleTheme={toggleTheme} />} />
            <Route path="/upload" element={<Upload theme={theme} toggleTheme={toggleTheme} />} />
            <Route path="/results" element={<Results theme={theme} toggleTheme={toggleTheme} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;