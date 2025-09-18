import React, { useState, useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
import PetCard from '../components/PetCard'
import { Filter, Search } from 'lucide-react'

export default function PetDiscovery() {
  const { pets, adopterProfile, calculateMatchScore } = useAppContext()
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [speciesFilter, setSpeciesFilter] = useState('all')
  const [sortBy, setSortBy] = useState('match-score')

  const [petsWithScores, setPetsWithScores] = useState<Array<{ pet: any, matchScore: number }>>([])

  useEffect(() => {
    if (adopterProfile) {
      const availablePets = pets.filter(pet => pet.status === 'available')
      const scored = availablePets.map(pet => ({
        pet,
        matchScore: calculateMatchScore(adopterProfile, pet)
      }))
      setPetsWithScores(scored)
    }
  }, [pets, adopterProfile, calculateMatchScore])

  const filteredPets = petsWithScores
    .filter(({ pet }) => {
      const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesSpecies = speciesFilter === 'all' || pet.species.toLowerCase() === speciesFilter
      return matchesSearch && matchesSpecies
    })
    .sort((a, b) => {
      if (sortBy === 'match-score') return b.matchScore - a.matchScore
      if (sortBy === 'age') return a.pet.age - b.pet.age
      if (sortBy === 'name') return a.pet.name.localeCompare(b.pet.name)
      return 0
    })

  if (!adopterProfile) {
    return (
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Please complete your profile first
        </h1>
        <p className="text-text-secondary">
          We need to know more about you to find the perfect pet matches.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Your Perfect Pet Matches
        </h1>
        <p className="text-text-secondary">
          Based on your lifestyle and preferences, here are the best pets for you
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search by name or breed..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <select
              value={speciesFilter}
              onChange={(e) => setSpeciesFilter(e.target.value)}
              className="input-field min-w-32"
            >
              <option value="all">All Species</option>
              <option value="dog">Dogs</option>
              <option value="cat">Cats</option>
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field min-w-32"
            >
              <option value="match-score">Best Match</option>
              <option value="age">Age</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-6">
        <p className="text-text-secondary">
          Found {filteredPets.length} pets matching your criteria
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPets.map(({ pet, matchScore }) => (
          <PetCard
            key={pet.petId}
            pet={pet}
            matchScore={matchScore}
            variant="matchResult"
            onFavorite={() => {
              // TODO: Implement favorite functionality
              console.log('Favorited:', pet.name)
            }}
            onViewDetails={() => {
              // TODO: Implement detailed view modal
              console.log('View details:', pet.name)
            }}
          />
        ))}
      </div>

      {filteredPets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary text-lg">
            No pets found matching your criteria. Try adjusting your filters.
          </p>
        </div>
      )}
    </div>
  )
}