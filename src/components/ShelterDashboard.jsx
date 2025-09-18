import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import PetCard from './PetCard'
import { Plus, TrendingUp, Users, Heart, Filter, Search, AlertTriangle } from 'lucide-react'

function ShelterDashboard() {
  const { state, actions } = useApp()
  const [activeTab, setActiveTab] = useState('overview')
  const [showAddPetForm, setShowAddPetForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [newPet, setNewPet] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    age: '',
    temperament: {
      energy: 'medium',
      sociability: 'friendly',
      trainability: 'medium'
    },
    behavioralNotes: {
      goodWithKids: true,
      goodWithPets: true,
      exerciseNeeds: 'medium'
    },
    medicalHistory: {
      vaccinated: true,
      spayed: false,
      allergies: []
    }
  })

  // Calculate stats
  const totalPets = state.pets.length
  const availablePets = state.pets.filter(p => p.status === 'available').length
  const adoptedPets = state.pets.filter(p => p.status === 'adopted').length
  const returnedPets = state.pets.filter(p => p.status === 'returned').length
  
  // Mock return rate calculation
  const returnRate = adoptedPets > 0 ? Math.round((returnedPets / (adoptedPets + returnedPets)) * 100) : 0

  const handleAddPet = () => {
    const petData = {
      ...newPet,
      shelterId: 'shelter1',
      image: `https://images.unsplash.com/photo-${newPet.species === 'Dog' ? '1552053831-71594a27632d' : '1574158622682-e40e69881006'}?w=300&h=300&fit=crop`
    }
    actions.addPet(petData)
    setShowAddPetForm(false)
    setNewPet({
      name: '',
      species: 'Dog',
      breed: '',
      age: '',
      temperament: {
        energy: 'medium',
        sociability: 'friendly',
        trainability: 'medium'
      },
      behavioralNotes: {
        goodWithKids: true,
        goodWithPets: true,
        exerciseNeeds: 'medium'
      },
      medicalHistory: {
        vaccinated: true,
        spayed: false,
        allergies: []
      }
    })
  }

  const handleLogout = () => {
    actions.setCurrentView('landing')
  }

  const filteredPets = state.pets.filter(pet =>
    pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary mb-2">{totalPets}</div>
          <div className="text-text-secondary">Total Pets</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{availablePets}</div>
          <div className="text-text-secondary">Available</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-accent mb-2">{adoptedPets}</div>
          <div className="text-text-secondary">Adopted</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">{returnRate}%</div>
          <div className="text-text-secondary">Return Rate</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button 
            onClick={() => setShowAddPetForm(true)}
            className="btn-primary flex items-center justify-center space-x-2 py-4"
          >
            <Plus className="h-5 w-5" />
            <span>Add New Pet</span>
          </button>
          <button className="btn-accent flex items-center justify-center space-x-2 py-4">
            <TrendingUp className="h-5 w-5" />
            <span>View Analytics</span>
          </button>
          <button className="btn-primary bg-green-600 hover:bg-green-700 flex items-center justify-center space-x-2 py-4">
            <Users className="h-5 w-5" />
            <span>Manage Adopters</span>
          </button>
        </div>
      </div>

      {/* At-Risk Pets Alert */}
      {returnRate > 15 && (
        <div className="card bg-red-50 border-l-4 border-red-500">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-red-500 mt-1" />
            <div>
              <h4 className="font-semibold text-red-800 mb-1">High Return Rate Alert</h4>
              <p className="text-red-700 text-sm">
                Your return rate of {returnRate}% is above the recommended 10%. Consider reviewing your matching process or providing additional post-adoption support.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Heart className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="font-medium">Luna was adopted</p>
                <p className="text-sm text-text-secondary">2 hours ago</p>
              </div>
            </div>
            <span className="text-green-600 text-sm font-medium">95% match</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Plus className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">New pet "Buddy" added</p>
                <p className="text-sm text-text-secondary">1 day ago</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-yellow-600" />
              </div>
              <div>
                <p className="font-medium">3 new adopter inquiries</p>
                <p className="text-sm text-text-secondary">2 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPetManagement = () => (
    <div className="space-y-6">
      {/* Search and Add */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search pets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
        <button 
          onClick={() => setShowAddPetForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Pet</span>
        </button>
      </div>

      {/* Pets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPets.map((pet) => (
          <div key={pet.petId} className="card">
            <PetCard pet={pet} variant="profile" />
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-text-secondary">Status:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  pet.status === 'available' ? 'bg-green-100 text-green-800' :
                  pet.status === 'adopted' ? 'bg-blue-100 text-blue-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {pet.status}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="btn-primary flex-1 text-sm py-2">
                  Edit
                </button>
                <button className="btn-accent px-4 text-sm py-2">
                  View Matches
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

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
              <span className="text-text-secondary">Shelter Dashboard</span>
            </div>
            <button onClick={handleLogout} className="btn-primary">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Shelter Dashboard 🏠
          </h1>
          <p className="text-text-secondary">
            Manage your pets and track adoption success with AI-powered insights.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('pets')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'pets'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                Pet Management
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'analytics'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'pets' && renderPetManagement()}
        {activeTab === 'analytics' && (
          <div className="card text-center py-12">
            <TrendingUp className="h-16 w-16 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Advanced Analytics</h3>
            <p className="text-text-secondary mb-4">
              Detailed insights and reporting features coming soon.
            </p>
          </div>
        )}
      </div>

      {/* Add Pet Modal */}
      {showAddPetForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Add New Pet</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Pet Name</label>
                    <input
                      type="text"
                      value={newPet.name}
                      onChange={(e) => setNewPet({...newPet, name: e.target.value})}
                      className="input"
                      placeholder="Enter pet name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Species</label>
                    <select
                      value={newPet.species}
                      onChange={(e) => setNewPet({...newPet, species: e.target.value})}
                      className="input"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Rabbit">Rabbit</option>
                      <option value="Bird">Bird</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Breed</label>
                    <input
                      type="text"
                      value={newPet.breed}
                      onChange={(e) => setNewPet({...newPet, breed: e.target.value})}
                      className="input"
                      placeholder="Enter breed"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Age (years)</label>
                    <input
                      type="number"
                      value={newPet.age}
                      onChange={(e) => setNewPet({...newPet, age: parseInt(e.target.value)})}
                      className="input"
                      placeholder="Enter age"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Energy Level</label>
                  <select
                    value={newPet.temperament.energy}
                    onChange={(e) => setNewPet({
                      ...newPet,
                      temperament: {...newPet.temperament, energy: e.target.value}
                    })}
                    className="input"
                  >
                    <option value="very-low">Very Low</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="very-high">Very High</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newPet.behavioralNotes.goodWithKids}
                      onChange={(e) => setNewPet({
                        ...newPet,
                        behavioralNotes: {...newPet.behavioralNotes, goodWithKids: e.target.checked}
                      })}
                      className="rounded border-gray-300"
                    />
                    <span>Good with kids</span>
                  </label>
                  
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newPet.behavioralNotes.goodWithPets}
                      onChange={(e) => setNewPet({
                        ...newPet,
                        behavioralNotes: {...newPet.behavioralNotes, goodWithPets: e.target.checked}
                      })}
                      className="rounded border-gray-300"
                    />
                    <span>Good with other pets</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newPet.medicalHistory.vaccinated}
                      onChange={(e) => setNewPet({
                        ...newPet,
                        medicalHistory: {...newPet.medicalHistory, vaccinated: e.target.checked}
                      })}
                      className="rounded border-gray-300"
                    />
                    <span>Vaccinated</span>
                  </label>
                  
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newPet.medicalHistory.spayed}
                      onChange={(e) => setNewPet({
                        ...newPet,
                        medicalHistory: {...newPet.medicalHistory, spayed: e.target.checked}
                      })}
                      className="rounded border-gray-300"
                    />
                    <span>Spayed/Neutered</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setShowAddPetForm(false)}
                  className="btn-primary bg-gray-300 text-gray-700 hover:bg-gray-400 flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPet}
                  disabled={!newPet.name || !newPet.breed || !newPet.age}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Pet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ShelterDashboard