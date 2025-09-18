import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

export default function ShelterOnboarding() {
  const { setCurrentUser } = useAppContext()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    shelterName: '',
    address: '',
    phone: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    setCurrentUser({
      userId: 'shelter_' + Date.now(),
      email: formData.email,
      role: 'shelter_admin',
      profileData: {
        shelterName: formData.shelterName,
        address: formData.address,
        phone: formData.phone
      }
    })
    
    navigate('/shelter/dashboard')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary">Shelter Registration</h2>
          <p className="mt-2 text-text-secondary">
            Join our platform to reduce returns and improve adoption success
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-primary">
              Admin Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="input-field mt-1"
              placeholder="admin@shelter.org"
            />
          </div>

          <div>
            <label htmlFor="shelterName" className="block text-sm font-medium text-text-primary">
              Shelter Name
            </label>
            <input
              id="shelterName"
              name="shelterName"
              type="text"
              required
              value={formData.shelterName}
              onChange={handleChange}
              className="input-field mt-1"
              placeholder="Happy Tails Animal Shelter"
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-text-primary">
              Address
            </label>
            <input
              id="address"
              name="address"
              type="text"
              required
              value={formData.address}
              onChange={handleChange}
              className="input-field mt-1"
              placeholder="123 Pet Street, Animal City, AC 12345"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-text-primary">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              className="input-field mt-1"
              placeholder="(555) 123-4567"
            />
          </div>
          
          <button type="submit" className="w-full btn-primary">
            Register Shelter
          </button>
        </form>
      </div>
    </div>
  )
}