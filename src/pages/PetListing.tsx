import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { Pet } from '../types'

export default function PetListing() {
  const { addPet } = useAppContext()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    age: 1,
    description: '',
    imageUrl: '',
    temperament: {
      energy: 3,
      sociability: 3,
      trainability: 3,
      needsSpace: 3
    },
    medicalHistory: [] as string[],
    behavioralNotes: ''
  })

  const [medicalNote, setMedicalNote] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newPet: Pet = {
      petId: 'pet_' + Date.now(),
      shelterId: '1', // Mock shelter ID
      ...formData,
      status: 'available'
    }
    
    addPet(newPet)
    navigate('/shelter/dashboard')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value) : value
    }))
  }

  const handleTemperamentChange = (trait: keyof typeof formData.temperament, value: number) => {
    setFormData(prev => ({
      ...prev,
      temperament: {
        ...prev.temperament,
        [trait]: value
      }
    }))
  }

  const addMedicalNote = () => {
    if (medicalNote.trim()) {
      setFormData(prev => ({
        ...prev,
        medicalHistory: [...prev.medicalHistory, medicalNote.trim()]
      }))
      setMedicalNote('')
    }
  }

  const removeMedicalNote = (index: number) => {
    setFormData(prev => ({
      ...prev,
      medicalHistory: prev.medicalHistory.filter((_, i) => i !== index)
    }))
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Add New Pet</h1>
        <p className="text-text-secondary">
          Enter detailed information to help us find the perfect match
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-8">
        {/* Basic Information */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Pet Name *</label>
              <input
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter pet name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Species *</label>
              <select
                name="species"
                required
                value={formData.species}
                onChange={handleChange}
                className="input-field"
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Bird">Bird</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Breed *</label>
              <input
                name="breed"
                type="text"
                required
                value={formData.breed}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter breed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Age (years) *</label>
              <input
                name="age"
                type="number"
                min="0"
                max="30"
                required
                value={formData.age}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Image URL</label>
            <input
              name="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={handleChange}
              className="input-field"
              placeholder="https://example.com/pet-photo.jpg"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              name="description"
              required
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="input-field"
              placeholder="Describe the pet's personality and any special notes..."
            />
          </div>
        </div>

        {/* Temperament */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Temperament (1 = Low, 5 = High)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Object.entries(formData.temperament).map(([trait, value]) => (
              <div key={trait}>
                <label className="block text-sm font-medium mb-2 capitalize">
                  {trait === 'needsSpace' ? 'Needs Space' : trait}
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={value}
                  onChange={(e) => handleTemperamentChange(trait as keyof typeof formData.temperament, parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-center text-sm text-text-secondary mt-1">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medical History */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Medical History</h3>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={medicalNote}
              onChange={(e) => setMedicalNote(e.target.value)}
              className="input-field flex-1"
              placeholder="Add medical note (e.g., Vaccinated, Spayed/Neutered)"
            />
            <button
              type="button"
              onClick={addMedicalNote}
              className="btn-secondary"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.medicalHistory.map((note, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm flex items-center gap-2"
              >
                {note}
                <button
                  type="button"
                  onClick={() => removeMedicalNote(index)}
                  className="text-primary-500 hover:text-primary-700"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Behavioral Notes */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Behavioral Notes</h3>
          <textarea
            name="behavioralNotes"
            value={formData.behavioralNotes}
            onChange={handleChange}
            rows={3}
            className="input-field"
            placeholder="Any specific behavioral notes, training status, or special requirements..."
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={() => navigate('/shelter/dashboard')}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary flex-1">
            Add Pet to Listings
          </button>
        </div>
      </form>
    </div>
  )
}