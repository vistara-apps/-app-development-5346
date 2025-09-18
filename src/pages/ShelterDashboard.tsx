import React from 'react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { Plus, TrendingUp, Users, Heart, AlertTriangle } from 'lucide-react'

export default function ShelterDashboard() {
  const { pets, currentUser } = useAppContext()
  
  const shelterPets = pets.filter(pet => pet.shelterId === '1') // Using mock shelter ID
  const availablePets = shelterPets.filter(pet => pet.status === 'available')
  const adoptedPets = shelterPets.filter(pet => pet.status === 'adopted')
  const returnedPets = shelterPets.filter(pet => pet.status === 'returned')

  const stats = [
    {
      name: 'Available Pets',
      value: availablePets.length,
      icon: Heart,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      name: 'Adopted This Month',
      value: adoptedPets.length,
      icon: TrendingUp,
      color: 'text-green-600 bg-green-100'
    },
    {
      name: 'Return Rate',
      value: `${returnedPets.length === 0 ? 0 : Math.round((returnedPets.length / (adoptedPets.length + returnedPets.length)) * 100)}%`,
      icon: AlertTriangle,
      color: 'text-red-600 bg-red-100'
    },
    {
      name: 'Total Adopters',
      value: '24',
      icon: Users,
      color: 'text-purple-600 bg-purple-100'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Shelter Dashboard</h1>
          <p className="text-text-secondary">
            Welcome back, {currentUser?.profileData?.shelterName || 'Shelter Admin'}
          </p>
        </div>
        <Link to="/shelter/pets/new" className="btn-primary mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Add New Pet
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Pet Listings</h3>
          <div className="space-y-4">
            {availablePets.slice(0, 5).map(pet => (
              <div key={pet.petId} className="flex items-center space-x-4">
                <img 
                  src={pet.imageUrl} 
                  alt={pet.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium text-text-primary">{pet.name}</p>
                  <p className="text-sm text-text-secondary">{pet.breed} • {pet.age} years</p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  Available
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Match Success Rate</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Dogs</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm font-medium">85%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Cats</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <span className="text-sm font-medium">92%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Overall</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                </div>
                <span className="text-sm font-medium">88%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}