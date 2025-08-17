/*
 * ==========================================
 * FRONTEND-ONLY MODE - NO BACKEND REQUIRED
 * ==========================================
 * 
 * All API calls have been commented out and replaced with mock data.
 * This allows the frontend to run independently without a backend server.
 * 
 * To re-enable backend functionality:
 * 1. Uncomment the axios import and api configuration
 * 2. Uncomment the actual API calls in beverageAPI methods
 * 3. Comment out or remove the mock data returns
 * 
 * ==========================================
 */

// BACKEND API CODE COMMENTED OUT - FRONTEND ONLY MODE
// import axios from 'axios'

// // Configure base URL for your Flask backend
// const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000'

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 10000, // 10 seconds timeout
// })

// // Add request interceptor for debugging
// api.interceptors.request.use(
//   (config) => {
//     console.log(`Making ${config.method.toUpperCase()} request to: ${config.url}`)
//     return config
//   },
//   (error) => {
//     return Promise.reject(error)
//   }
// )

// // Add response interceptor for error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       console.error('API Error Response:', error.response.data)
//     } else if (error.request) {
//       console.error('API Request Error:', error.request)
//     } else {
//       console.error('API Error:', error.message)
//     }
//     return Promise.reject(error)
//   }
// )

// API service methods - FRONTEND ONLY MODE (USING MOCK DATA ONLY)
export const beverageAPI = {
  // Get beverage recommendations based on user prompt
  getRecommendations: async (prompt, preferences = {}) => {
    // BACKEND API CALL COMMENTED OUT - USING MOCK DATA ONLY
    // try {
    //   const response = await api.post('/recommend', {
    //     user_prompt: prompt,
    //     preferences: preferences,
    //     language: 'auto', // Auto-detect language
    //   })
    //   return response.data
    // } catch (error) {
    //   // Mock data for development when backend is not available
    //   if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
    //     console.warn('Backend not available, using mock data')
    //     return getMockRecommendations(prompt)
    //   }
    //   throw error
    // }
    
    // Simulate API delay for realistic experience
    await new Promise(resolve => setTimeout(resolve, 800))
    console.log('Frontend-only mode: Using mock data for recommendations')
    return getMockRecommendations(prompt)
  },

  // Get all available beverages
  getAllBeverages: async () => {
    // BACKEND API CALL COMMENTED OUT
    // try {
    //   const response = await api.get('/beverages')
    //   return response.data
    // } catch (error) {
    //   console.warn('Using mock beverages data')
    //   return getMockBeverages()
    // }
    
    console.log('Frontend-only mode: Using mock beverages data')
    return getMockBeverages()
  },

  // Submit user feedback
  submitFeedback: async (beverageId, rating, feedback) => {
    // BACKEND API CALL COMMENTED OUT
    // try {
    //   const response = await api.post('/feedback', {
    //     beverage_id: beverageId,
    //     rating,
    //     feedback
    //   })
    //   return response.data
    // } catch (error) {
    //   console.warn('Feedback submission failed:', error)
    //   return { success: false }
    // }
    
    console.log('Frontend-only mode: Feedback submitted (not saved)', { beverageId, rating, feedback })
    return { success: true, message: 'Feedback received (frontend-only mode)' }
  },

  // Get beverage details
  getBeverageDetails: async (beverageId) => {
    // BACKEND API CALL COMMENTED OUT
    // try {
    //   const response = await api.get(`/beverage/${beverageId}`)
    //   return response.data
    // } catch (error) {
    //   console.warn('Using mock beverage details')
    //   return getMockBeverageDetails(beverageId)
    // }
    
    console.log('Frontend-only mode: Using mock beverage details')
    return getMockBeverageDetails(beverageId)
  }
}

// Enhanced Mock data for development - FRONTEND ONLY MODE
const getMockRecommendations = (prompt) => {
  const allMockRecommendations = [
    {
      id: 1,
      name: "Mango Lassi",
      description: "A creamy, sweet yogurt-based drink with fresh mango puree and aromatic cardamom",
      type: "Smoothie",
      temperature: "Cold",
      sweetness: "Sweet",
      alcohol_content: 0,
      ingredients: ["Mango", "Yogurt", "Sugar", "Cardamom", "Ice"],
      rating: 4.5,
      image_url: "/images/mango-lassi.jpg",
      match_reason: "Perfect sweet and cold beverage as requested - a traditional Indian favorite!"
    },
    {
      id: 2,
      name: "Iced Coffee",
      description: "Refreshing cold brew coffee served over ice with optional cream",
      type: "Coffee",
      temperature: "Cold", 
      sweetness: "Mild",
      alcohol_content: 0,
      ingredients: ["Coffee beans", "Ice", "Water", "Cream (optional)"],
      rating: 4.2,
      image_url: "/images/iced-coffee.jpg",
      match_reason: "Cold caffeinated beverage with moderate sweetness - perfect energy boost!"
    },
    {
      id: 3,
      name: "Fresh Lime Soda (Nimbu Paani)",
      description: "Tangy and refreshing lime soda with fresh mint and black salt",
      type: "Soda",
      temperature: "Cold",
      sweetness: "Tangy",
      alcohol_content: 0,
      ingredients: ["Fresh lime", "Soda water", "Mint", "Black salt", "Sugar"],
      rating: 4.0,
      image_url: "/images/lime-soda.jpg",
      match_reason: "Refreshing cold drink perfect for hot Indian weather - hydrating and delicious!"
    },
    {
      id: 4,
      name: "Masala Chai",
      description: "Traditional Indian spiced tea with milk, ginger, cardamom, and cinnamon",
      type: "Tea",
      temperature: "Hot",
      sweetness: "Sweet",
      alcohol_content: 0,
      ingredients: ["Black tea", "Milk", "Sugar", "Ginger", "Cardamom", "Cinnamon"],
      rating: 4.7,
      image_url: "/images/masala-chai.jpg",
      match_reason: "Classic Indian comfort drink with warming spices - perfect for any time!"
    },
    {
      id: 5,
      name: "Fresh Coconut Water",
      description: "Pure, natural coconut water straight from fresh coconuts",
      type: "Natural",
      temperature: "Cold",
      sweetness: "Natural",
      alcohol_content: 0,
      ingredients: ["Fresh coconut water", "Ice"],
      rating: 4.3,
      image_url: "/images/coconut-water.jpg",
      match_reason: "Natural electrolyte-rich drink - perfect for hydration and health!"
    },
    {
      id: 6,
      name: "Rose Milk",
      description: "Sweet and fragrant rose-flavored milk drink with a touch of cardamom",
      type: "Milk-based",
      temperature: "Cold",
      sweetness: "Sweet",
      alcohol_content: 0,
      ingredients: ["Milk", "Rose syrup", "Sugar", "Cardamom powder", "Ice"],
      rating: 4.1,
      image_url: "/images/rose-milk.jpg",
      match_reason: "Sweet and aromatic drink with a unique floral taste - very refreshing!"
    }
  ]

  // Enhanced filtering logic based on prompt keywords
  const promptLower = prompt.toLowerCase()
  let filteredRecommendations = [...allMockRecommendations]
  
  // Filter by temperature preferences
  if (promptLower.includes('cold') || promptLower.includes('ठंडा') || promptLower.includes('cool')) {
    filteredRecommendations = filteredRecommendations.filter(drink => drink.temperature === 'Cold')
  } else if (promptLower.includes('hot') || promptLower.includes('गर्म') || promptLower.includes('warm')) {
    filteredRecommendations = filteredRecommendations.filter(drink => drink.temperature === 'Hot')
  }
  
  // Filter by sweetness preferences
  if (promptLower.includes('sweet') || promptLower.includes('मीठा')) {
    filteredRecommendations = filteredRecommendations.filter(drink => 
      drink.sweetness === 'Sweet' || drink.sweetness === 'Natural'
    )
  } else if (promptLower.includes('tangy') || promptLower.includes('खट्टा')) {
    filteredRecommendations = filteredRecommendations.filter(drink => drink.sweetness === 'Tangy')
  }
  
  // Filter by drink type
  if (promptLower.includes('coffee') || promptLower.includes('कॉफी')) {
    filteredRecommendations = filteredRecommendations.filter(drink => drink.type === 'Coffee')
  } else if (promptLower.includes('tea') || promptLower.includes('चाय')) {
    filteredRecommendations = filteredRecommendations.filter(drink => drink.type === 'Tea')
  } else if (promptLower.includes('lassi') || promptLower.includes('smoothie')) {
    filteredRecommendations = filteredRecommendations.filter(drink => drink.type === 'Smoothie')
  }
  
  // If no specific matches, return a variety (limit to 3-4 recommendations)
  if (filteredRecommendations.length === 0) {
    filteredRecommendations = allMockRecommendations.slice(0, 3)
  } else if (filteredRecommendations.length > 4) {
    filteredRecommendations = filteredRecommendations.slice(0, 4)
  }
  
  return { recommendations: filteredRecommendations }
}

const getMockBeverages = () => {
  return {
    beverages: [
      { id: 1, name: "Mango Lassi", category: "Smoothie" },
      { id: 2, name: "Iced Coffee", category: "Coffee" },
      { id: 3, name: "Fresh Lime Soda", category: "Soda" },
      { id: 4, name: "Masala Chai", category: "Tea" },
      { id: 5, name: "Fresh Coconut Water", category: "Natural" },
      { id: 6, name: "Rose Milk", category: "Milk-based" }
    ]
  }
}

const getMockBeverageDetails = (id) => {
  const details = {
    1: { name: "Mango Lassi", description: "Sweet mango yogurt drink with cardamom", preparation_time: "5 minutes" },
    2: { name: "Iced Coffee", description: "Cold brew coffee served over ice", preparation_time: "2 minutes" },
    3: { name: "Fresh Lime Soda", description: "Tangy lime drink with mint and black salt", preparation_time: "3 minutes" },
    4: { name: "Masala Chai", description: "Traditional Indian spiced tea with milk", preparation_time: "10 minutes" },
    5: { name: "Fresh Coconut Water", description: "Pure coconut water from fresh coconuts", preparation_time: "1 minute" },
    6: { name: "Rose Milk", description: "Sweet rose-flavored milk drink", preparation_time: "4 minutes" }
  }
  return details[id] || { name: "Unknown", description: "No details available", preparation_time: "Unknown" }
}

// export default api // Commented out - frontend only mode
