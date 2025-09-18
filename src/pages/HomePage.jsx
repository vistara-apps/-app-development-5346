import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, Users, BarChart3, Star, ArrowRight, PawPrint } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function HomePage() {
  const { user, pets } = useApp()
  const navigate = useNavigate()
  
  const featuredPets = pets.slice(0, 5)
  
  const handleGetStarted = () => {
    if (user) {
      if (user.role === 'adopter') {
        navigate('/adopter')
      } else {
        navigate('/shelter')
      }
    } else {
      navigate('/register')
    }
  }
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="bg-accent rounded-full p-4">
                <Heart className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-text-primary mb-6">
              Find Your Perfect Pet, <br />
              <span className="text-primary">Reduce Returns</span>
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
              Our AI-powered matching system connects you with pets that truly fit your lifestyle, 
              increasing the chances of a successful, lifelong adoption.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleGetStarted}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              {!user && (
                <Link
                  to="/login"
                  className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-surface rounded-lg shadow-card p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-4 text-center">
              Find your perfect furry companion
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <select className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>All Animals</option>
                <option>Dogs</option>
                <option>Cats</option>
              </select>
              <select className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>All Ages</option>
                <option>Young (0-2 years)</option>
                <option>Adult (3-6 years)</option>
                <option>Senior (7+ years)</option>
              </select>
              <button 
                onClick={handleGetStarted}
                className="bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-500 transition-colors"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Pets */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold text-text-primary mb-4">
              Meet Our Featured Pets
            </h2>
            <p className="text-lg text-text-secondary">
              These adorable companions are looking for their forever homes
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {featuredPets.map((pet) => (
              <div key={pet.petId} className="bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-modal transition-shadow">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={pet.image} 
                    alt={pet.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-text-primary mb-1">{pet.name}</h3>
                  <p className="text-sm text-text-secondary mb-2">{pet.breed}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">{pet.age} years old</span>
                    <button 
                      onClick={handleGetStarted}
                      className="text-primary hover:text-blue-700 text-sm font-medium"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button 
              onClick={handleGetStarted}
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View All Pets
            </button>
          </div>
        </div>
      </section>
      
      {/* Features */}
      <section className="bg-gray-50 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold text-text-primary mb-4">
              Why Choose Pawsitive Match?
            </h2>
            <p className="text-lg text-text-secondary">
              Our platform uses advanced technology to ensure successful adoptions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">AI-Powered Matching</h3>
              <p className="text-text-secondary">
                Our algorithm analyzes compatibility factors to find your perfect pet match
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Return Prediction</h3>
              <p className="text-text-secondary">
                Advanced analytics help identify and prevent potential returns
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-500 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Post-Adoption Support</h3>
              <p className="text-text-secondary">
                Personalized guidance helps ensure smooth transitions for pets and families
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <PawPrint className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Shelter Dashboard</h3>
              <p className="text-text-secondary">
                Comprehensive insights help shelters optimize their adoption processes
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-semibold text-text-primary mb-4">
            Ready to Find Your Perfect Match?
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            Join thousands of successful adoptions and help reduce pet returns with our intelligent matching system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleGetStarted}
              className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Start Matching Now
            </button>
            <Link
              to="/register"
              className="border-2 border-accent text-accent px-8 py-3 rounded-lg font-semibold hover:bg-accent hover:text-white transition-colors"
            >
              Join as Shelter
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}