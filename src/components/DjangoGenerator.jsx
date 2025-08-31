import { useState } from 'react'
import { generateSecureRandom, copyToClipboard } from '../utils/crypto'

function DjangoGenerator() {
  const [length, setLength] = useState(50)
  const [secret, setSecret] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [buttonText, setButtonText] = useState('Generate Django Secret')

  const generateDjangoSecret = async () => {
    // Django uses these characters in SECRET_KEY
    const charset = 'abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(-_=+)'
    
    try {
      setIsGenerating(true)
      const newSecret = generateSecureRandom(length, charset)
      setSecret(newSecret)
      
      // Visual feedback
      setButtonText('✅ Generated!')
      setTimeout(() => {
        setButtonText('Generate Django Secret')
      }, 2000)
      
    } catch (error) {
      console.error('Error generating Django secret:', error)
      alert('Error generating Django secret. Please try again.')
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
      <h2>🐍 Django Secret Key Generator</h2>
      <p>Generate secure secret keys for Django applications</p>
      
      <div className="input-group">
        <label htmlFor="django-length">Key Length:</label>
        <select 
          id="django-length" 
          value={length} 
          onChange={(e) => setLength(parseInt(e.target.value))}
        >
          <option value="32">32 characters</option>
          <option value="50">50 characters (Django default)</option>
          <option value="64">64 characters</option>
          <option value="128">128 characters</option>
        </select>
      </div>
      
      <button 
        id="generate-django"
        onClick={generateDjangoSecret} 
        disabled={isGenerating}
        className={`generate-btn ${isGenerating ? 'loading' : ''}`}
      >
        {buttonText}
      </button>
      
      <div className="result-container">
        <textarea 
          id="django-result" 
          value={secret}
          readOnly 
          placeholder="Your Django secret key will appear here..."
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

export default DjangoGenerator