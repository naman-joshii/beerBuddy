import axios from 'axios'

// Configure base URL for your Flask backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
})

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method.toUpperCase()} request to: ${config.url}`)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('API Error Response:', error.response.data)
    } else if (error.request) {
      console.error('API Request Error:', error.request)
    } else {
      console.error('API Error:', error.message)
    }
    return Promise.reject(error)
  }
)

// API service methods
export const beverageAPI = {
  // Get beverage recommendations based on user prompt
  getRecommendations: async (prompt, preferences = {}) => {
    try {
      const response = await api.post('/recommend', {
        user_prompt: prompt,
        preferences: preferences,
        language: 'auto', // Auto-detect language
      })
      return response.data
    } catch (error) {
      // Mock data for development when backend is not available
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        console.warn('Backend not available, using mock data')
        return getMockRecommendations(prompt)
      }
      throw error
    }
  },

  // Get all available beverages
  getAllBeverages: async () => {
    try {
      const response = await api.get('/beverages')
      return response.data
    } catch (error) {
      console.warn('Using mock beverages data')
      return getMockBeverages()
    }
  },

  // Submit user feedback
  submitFeedback: async (beverageId, rating, feedback) => {
    try {
      const response = await api.post('/feedback', {
        beverage_id: beverageId,
        rating,
        feedback
      })
      return response.data
    } catch (error) {
      console.warn('Feedback submission failed:', error)
      return { success: false }
    }
  },

  // Get beverage details
  getBeverageDetails: async (beverageId) => {
    try {
      const response = await api.get(`/beverage/${beverageId}`)
      return response.data
    } catch (error) {
      console.warn('Using mock beverage details')
      return getMockBeverageDetails(beverageId)
    }
  }
}

// Mock data for development
const getMockRecommendations = (prompt) => {
  const mockRecommendations = [
    {
      id: 1,
      name: "Mango Lassi",
      description: "A creamy, sweet yogurt-based drink with fresh mango puree",
      type: "Smoothie",
      temperature: "Cold",
      sweetness: "Sweet",
      alcohol_content: 0,
      ingredients: ["Mango", "Yogurt", "Sugar", "Cardamom"],
      rating: 4.5,
      image_url: "/images/mango-lassi.jpg",
      match_reason: "Perfect sweet and cold beverage as requested"
    },
    {
      id: 2,
      name: "Iced Coffee",
      description: "Refreshing cold brew coffee served over ice",
      type: "Coffee",
      temperature: "Cold", 
      sweetness: "Mild",
      alcohol_content: 0,
      ingredients: ["Coffee beans", "Ice", "Water"],
      rating: 4.2,
      image_url: "/images/iced-coffee.jpg",
      match_reason: "Cold beverage with moderate sweetness"
    },
    {
      id: 3,
      name: "Fresh Lime Soda",
      description: "Tangy and refreshing lime soda with mint",
      type: "Soda",
      temperature: "Cold",
      sweetness: "Tangy",
      alcohol_content: 0,
      ingredients: ["Fresh lime", "Soda water", "Mint", "Salt"],
      rating: 4.0,
      image_url: "/images/lime-soda.jpg",
      match_reason: "Refreshing cold drink perfect for hot weather"
    }
  ]

  // Filter based on prompt keywords (simple mock logic)
  const promptLower = prompt.toLowerCase()
  if (promptLower.includes('cold') || promptLower.includes('ठंडा')) {
    return { recommendations: mockRecommendations }
  }
  
  return { recommendations: mockRecommendations.slice(0, 2) }
}

const getMockBeverages = () => {
  return {
    beverages: [
      { id: 1, name: "Mango Lassi", category: "Smoothie" },
      { id: 2, name: "Iced Coffee", category: "Coffee" },
      { id: 3, name: "Fresh Lime Soda", category: "Soda" }
    ]
  }
}

const getMockBeverageDetails = (id) => {
  const details = {
    1: { name: "Mango Lassi", description: "Sweet mango yogurt drink" },
    2: { name: "Iced Coffee", description: "Cold brew coffee" },
    3: { name: "Fresh Lime Soda", description: "Tangy lime drink" }
  }
  return details[id] || { name: "Unknown", description: "No details available" }
}

export default api
