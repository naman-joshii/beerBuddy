// API Endpoints
export const API_ENDPOINTS = {
  RECOMMEND: '/recommend',
  BEVERAGES: '/beverages', 
  FEEDBACK: '/feedback',
  BEVERAGE_DETAILS: '/beverage'
}

// Beverage Categories
export const BEVERAGE_CATEGORIES = {
  COFFEE: 'Coffee',
  TEA: 'Tea',
  SMOOTHIE: 'Smoothie',
  JUICE: 'Juice',
  SODA: 'Soda',
  WATER: 'Water',
  ALCOHOL: 'Alcohol',
  MILK: 'Milk-based',
  ENERGY: 'Energy Drink'
}

// Temperature Types
export const TEMPERATURE_TYPES = {
  HOT: 'Hot',
  COLD: 'Cold', 
  ROOM: 'Room Temperature',
  FROZEN: 'Frozen'
}

// Sweetness Levels
export const SWEETNESS_LEVELS = {
  SWEET: 'Sweet',
  MILD: 'Mild',
  UNSWEETENED: 'Unsweetened',
  BITTER: 'Bitter',
  TANGY: 'Tangy',
  SOUR: 'Sour'
}

// Google Input Tools Languages
export const SUPPORTED_LANGUAGES = [
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' }
]

// Common beverage search terms in different languages
export const SEARCH_EXAMPLES = {
  HINDI: [
    "मुझे मीठा और ठंडा कुछ चाहिए",
    "गर्म चाय जैसा कुछ", 
    "कुछ ताज़ा और हेल्दी",
    "एनर्जी के लिए कुछ"
  ],
  ENGLISH: [
    "I want something sweet and cold",
    "Something like hot tea",
    "Refreshing summer drink", 
    "Energizing morning beverage"
  ],
  BENGALI: [
    "মিষ্টি এবং ঠান্ডা কিছু চাই",
    "গরম চায়ের মতো কিছু"
  ],
  TAMIL: [
    "இனிப்பு மற்றும் குளிர்ந்த ஏதாவது வேண்டும்",
    "வெந்நீர் டீ போன்றது"
  ]
}

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  API_ERROR: 'Something went wrong. Please try again later.',
  NO_RESULTS: 'No beverages found for your search. Try different keywords.',
  LOADING_ERROR: 'Failed to load data. Please refresh the page.'
}

// Success Messages  
export const SUCCESS_MESSAGES = {
  FEEDBACK_SENT: 'Thank you for your feedback!',
  FAVORITE_ADDED: 'Added to favorites!',
  FAVORITE_REMOVED: 'Removed from favorites!'
}

// Default Values
export const DEFAULTS = {
  DEBOUNCE_DELAY: 800, // milliseconds
  MAX_RECOMMENDATIONS: 12,
  MIN_SEARCH_LENGTH: 2
}

// Regular expressions for input validation
export const REGEX_PATTERNS = {
  // Simple pattern to detect non-English text (contains Unicode characters beyond ASCII)
  NON_ENGLISH: /[^\x00-\x7F]/,
  // Pattern to detect common English words that might indicate English input
  ENGLISH_WORDS: /\b(want|need|like|cold|hot|sweet|bitter|drink|beverage)\b/i
}

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'beer_buddy_preferences',
  SEARCH_HISTORY: 'beer_buddy_search_history', 
  FAVORITES: 'beer_buddy_favorites'
}

// Utility function to detect language
export const detectLanguage = (text) => {
  if (!text) return 'en'
  
  // Simple heuristic: if text contains non-ASCII characters, likely non-English
  if (REGEX_PATTERNS.NON_ENGLISH.test(text)) {
    // More specific detection could be added here
    if (/[\u0900-\u097F]/.test(text)) return 'hi' // Devanagari (Hindi)
    if (/[\u0980-\u09FF]/.test(text)) return 'bn' // Bengali
    if (/[\u0B80-\u0BFF]/.test(text)) return 'ta' // Tamil
    return 'hi' // Default to Hindi for Indian languages
  }
  
  return 'en' // Default to English
}

// Utility function to format rating
export const formatRating = (rating) => {
  if (!rating) return 'N/A'
  return Number(rating).toFixed(1)
}

// Utility function to capitalize first letter
export const capitalize = (str) => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

// Utility function to truncate text
export const truncateText = (text, maxLength = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export default {
  API_ENDPOINTS,
  BEVERAGE_CATEGORIES,
  TEMPERATURE_TYPES,
  SWEETNESS_LEVELS,
  SUPPORTED_LANGUAGES,
  SEARCH_EXAMPLES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  DEFAULTS,
  REGEX_PATTERNS,
  STORAGE_KEYS,
  detectLanguage,
  formatRating,
  capitalize,
  truncateText
}
