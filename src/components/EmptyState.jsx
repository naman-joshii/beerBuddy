import { Coffee, MessageCircle, Sparkles } from 'lucide-react'

const EmptyState = () => {
  const suggestions = [
    "मुझे मीठा और ठंडा कुछ चाहिए (I want something sweet and cold)",
    "गर्म चाय जैसा कुछ (Something like hot tea)", 
    "I want a refreshing summer drink",
    "Energizing morning beverage",
    "Something for a hot afternoon",
    "Healthy green smoothie"
  ]

  return (
    <div className="text-center py-16">
      {/* Icon */}
      <div className="flex justify-center mb-6">
        <div className="p-4 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full">
          <Coffee className="w-16 h-16 text-primary-600" />
        </div>
      </div>

      {/* Main Message */}
      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        What are you craving today?
      </h2>
      
      <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
        Describe your perfect beverage in any language, and our AI will find the perfect match for your taste buds!
      </p>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <MessageCircle className="w-8 h-8 text-blue-500 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800 mb-2">Multilingual Support</h3>
          <p className="text-sm text-gray-600">
            Type in Hindi, English, or any regional language
          </p>
        </div>
        
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800 mb-2">AI-Powered</h3>
          <p className="text-sm text-gray-600">
            Smart recommendations based on your preferences
          </p>
        </div>
        
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <Coffee className="w-8 h-8 text-orange-500 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800 mb-2">Diverse Options</h3>
          <p className="text-sm text-gray-600">
            From traditional to modern beverages
          </p>
        </div>
      </div>

      {/* Suggestions */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Try these examples:
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              className="p-3 text-left bg-gray-50 hover:bg-primary-50 border border-gray-200 hover:border-primary-200 rounded-lg transition-all duration-200 group"
              onClick={() => {
                // You could trigger a search with this suggestion
                // For now, just copy to clipboard or show in input
                navigator.clipboard.writeText(suggestion).then(() => {
                  // Could show a toast notification here
                })
              }}
            >
              <span className="text-sm text-gray-700 group-hover:text-primary-700">
                "{suggestion}"
              </span>
            </button>
          ))}
        </div>
        
        <p className="text-xs text-gray-500 mt-4">
          💡 Click any example to copy it
        </p>
      </div>
    </div>
  )
}

export default EmptyState
