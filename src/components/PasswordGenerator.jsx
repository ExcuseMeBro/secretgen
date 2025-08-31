import { useState, useEffect } from 'react'
import { generateSecureRandom, copyToClipboard, calculatePasswordStrength } from '../utils/crypto'

function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [password, setPassword] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [buttonText, setButtonText] = useState('Generate Strong Password')
  const [strength, setStrength] = useState({ score: 0, label: 'No Password', entropy: 0 })
  
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false
  })

  // Update strength when password changes
  useEffect(() => {
    const newStrength = calculatePasswordStrength(password)
    setStrength(newStrength)
  }, [password])

  const generatePassword = async () => {
    // Build character set based on options
    let charset = ''
    
    if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz'
    if (options.numbers) charset += '0123456789'
    if (options.symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    
    // Remove ambiguous characters if requested
    if (options.excludeAmbiguous) {
      charset = charset.replace(/[0O1lI]/g, '')
    }
    
    // Validate that at least one character type is selected
    if (!charset) {
      alert('Please select at least one character type.')
      return
    }
    
    try {
      setIsGenerating(true)
      const newPassword = generateSecureRandom(length, charset)
      setPassword(newPassword)
      
      // Visual feedback
      setButtonText('✅ Generated!')
      setTimeout(() => {
        setButtonText('Generate Strong Password')
      }, 2000)
      
    } catch (error) {
      console.error('Error generating password:', error)
      alert('Error generating password. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = async () => {
    if (!password) return
    
    const success = await copyToClipboard(password)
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

  const handleOptionChange = (option) => {
    setOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }))
  }

  const getStrengthColor = () => {
    if (strength.score >= 8) return '#059669' // green-600
    if (strength.score >= 6) return '#16a34a' // green-500
    if (strength.score >= 4) return '#eab308' // yellow-500
    if (strength.score >= 2) return '#f97316' // orange-500
    return '#dc2626' // red-600
  }

  return (
    <section className="generator-section">
      <h2>🔒 Strong Password Generator</h2>
      <p>Generate cryptographically secure passwords with customizable options</p>
      
      <div className="password-options">
        <div className="input-group">
          <label htmlFor="password-length">Length: {length}</label>
          <input 
            type="range" 
            id="password-length"
            min="8" 
            max="128" 
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="length-slider"
          />
          <span className="length-display">{length} characters</span>
        </div>
        
        <div className="checkbox-group">
          <label className="checkbox-item">
            <input 
              type="checkbox" 
              checked={options.uppercase}
              onChange={() => handleOptionChange('uppercase')}
            />
            <span className="checkmark"></span>
            Uppercase (A-Z)
          </label>
          
          <label className="checkbox-item">
            <input 
              type="checkbox" 
              checked={options.lowercase}
              onChange={() => handleOptionChange('lowercase')}
            />
            <span className="checkmark"></span>
            Lowercase (a-z)
          </label>
          
          <label className="checkbox-item">
            <input 
              type="checkbox" 
              checked={options.numbers}
              onChange={() => handleOptionChange('numbers')}
            />
            <span className="checkmark"></span>
            Numbers (0-9)
          </label>
          
          <label className="checkbox-item">
            <input 
              type="checkbox" 
              checked={options.symbols}
              onChange={() => handleOptionChange('symbols')}
            />
            <span className="checkmark"></span>
            Symbols (!@#$%^&*)
          </label>
          
          <label className="checkbox-item">
            <input 
              type="checkbox" 
              checked={options.excludeAmbiguous}
              onChange={() => handleOptionChange('excludeAmbiguous')}
            />
            <span className="checkmark"></span>
            Exclude ambiguous (0, O, l, I)
          </label>
        </div>
      </div>
      
      <button 
        id="generate-password"
        onClick={generatePassword} 
        disabled={isGenerating}
        className={`generate-btn ${isGenerating ? 'loading' : ''}`}
      >
        {buttonText}
      </button>
      
      <div className="result-container">
        <textarea 
          id="password-result" 
          value={password}
          readOnly 
          placeholder="Your strong password will appear here..."
          rows="3"
        />
        <button 
          onClick={handleCopy} 
          disabled={!password}
          className="copy-btn"
        >
          📋 Copy
        </button>
      </div>
      
      {password && (
        <div className="password-strength">
          <div className="strength-label">
            Strength: <span style={{ color: getStrengthColor() }}>{strength.label}</span>
            <span className="entropy">({strength.entropy} bits entropy)</span>
          </div>
          <div className="strength-bar">
            <div 
              className="strength-fill"
              style={{ 
                width: `${(strength.score / 10) * 100}%`,
                backgroundColor: getStrengthColor()
              }}
            ></div>
          </div>
        </div>
      )}
    </section>
  )
}

export default PasswordGenerator