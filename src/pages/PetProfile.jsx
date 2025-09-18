import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Heart, Calendar, MapPin, Star, Users, Shield, Home } from 'lucide-react'
import { useApp } from '../context/AppContext'
import MatchScoreIndicator from '../components/MatchScoreIndicator'

export default function PetProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, matches, favorites, addFavorite, removeFavorite, user } = useApp()
  
  const pet = pets.find(p => p.petId === id) || matches.find(p => p.petId === id)
  const isFavorited = favorites.includes(id)
  
  if (!pet) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-semibold text-text-primary mb-4">Pet not found</h1>
          <button
            onClick={() => navigate(-1)}
            className="text-primary hover:text-blue-700"
          >
            Go back
          </button>
        </div>
      </div>
    )
  }
  
  const handleFavoriteToggle = () => {
    if (isFavorited) {
      removeFavorite(id)
    } else {
      addFavorite(id)
    }
  }
  
  const temperamentTraits = [
    { key: 'friendly', label: 'Friendliness', icon: Users },
    { key: 'energetic', label: 'Energy Level', icon: Star },
    { key: 'trainable', label: 'Trainability', icon: Shield },
    { key: 'social', label: 'Social', icon: Heart }
  ]
  
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          
          {user?.role === 'adopter' && (
            <button
              onClick={handleFavoriteToggle}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                isFavorited 
                  ? 'bg-red-500 text-white' 
                  : 'border border-gray-300 text-text-secondary hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
              <span>{isFavorited ? 'Favorited' : 'Add to Favorites'}</span>
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="space-y-4">
            <div className="relative bg-gray-200 rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <img 
                src={pet.image || `https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=450&fit=crop`}
                alt={pet.name}
                className="w-full h-full object-cover"
              />
              
              {/* Match score overlay */}
              {pet.matchScore !== undefined && user?.role === 'adopter' && (
                <div className="absolute top-4 left-4">
                  <MatchScoreIndicator score={pet.matchScore} />
                </div>
              )}
            </div>
          </div>
          
          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">{pet.name}</h1>
              <div className="flex items-center space-x-4 text-text-secondary mb-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{pet.age} year{pet.age !== 1 ? 's' : ''} old</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>Local Shelter</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mb-4">
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  {pet.species === 'dog' ? '🐕' : '🐱'} {pet.breed}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  pet.status === 'available' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {pet.status}
                </span>
              </div>
            </div>
            
            {/* Description */}
            {pet.description && (
              <div>
                <h2 className="text-xl font-semibold text-text-primary mb-3">About {pet.name}</h2>
                <p className="text-text-secondary leading-relaxed">{pet.description}</p>
              </div>
            )}
            
            {/* Behavioral Notes */}
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-3">Good to Know</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pet.behavioralNotes.goodWithKids && (
                  <div className="flex items-center space-x-2 text-green-700 bg-green-50 px-3 py-2 rounded-lg">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">Great with children</span>
                  </div>
                )}
                {pet.behavioralNotes.goodWithPets && (
                  <div className="flex items-center space-x-2 text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm font-medium">Pet-friendly</span>
                  </div>
                )}
                {pet.behavioralNotes.housebroken && (
                  <div className="flex items-center space-x-2 text-purple-700 bg-purple-50 px-3 py-2 rounded-lg">
                    <Home className="w-4 h-4" />
                    <span className="text-sm font-medium">House-trained</span>
                  </div>
                )}
                {pet.medicalHistory.vaccinated && (
                  <div className="flex items-center space-x-2 text-green-700 bg-green-50 px-3 py-2 rounded-lg">
                    <Shield className="w-4 h-4" />
                    <span className="text-sm font-medium">Vaccinated</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Temperament */}
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-3">Temperament</h2>
              <div className="space-y-3">
                {temperamentTraits.map((trait) => {
                  const Icon = trait.icon
                  const value = pet.temperament[trait.key]
                  return (
                    <div key={trait.key} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Icon className="w-4 h-4 text-text-secondary" />
                        <span className="text-sm font-medium text-text-primary">{trait.label}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(value / 10) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-text-secondary min-w-[30px]">{value}/10</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            
            {/* Match Details */}
            {pet.matchScore !== undefined && user?.role === 'adopter' && (
              <div className="bg-blue-50 rounded-lg p-4">
                <h2 className="text-xl font-semibold text-text-primary mb-3">Why This Match?</h2>
                <div className="flex items-center space-x-2 mb-3">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="text-lg font-semibold text-text-primary">{pet.matchScore}% compatibility</span>
                </div>
                <p className="text-sm text-text-secondary">
                  Based on your profile, {pet.name} is a great match for your lifestyle and preferences.
                </p>
              </div>
            )}
            
            {/* Action Button */}
            {user?.role === 'adopter' && pet.status === 'available' && (
              <button className="w-full bg-accent text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-500 transition-colors">
                Contact Shelter About {pet.name}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}