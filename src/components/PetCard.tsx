import React from 'react'
import { Heart, MapPin, Calendar } from 'lucide-react'
import { Pet } from '../types'
import MatchScoreIndicator from './MatchScoreIndicator'

interface PetCardProps {
  pet: Pet
  matchScore?: number
  variant?: 'profile' | 'matchResult'
  onFavorite?: () => void
  onViewDetails?: () => void
}

export default function PetCard({ 
  pet, 
  matchScore, 
  variant = 'profile',
  onFavorite,
  onViewDetails 
}: PetCardProps) {
  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <div className="relative">
        <img 
          src={pet.imageUrl} 
          alt={pet.name}
          className="w-full h-48 sm:h-56 object-cover rounded-t-lg"
        />
        {matchScore && (
          <div className="absolute top-3 right-3">
            <MatchScoreIndicator score={matchScore} />
          </div>
        )}
        {onFavorite && (
          <button
            onClick={onFavorite}
            className="absolute top-3 left-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
          >
            <Heart className="h-4 w-4 text-gray-600" />
          </button>
        )}
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-text-primary">{pet.name}</h3>
            <p className="text-text-secondary">{pet.breed} • {pet.age} years old</p>
          </div>
        </div>

        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {pet.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full">
            Energy: {pet.temperament.energy}/5
          </span>
          <span className="px-2 py-1 bg-accent-50 text-accent-700 text-xs rounded-full">
            Social: {pet.temperament.sociability}/5
          </span>
        </div>

        {onViewDetails && (
          <button
            onClick={onViewDetails}
            className="w-full btn-primary text-sm sm:text-base"
          >
            View Details
          </button>
        )}
      </div>
    </div>
  )
}