import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import PetCard from './PetCard'
import MatchScoreIndicator from './MatchScoreIndicator'
import { Heart, User, Settings, Filter, Search } from 'lucide-react'

function AdopterDashboard() {
  const { state, actions } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('match-score')

  // Filter and sort matches
  const filteredMatches = state.matches
    .filter(match => {
      if (filterBy === 'all') return true
      if (filterBy === 'high-match') return match.matchScore >= 80
      if (filterBy === 'dogs') return match.pet.species.toLowerCase() === 'dog'
      if (filterBy === 'cats') return match.pet.species.toLowerCase() === 'cat'
      return true
    })
    .filter(match => 
      match.pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      match.pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'match-score') return b.matchScore - a.matchScore
      if (sortBy === 'name') return a.pet.name.localeCompare(b.pet.name)
      if (sortBy === 'age') return a.pet.age - b.pet.age
      return 0
    })

  const handleLogout = () => {
    actions.setCurrentView('landing')
  }

  const handleEditProfile = () => {
    actions.setCurrentView('profile-setup')
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Heart className="h-8 w-8 text-accent" />
                <span className="text-2xl font-bold text-text-primary">Pawsitive Match</span>
              </div>
              <span className="text-text-secondary">|</span>
              <span className="text-text-secondary">Adopter Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleEditProfile}
                className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <User className="h-5 w-5" />
                <span className="hidden sm:block">Edit Profile</span>
              </button>
              <button 
                onClick={handleLogout}
                className="btn-primary"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-text-secondary">
            We found {filteredMatches.length} potential matches for you based on your profile.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {state.matches.filter(m => m.matchScore >= 90).length}
            </div>
            <div className="text-text-secondary text-sm">Excellent Matches</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-accent mb-1">
              {state.matches.filter(m => m.matchScore >= 70).length}
            </div>
            <div className="text-text-secondary text-sm">Good Matches</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {state.matches.length}
            </div>
            <div className="text-text-secondary text-sm">Total Matches</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Search by pet name or breed..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="input min-w-[150px]"
              >
                <option value="all">All Pets</option>
                <option value="high-match">High Match (80%+)</option>
                <option value="dogs">Dogs Only</option>
                <option value="cats">Cats Only</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input min-w-[150px]"
              >
                <option value="match-score">Sort by Match Score</option>
                <option value="name">Sort by Name</option>
                <option value="age">Sort by Age</option>
              </select>
            </div>
          </div>
        </div>

        {/* Matches Grid */}
        {filteredMatches.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMatches.map((match) => (
              <div key={match.matchId} className="card">
                <div className="mb-4">
                  <MatchScoreIndicator score={match.matchScore} factors={match.matchFactors} />
                </div>
                <PetCard pet={match.pet} variant="matchResult" />
                
                {/* Match Details */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h4 className="font-medium mb-2">Why this is a great match:</h4>
                  <div className="space-y-1">
                    {match.matchFactors?.slice(0, 2).map((factor, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-text-secondary">{factor.factor}</span>
                        <span className={`font-medium ${
                          factor.score >= 80 ? 'text-green-600' :
                          factor.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {Math.round(factor.score)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2">
                  <button className="btn-primary flex-1">
                    Contact Shelter
                  </button>
                  <button className="btn-accent px-4">
                    <Heart className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">🐾</div>
            <h3 className="text-xl font-semibold mb-2">No matches found</h3>
            <p className="text-text-secondary mb-4">
              Try adjusting your search criteria or updating your profile preferences.
            </p>
            <button onClick={handleEditProfile} className="btn-primary">
              Update Profile
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdopterDashboard