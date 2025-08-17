import { Beer, Sparkles } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-500 rounded-lg">
              <Beer className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Beer Buddy AI</h1>
              <p className="text-sm text-gray-500">Your AI Beverage Companion</p>
            </div>
          </div>

          {/* Features Badge */}
          <div className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-primary-50 to-secondary-50 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-gray-700">
              Multilingual AI Recommendations
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
