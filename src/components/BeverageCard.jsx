import { useState } from 'react'
import { 
  Star, 
  Thermometer, 
  Droplets, 
  Coffee, 
  Heart,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

const BeverageCard = ({ beverage }) => {
  const [showDetails, setShowDetails] = useState(false)
  const [liked, setLiked] = useState(false)

  const handleLike = () => {
    setLiked(!liked)
    // Here you could also call an API to save user preferences
  }

  const getTemperatureIcon = (temperature) => {
    return temperature?.toLowerCase() === 'cold' ? (
      <Droplets className="w-4 h-4 text-blue-500" />
    ) : (
      <Thermometer className="w-4 h-4 text-red-500" />
    )
  }

  const getTypeIcon = (type) => {
    // Simple icon mapping based on beverage type
    const iconMap = {
      'coffee': Coffee,
      'smoothie': Droplets,
      'soda': Droplets,
      'juice': Droplets,
      'tea': Coffee,
    }
    
    const IconComponent = iconMap[type?.toLowerCase()] || Coffee
    return <IconComponent className="w-4 h-4 text-gray-600" />
  }

  return (
    <div className="beverage-card">
      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {beverage.name}
          </h3>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            {beverage.type && (
              <div className="flex items-center space-x-1">
                {getTypeIcon(beverage.type)}
                <span>{beverage.type}</span>
              </div>
            )}
            {beverage.temperature && (
              <div className="flex items-center space-x-1">
                {getTemperatureIcon(beverage.temperature)}
                <span>{beverage.temperature}</span>
              </div>
            )}
          </div>
        </div>
        
        <button
          onClick={handleLike}
          className={`p-2 rounded-full transition-colors ${
            liked 
              ? 'bg-red-100 text-red-500' 
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          title={liked ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-4 line-clamp-2">
        {beverage.description}
      </p>

      {/* Rating and Sweetness */}
      <div className="flex items-center justify-between mb-4">
        {beverage.rating && (
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">
              {beverage.rating}
            </span>
          </div>
        )}
        
        {beverage.sweetness && (
          <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
            {beverage.sweetness}
          </span>
        )}
      </div>

      {/* Match Reason */}
      {beverage.match_reason && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-start space-x-2">
            <Info className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-green-700">
              <span className="font-medium">Why this matches:</span> {beverage.match_reason}
            </p>
          </div>
        </div>
      )}

      {/* Expandable Details */}
      <div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center justify-between w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <span className="font-medium text-gray-700">
            {showDetails ? 'Hide Details' : 'Show Details'}
          </span>
          {showDetails ? (
            <ChevronUp className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-600" />
          )}
        </button>

        {showDetails && (
          <div className="mt-4 space-y-3 pt-3 border-t border-gray-100">
            {/* Ingredients */}
            {beverage.ingredients && beverage.ingredients.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Ingredients:</h4>
                <div className="flex flex-wrap gap-1">
                  {beverage.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Alcohol Content */}
            {typeof beverage.alcohol_content === 'number' && (
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Alcohol Content:</h4>
                <p className="text-sm text-gray-600">
                  {beverage.alcohol_content === 0 ? 'Non-alcoholic' : `${beverage.alcohol_content}%`}
                </p>
              </div>
            )}

            {/* Additional Info */}
            {beverage.additional_info && (
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Additional Info:</h4>
                <p className="text-sm text-gray-600">{beverage.additional_info}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex space-x-3">
        <button className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
          Order Now
        </button>
        <button className="px-4 py-2 border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg font-medium transition-colors">
          Save Recipe
        </button>
      </div>
    </div>
  )
}

export default BeverageCard
