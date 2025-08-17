import BeverageCard from './BeverageCard'
import EmptyState from './EmptyState'

const RecommendationsList = ({ recommendations, loading, userInput }) => {
  // Show empty state when no input
  if (!userInput && !loading) {
    return <EmptyState />
  }

  // Show loading state
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 beverage-grid">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="bg-gray-200 rounded-xl h-64"></div>
          </div>
        ))}
      </div>
    )
  }

  // Show no results message
  if (userInput && recommendations.length === 0 && !loading) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🤔</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          No beverages found
        </h3>
        <p className="text-gray-500">
          Try describing your taste preferences differently or use simpler terms.
        </p>
      </div>
    )
  }

  // Show recommendations
  return (
    <div className="space-y-8">
      {/* Results Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Perfect Matches for You
        </h2>
        <p className="text-gray-600">
          Found {recommendations.length} beverage{recommendations.length !== 1 ? 's' : ''} based on: 
          <span className="font-medium text-primary-600 ml-1">"{userInput}"</span>
        </p>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 beverage-grid">
        {recommendations.map((beverage, index) => (
          <div
            key={beverage.id || index}
            className="recommendation-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <BeverageCard beverage={beverage} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecommendationsList
