import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, Search, Filter, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import PetCard from '../components/PetCard'
import NotificationBanner from '../components/NotificationBanner'

export default function AdopterDashboard() {
  const { matches, adopterProfile, favorites, pets } = useApp()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSpecies, setFilterSpecies] = useState('all')
  const [showFavorites, setShowFavorites] = useState(false)
  
  const handlePetView = (petId) => {
    navigate(`/pet/${petId}`)
  }
  
  const favoritePets = pets.filter(pet => favorites.includes(pet.petId))
  
  const displayPets = showFavorites 
    ? favoritePets 
    : matches.filter(pet => {
        const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesSpecies = filterSpecies === 'all' || pet.species === filterSpecies
        return matchesSearch && matchesSpecies
      })
  
  if (!adopterProfile) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-semibold text-text-primary mb-4">
            Welcome to Pawsitive Match!
          </h1>
          <p className="text-lg text-text-secondary mb-8">
            To get personalized pet matches, please complete your profile first.
          </p>
          <button
            onClick={() => navigate('/profile-setup')}
            className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Complete Profile
          </button>
        </div>
      </div>
    )
  }
  
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text-primary mb-2">
            Your Pet Matches
          </h1>
          <p className="text-text-secondary">
            Based on your profile, we found {matches.length} potential matches
          </p>
        </div>
        
        {/* Match Quality Banner */}
        {matches.length > 0 && (
          <NotificationBanner
            type="info"
            message={`Great news! We found ${matches.filter(p => p.matchScore >= 80).length} high-quality matches for you.`}
            className="mb-6"
          />
        )}
        
        {/* Filters */}
        <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name or breed..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={filterSpecies}
                onChange={(e) => setFilterSpecies(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Species</option>
                <option value="dog">Dogs</option>
                <option value="cat">Cats</option>
              </select>
              
              <button
                onClick={() => setShowFavorites(!showFavorites)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                  showFavorites 
                    ? 'bg-red-500 text-white border-red-500' 
                    : 'border-gray-300 text-text-secondary hover:text-text-primary'
                }`}
              >
                <Heart className={`w-4 h-4 ${showFavorites ? 'fill-current' : ''}`} />
                <span>Favorites ({favorites.length})</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Results */}
        {displayPets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayPets.map((pet) => (
              <PetCard
                key={pet.petId}
                pet={pet}
                variant="matchResult"
                onView={handlePetView}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              {showFavorites ? (
                <Heart className="w-12 h-12 text-gray-400" />
              ) : (
                <Search className="w-12 h-12 text-gray-400" />
              )}
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">
              {showFavorites ? 'No favorites yet' : 'No matches found'}
            </h3>
            <p className="text-text-secondary">
              {showFavorites 
                ? 'Start browsing pets and add some to your favorites!'
                : 'Try adjusting your search criteria or update your profile for better matches.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}