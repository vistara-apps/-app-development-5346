import React from 'react'
import { Heart, MapPin, Calendar, Activity } from 'lucide-react'
import clsx from 'clsx'

function PetCard({ pet, variant = 'profile' }) {
  const getEnergyColor = (energy) => {
    switch (energy) {
      case 'very-low': return 'bg-blue-100 text-blue-800'
      case 'low': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'very-high': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatEnergyLevel = (energy) => {
    return energy?.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ') || 'Medium'
  }

  return (
    <div className={clsx(
      'relative',
      variant === 'matchResult' && 'animate-fade-in'
    )}>
      {/* Pet Image */}
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={pet.image}
          alt={pet.name}
          className="w-full h-48 object-cover transition-transform duration-200 hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <Heart className="h-4 w-4 text-text-secondary hover:text-red-500" />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className={clsx(
            'px-2 py-1 rounded-full text-xs font-medium',
            getEnergyColor(pet.temperament?.energy)
          )}>
            {formatEnergyLevel(pet.temperament?.energy)} Energy
          </span>
        </div>
      </div>

      {/* Pet Info */}
      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-semibold text-text-primary">{pet.name}</h3>
          <p className="text-text-secondary">{pet.breed} • {pet.species}</p>
        </div>

        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{pet.age} {pet.age === 1 ? 'year' : 'years'} old</span>
          </div>
          <div className="flex items-center space-x-1">
            <Activity className="h-4 w-4" />
            <span>{pet.temperament?.sociability || 'Friendly'}</span>
          </div>
        </div>

        {/* Behavioral Tags */}
        <div className="flex flex-wrap gap-2">
          {pet.behavioralNotes?.goodWithKids && (
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
              Good with kids
            </span>
          )}
          {pet.behavioralNotes?.goodWithPets && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
              Good with pets
            </span>
          )}
          {pet.medicalHistory?.vaccinated && (
            <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
              Vaccinated
            </span>
          )}
          {pet.medicalHistory?.spayed && (
            <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
              Spayed/Neutered
            </span>
          )}
        </div>

        {/* Exercise Needs */}
        {pet.behavioralNotes?.exerciseNeeds && (
          <div className="text-sm">
            <span className="text-text-secondary">Exercise needs: </span>
            <span className="font-medium capitalize">
              {pet.behavioralNotes.exerciseNeeds.replace('-', ' ')}
            </span>
          </div>
        )}

        {variant === 'profile' && (
          <div className="pt-3 border-t border-gray-100">
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary">Trainability:</span>
              <span className="font-medium capitalize">
                {pet.temperament?.trainability || 'Medium'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PetCard