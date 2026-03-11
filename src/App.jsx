import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Countries from './components/Countries';
import CountryDetail from './components/CountryDetail';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const themeStyle = {
    backgroundColor: darkMode ? '#373737' : '#fafafa',
    color: darkMode ? '#ffffff' : '#010101',
    with:'100%',
    minHeight: '100vh',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={themeStyle}>
      <Router>
        <nav style={{ 
          padding: '20px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          backgroundColor: darkMode ? '#222515' : '#ffffff'
        }}>
          <h2>Fin d d-Dowal?</h2>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            style={{ cursor: 'pointer', padding: '10px', borderRadius: '5px', border: 'none' }}
          >
            {darkMode ? ' Light Mode' : ' Dark Mode'}
          </button>
        </nav>

        <Routes>
          <Route path="/" element={<Countries darkMode={darkMode} />} />
          <Route path="/country/:name" element={<CountryDetail darkMode={darkMode} />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;