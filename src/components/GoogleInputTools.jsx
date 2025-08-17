import { useEffect, useRef, useState } from 'react'

const GoogleInputTools = ({ 
  value = '', 
  onTextChange, 
  placeholder = "Type in your language...", 
  className = '' 
}) => {
  const inputRef = useRef(null)
  const [isGoogleInputReady, setIsGoogleInputReady] = useState(false)

  useEffect(() => {
    // Check if Google Input Tools is already loaded
    if (window.google && window.google.elements) {
      initializeInputTools()
      return
    }

    // Load Google Input Tools if not already loaded
    const loadGoogleInputTools = () => {
      const script = document.createElement('script')
      script.src = 'https://www.google.com/inputtools/request?text=transliteration_en_hi&ime=transliteration_en_hi&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demoPageCC'
      script.async = true
      
      script.onload = () => {
        // Wait a bit for the script to initialize
        setTimeout(() => {
          initializeInputTools()
        }, 1000)
      }
      
      script.onerror = () => {
        console.warn('Failed to load Google Input Tools')
        setIsGoogleInputReady(false)
      }
      
      document.head.appendChild(script)
      
      return () => {
        try {
          document.head.removeChild(script)
        } catch (e) {
          // Script might already be removed
        }
      }
    }

    const cleanup = loadGoogleInputTools()
    return cleanup
  }, [])

  const initializeInputTools = () => {
    try {
      if (inputRef.current && window.google && window.google.elements) {
        // Enable transliteration on the input field
        window.google.elements.transliteration.enableTransliteration([
          {
            sourceLanguage: 'en',
            destinationLanguage: ['hi', 'bn', 'ta', 'te', 'ml', 'kn'], // Multiple Indian languages
            shortcutKey: 'ctrl+g',
            transliterationEnabled: true
          }
        ])
        
        setIsGoogleInputReady(true)
      }
    } catch (error) {
      console.warn('Error initializing Google Input Tools:', error)
    }
  }

  const handleInputChange = (e) => {
    const newValue = e.target.value
    onTextChange(newValue)
  }

  const handleKeyDown = (e) => {
    // Ctrl+G to toggle transliteration (if Google Input Tools is available)
    if (e.ctrlKey && e.key === 'g' && isGoogleInputReady) {
      e.preventDefault()
      // Toggle transliteration - this will be handled by Google Input Tools
    }
  }

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`input-multilingual ${className}`}
        autoComplete="off"
        spellCheck="false"
      />
      
      {/* Language indicator */}
      {isGoogleInputReady && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <span 
            className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded"
            title="Press Ctrl+G to toggle transliteration"
          >
            🌐 हिं/EN
          </span>
        </div>
      )}
      
      {/* Fallback message if Google Input Tools fails to load */}
      {!isGoogleInputReady && value && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <span className="text-xs text-gray-400">
            EN
          </span>
        </div>
      )}
    </div>
  )
}

export default GoogleInputTools
