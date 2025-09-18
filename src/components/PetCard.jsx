import React from 'react'
import { Heart, MapPin, Calendar, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import MatchScoreIndicator from './MatchScoreIndicator'

export default function PetCard({ pet, variant = 'profile', onFavorite, onView }) {
  const { favorites, addFavorite, removeFavorite } = useApp()
  const isFavorited = favorites.includes(pet.petId)
  
  const handleFavoriteClick = (e) => {
    e.stopPropagation()
    if (isFavorited) {
      removeFavorite(pet.petId)
    } else {
      addFavorite(pet.petId)
    }
    onFavorite?.(pet.petId)
  }
  
  const handleCardClick = () => {
    onView?.(pet.petId)
  }
  
  return (
    <div 
      className="bg-surface rounded-lg shadow-card overflow-hidden cursor-pointer transform transition-all duration-200 hover:shadow-modal hover:-translate-y-1"
      onClick={handleCardClick}
    >
      {/* Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img 
          src={pet.image || `https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop`}
          alt={pet.name}
          className="w-full h-full object-cover"
        />
        
        {/* Favorite button */}
        <button
          onClick={handleFavoriteClick}
          className={`
            absolute top-3 right-3 p-2 rounded-full transition-colors
            ${isFavorited 
              ? 'bg-red-500 text-white' 
              : 'bg-white bg-opacity-90 text-gray-600 hover:text-red-500'
            }
          `}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>
        
        {/* Match score for matchResult variant */}
        {variant === 'matchResult' && pet.matchScore !== undefined && (
          <div className="absolute top-3 left-3">
            <MatchScoreIndicator score={pet.matchScore} />
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-text-primary">{pet.name}</h3>
          <span className="text-sm text-text-secondary bg-gray-100 px-2 py-1 rounded-full">
            {pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐱' : '🐾'} {pet.breed}
          </span>
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{pet.age} year{pet.age !== 1 ? 's' : ''} old</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>Local Shelter</span>
          </div>
        </div>
        
        {pet.description && (
          <p className="text-sm text-text-secondary mb-3 line-clamp-2">
            {pet.description}
          </p>
        )}
        
        {/* Temperament indicators */}
        <div className="flex flex-wrap gap-1 mb-3">
          {pet.behavioralNotes.goodWithKids && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Good with kids
            </span>
          )}
          {pet.behavioralNotes.goodWithPets && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Pet friendly
            </span>
          )}
          {pet.temperament.friendly >= 8 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              Very friendly
            </span>
          )}
        </div>
        
        {/* Match score details for matchResult variant */}
        {variant === 'matchResult' && pet.matchScore !== undefined && (
          <div className="border-t pt-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-text-primary">Match Score</span>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-semibold text-text-primary">{pet.matchScore}%</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}