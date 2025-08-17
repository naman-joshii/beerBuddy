import { useState, useEffect, useRef } from 'react'

const useGoogleInput = () => {
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState(null)
  const scriptLoaded = useRef(false)

  useEffect(() => {
    // Check if already loaded
    if (window.google && window.google.elements && window.google.elements.transliteration) {
      setIsReady(true)
      return
    }

    // Avoid loading script multiple times
    if (scriptLoaded.current) return
    
    const loadScript = async () => {
      try {
        scriptLoaded.current = true
        
        // Create script element
        const script = document.createElement('script')
        script.src = 'https://www.google.com/inputtools/request?text=transliteration_en_hi&ime=transliteration_en_hi&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demoPageCC'
        script.async = true
        
        // Promise wrapper for script loading
        const scriptPromise = new Promise((resolve, reject) => {
          script.onload = resolve
          script.onerror = reject
        })
        
        document.head.appendChild(script)
        await scriptPromise
        
        // Wait for Google Input Tools to initialize
        let attempts = 0
        const maxAttempts = 10
        
        const checkReady = () => {
          if (window.google && window.google.elements && window.google.elements.transliteration) {
            setIsReady(true)
          } else if (attempts < maxAttempts) {
            attempts++
            setTimeout(checkReady, 500)
          } else {
            setError('Failed to initialize Google Input Tools')
          }
        }
        
        setTimeout(checkReady, 1000)
        
      } catch (err) {
        setError('Failed to load Google Input Tools script')
        console.warn('Google Input Tools load error:', err)
      }
    }

    loadScript()
    
    // Cleanup function
    return () => {
      // Note: We don't remove the script as it might be used by other components
    }
  }, [])

  const enableTransliteration = (elementId, languages = ['hi', 'bn', 'ta', 'te']) => {
    if (!isReady) {
      console.warn('Google Input Tools not ready yet')
      return false
    }

    try {
      const options = {
        sourceLanguage: 'en',
        destinationLanguage: languages,
        shortcutKey: 'ctrl+g',
        transliterationEnabled: true
      }

      window.google.elements.transliteration.enableTransliteration([elementId], options)
      return true
    } catch (err) {
      console.error('Failed to enable transliteration:', err)
      return false
    }
  }

  const disableTransliteration = () => {
    if (!isReady) return false

    try {
      window.google.elements.transliteration.disableTransliteration()
      return true
    } catch (err) {
      console.error('Failed to disable transliteration:', err)
      return false
    }
  }

  return {
    isReady,
    error,
    enableTransliteration,
    disableTransliteration
  }
}

export default useGoogleInput
