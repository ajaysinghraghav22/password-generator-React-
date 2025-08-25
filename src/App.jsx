import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(12)
  const [numAllow, setNumAllow] = useState(true)
  const [charAllow, setCharAllow] = useState(true)
  const [uppercaseAllow, setUppercaseAllow] = useState(true)
  const [password, setPassword] = useState("")
  const [strength, setStrength] = useState("")
  const [copied, setCopied] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  
  const passwordRef = useRef(null)

  // Password strength calculator
  const calculateStrength = useCallback((pass) => {
    if (pass.length === 0) return ""
    
    let strengthValue = 0
    if (pass.length >= 8) strengthValue += 1
    if (pass.length >= 12) strengthValue += 1
    if (pass.length >= 16) strengthValue += 1
    
    if (/[A-Z]/.test(pass)) strengthValue += 1
    if (/[0-9]/.test(pass)) strengthValue += 1
    if (/[^A-Za-z0-9]/.test(pass)) strengthValue += 1
    
    if (strengthValue <= 2) return "Weak"
    if (strengthValue <= 4) return "Medium"
    return "Strong"
  }, [])

  // Password generator
  const generatePassword = useCallback(() => {
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyz"
    
    if (uppercaseAllow) str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (numAllow) str += "0123456789"
    if (charAllow) str += "!@#$%^&*()_+-=[]{}|;:,.<>?/"
    
    for (let i = 0; i < length; i++) {
      const charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }
    
    setPassword(pass)
    setStrength(calculateStrength(pass))
  }, [length, numAllow, charAllow, uppercaseAllow, calculateStrength])

  // Copy to clipboard
  const copyToClipboard = useCallback(() => {
    if (passwordRef.current) {
      passwordRef.current.select()
      document.execCommand('copy')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [password])

  // Generate password on component mount and when dependencies change
  useEffect(() => {
    generatePassword()
  }, [generatePassword])

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <div className="container">
        <h1>Password Generator</h1>
        <p className="subtitle">Create strong and secure passwords</p>
        
        <div className="password-display">
          <input
            type="text"
            value={password}
            className="password-input"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button 
            className={`copy-btn ${copied ? 'copied' : ''}`}
            onClick={copyToClipboard}
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
        
        <div className="strength-meter">
          <div className="strength-label">Strength: <span className={strength.toLowerCase()}>{strength}</span></div>
          <div className="meter-bar">
            <div 
              className={`meter-fill ${strength.toLowerCase()}`}
              style={{width: 
                strength === "Weak" ? '33%' : 
                strength === "Medium" ? '66%' : '100%'
              }}
            ></div>
          </div>
        </div>
        
        <div className="settings-panel">
          <div className="setting">
            <label htmlFor="length">Length: {length}</label>
            <input
              type="range"
              id="length"
              min="4"
              max="32"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
          </div>
          
          <div className="setting">
            <input
              type="checkbox"
              id="uppercase"
              checked={uppercaseAllow}
              onChange={() => setUppercaseAllow(!uppercaseAllow)}
            />
            <label htmlFor="uppercase">Uppercase Letters</label>
          </div>
          
          <div className="setting">
            <input
              type="checkbox"
              id="numbers"
              checked={numAllow}
              onChange={() => setNumAllow(!numAllow)}
            />
            <label htmlFor="numbers">Numbers</label>
          </div>
          
          <div className="setting">
            <input
              type="checkbox"
              id="symbols"
              checked={charAllow}
              onChange={() => setCharAllow(!charAllow)}
            />
            <label htmlFor="symbols">Special Characters</label>
          </div>
        </div>
        
        <button className="generate-btn" onClick={generatePassword}>
          Generate New Password
        </button>
        
        <div className="theme-toggle">
          <button onClick={() => setDarkMode(!darkMode)}>
            Switch to {darkMode ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </div>
    </div>
  )
}

export default App