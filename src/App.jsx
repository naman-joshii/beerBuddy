import { useState, useEffect } from 'react'
import { Search, Loader2, Sparkles } from 'lucide-react'
import GoogleInputTools from './components/GoogleInputTools'
import RecommendationsList from './components/RecommendationsList'
import Header from './components/Header'
import { beverageAPI } from './services/api'
import './App.css'

function App() {
  const [userInput, setUserInput] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Handle search with debouncing
  useEffect(() => {
    if (userInput.trim().length > 2) {
      const timer = setTimeout(() => {
        handleSearch(userInput)
      }, 800)
      
      return () => clearTimeout(timer)
    } else {
      setRecommendations([])
    }
  }, [userInput])

  const handleSearch = async (prompt) => {
    if (!prompt.trim()) return
    
    setLoading(true)
    setError(null)
    
    try {
      const data = await beverageAPI.getRecommendations(prompt)
      setRecommendations(data.recommendations || [])
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      setError('Failed to get recommendations. Please try again!')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (value) => {
    setUserInput(value)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Search Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-primary-500 mr-2" />
            <h1 className="text-4xl font-bold text-gray-800">
              Find Your Perfect Beverage
            </h1>
          </div>
          
          <p className="text-lg text-gray-600 mb-4">
            Tell us what you're craving in your language, and we'll recommend the perfect drink!
          </p>
          
          {/* Frontend-only mode indicator */}
          <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm mb-6">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            Frontend Demo Mode - Using Sample Data
          </div>

          {/* Search Input with Google Input Tools */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            
            <GoogleInputTools
              value={userInput}
              onTextChange={handleInputChange}
              placeholder="मुझे मीठा और ठंडा कुछ चाहिए... / I want something sweet and cold..."
              className="pl-12 pr-4"
            />
          </div>

          {/* Loading Indicator */}
          {loading && (
            <div className="flex items-center justify-center mt-6">
              <Loader2 className="w-6 h-6 text-primary-500 animate-spin mr-2" />
              <span className="text-primary-600">Finding perfect beverages for you...</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg max-w-2xl mx-auto">
              <p className="text-red-700">{error}</p>
            </div>
          )}
        </div>

        {/* Recommendations Section */}
        <RecommendationsList 
          recommendations={recommendations} 
          loading={loading}
          userInput={userInput}
        />
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p>🍺 Beer Buddy AI - Your AI-powered beverage companion</p>
        </div>
      </footer>
    </div>
  )
}

export default App
