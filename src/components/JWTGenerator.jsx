import { useState } from 'react'
import { generateSecureRandom, copyToClipboard } from '../utils/crypto'

function JWTGenerator() {
  const [length, setLength] = useState(64)
  const [secret, setSecret] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [buttonText, setButtonText] = useState('Generate JWT Secret')

  const generateJWTSecret = async () => {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    
    try {
      setIsGenerating(true)
      const newSecret = generateSecureRandom(length, charset)
      setSecret(newSecret)
      
      // Visual feedback
      setButtonText('✅ Generated!')
      setTimeout(() => {
        setButtonText('Generate JWT Secret')
      }, 2000)
      
    } catch (error) {
      console.error('Error generating JWT secret:', error)
      alert('Error generating JWT secret. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = async () => {
    if (!secret) return
    
    const success = await copyToClipboard(secret)
    if (success) {
      // Visual feedback for copy
      const originalText = buttonText
      setButtonText('📋 Copied!')
      setTimeout(() => {
        setButtonText(originalText)
      }, 1500)
    } else {
      alert('Failed to copy to clipboard')
    }
  }

  return (
    <section className="generator-section">
      <h2>🔑 JWT Secret Generator</h2>
      <p>Generate cryptographically secure secrets for JSON Web Token signing</p>
      
      <div className="input-group">
        <label htmlFor="jwt-length">Secret Length:</label>
        <select 
          id="jwt-length" 
          value={length} 
          onChange={(e) => setLength(parseInt(e.target.value))}
        >
          <option value="32">32 characters</option>
          <option value="64">64 characters (recommended)</option>
          <option value="128">128 characters</option>
          <option value="256">256 characters</option>
        </select>
      </div>
      
      <button 
        id="generate-jwt"
        onClick={generateJWTSecret} 
        disabled={isGenerating}
        className={`generate-btn ${isGenerating ? 'loading' : ''}`}
      >
        {buttonText}
      </button>
      
      <div className="result-container">
        <textarea 
          id="jwt-result" 
          value={secret}
          readOnly 
          placeholder="Your JWT secret will appear here..."
          rows="3"
        />
        <button 
          onClick={handleCopy} 
          disabled={!secret}
          className="copy-btn"
        >
          📋 Copy
        </button>
      </div>
    </section>
  )
}

export default JWTGenerator