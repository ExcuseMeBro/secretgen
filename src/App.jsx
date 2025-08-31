import { useState, useEffect, useCallback } from 'react'
import JWTGenerator from './components/JWTGenerator'
import DjangoGenerator from './components/DjangoGenerator'
import PasswordGenerator from './components/PasswordGenerator'
import './App.css'

function App() {
  // Check for Crypto API availability
  useEffect(() => {
    if (!window.crypto || !window.crypto.getRandomValues) {
      console.error('Crypto API not available. Secrets may not be cryptographically secure.');
      alert('Warning: Your browser does not support secure random generation. Please use a modern browser for maximum security.');
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey)) {
        switch(event.key) {
          case '1':
            event.preventDefault();
            document.getElementById('generate-jwt')?.click();
            break;
          case '2':
            event.preventDefault();
            document.getElementById('generate-django')?.click();
            break;
          case '3':
            event.preventDefault();
            document.getElementById('generate-password')?.click();
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>🔐 Secret Generator</h1>
        <p>Generate secure JWT secrets, Django secret keys, and strong passwords</p>
      </header>

      <main className="main">
        <JWTGenerator />
        <DjangoGenerator />
        <PasswordGenerator />
      </main>

      <footer className="footer">
        <div className="usage-tips">
          <h3>💡 Usage Tips</h3>
          <ul>
            <li><strong>JWT Secrets:</strong> Use for signing JSON Web Tokens in your applications</li>
            <li><strong>Django Keys:</strong> Perfect for Django's SECRET_KEY setting</li>
            <li><strong>Strong Passwords:</strong> Customize length and character types for maximum security</li>
            <li><strong>Keyboard Shortcuts:</strong> Ctrl/Cmd + 1 (JWT), Ctrl/Cmd + 2 (Django), Ctrl/Cmd + 3 (Password)</li>
          </ul>
        </div>
        
        <div className="security-note">
          <h3>🔒 Security & Privacy</h3>
          <p>All secrets are generated locally in your browser using the Web Crypto API. No data is sent to any server.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
