import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Users, Heart, TrendingUp, AlertTriangle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ShelterDashboardTable from '../components/ShelterDashboardTable'

export default function ShelterDashboard() {
  const { pets, shelterData, addPet } = useApp()
  const navigate = useNavigate()
  const [showAddPetForm, setShowAddPetForm] = useState(false)
  const [newPet, setNewPet] = useState({
    name: '',
    species: 'dog',
    breed: '',
    age: '',
    description: '',
    temperament: {
      friendly: 5,
      energetic: 5,
      trainable: 5,
      social: 5
    },
    behavioralNotes: {
      goodWithKids: false,
      goodWithPets: false,
      housebroken: false
    }
  })
  
  const handleAddPet = (e) => {
    e.preventDefault()
    addPet({
      ...newPet,
      age: parseInt(newPet.age),
      shelterId: '1',
      medicalHistory: { vaccinated: true, spayed: false, allergies: [] },
      image: `https://images.unsplash.com/photo-${newPet.species === 'dog' ? '1552053831-71594a27632d' : '1574158622682-e40e69881006'}?w=400&h=300&fit=crop`
    })
    setShowAddPetForm(false)
    setNewPet({
      name: '',
      species: 'dog',
      breed: '',
      age: '',
      description: '',
      temperament: { friendly: 5, energetic: 5, trainable: 5, social: 5 },
      behavioralNotes: { goodWithKids: false, goodWithPets: false, housebroken: false }
    })
  }
  
  const handlePetView = (petId) => {
    navigate(`/pet/${petId}`)
  }
  
  const stats = [
    {
      name: 'Total Adoptions',
      value: shelterData.adoptionStats.totalAdoptions,
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      name: 'Successful Matches',
      value: `${shelterData.adoptionStats.successfulMatches}%`,
      icon: Heart,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      name: 'Avg Match Score',
      value: `${shelterData.adoptionStats.avgMatchScore}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      name: 'Return Rate',
      value: `${shelterData.adoptionStats.returnRate}%`,
      icon: AlertTriangle,
      color: 'text-red-600',
      bg: 'bg-red-100'
    }
  ]
  
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-text-primary mb-2">
              Shelter Dashboard
            </h1>
            <p className="text-text-secondary">
              Manage your pets and track adoption success
            </p>
          </div>
          <button
            onClick={() => setShowAddPetForm(true)}
            className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Plus className="w-5 h-5" />
            <span>Add Pet</span>
          </button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.name} className="bg-surface rounded-lg shadow-card p-6">
                <div className="flex items-center">
                  <div className={`${stat.bg} rounded-lg p-3`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                    <p className="text-2xl font-semibold text-text-primary">{stat.value}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Pet Management Table */}
        <ShelterDashboardTable 
          pets={pets}
          onView={handlePetView}
          onEdit={(id) => console.log('Edit pet:', id)}
          onDelete={(id) => console.log('Delete pet:', id)}
        />
        
        {/* Add Pet Modal */}
        {showAddPetForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-lg shadow-modal max-w-2xl w-full max-h-screen overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-semibold text-text-primary mb-6">Add New Pet</h2>
                
                <form onSubmit={handleAddPet} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        value={newPet.name}
                        onChange={(e) => setNewPet({...newPet, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Species
                      </label>
                      <select
                        value={newPet.species}
                        onChange={(e) => setNewPet({...newPet, species: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Breed
                      </label>
                      <input
                        type="text"
                        value={newPet.breed}
                        onChange={(e) => setNewPet({...newPet, breed: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Age (years)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={newPet.age}
                        onChange={(e) => setNewPet({...newPet, age: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Description
                    </label>
                    <textarea
                      value={newPet.description}
                      onChange={(e) => setNewPet({...newPet, description: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Describe the pet's personality and characteristics..."
                    />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium text-text-primary mb-4">Temperament (1-10 scale)</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.keys(newPet.temperament).map((trait) => (
                        <div key={trait}>
                          <label className="block text-sm font-medium text-text-primary mb-2 capitalize">
                            {trait}
                          </label>
                          <input
                            type="range"
                            min="1"
                            max="10"
                            value={newPet.temperament[trait]}
                            onChange={(e) => setNewPet({
                              ...newPet,
                              temperament: {
                                ...newPet.temperament,
                                [trait]: parseInt(e.target.value)
                              }
                            })}
                            className="w-full"
                          />
                          <span className="text-sm text-text-secondary">{newPet.temperament[trait]}/10</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium text-text-primary mb-4">Behavioral Notes</h3>
                    <div className="space-y-3">
                      {Object.keys(newPet.behavioralNotes).map((note) => (
                        <div key={note} className="flex items-center">
                          <input
                            type="checkbox"
                            id={note}
                            checked={newPet.behavioralNotes[note]}
                            onChange={(e) => setNewPet({
                              ...newPet,
                              behavioralNotes: {
                                ...newPet.behavioralNotes,
                                [note]: e.target.checked
                              }
                            })}
                            className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                          />
                          <label htmlFor={note} className="ml-2 text-sm text-text-primary capitalize">
                            {note.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-primary text-white py-3 px-4 rounded-md font-medium hover:bg-blue-700 transition-colors"
                    >
                      Add Pet
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddPetForm(false)}
                      className="flex-1 border border-gray-300 text-text-primary py-3 px-4 rounded-md font-medium hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}