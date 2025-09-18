import React from 'react'
import { Heart, Users, TrendingUp, Shield } from 'lucide-react'
import { useApp } from '../context/AppContext'

function LandingPage() {
  const { actions } = useApp()

  const handleGetStarted = (role) => {
    actions.setUser({ name: 'Demo User', email: 'demo@example.com' }, role)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-surface shadow-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold text-text-primary">Pawsitive Match</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-text-secondary hover:text-text-primary transition-colors">Features</a>
              <a href="#how-it-works" className="text-text-secondary hover:text-text-primary transition-colors">How It Works</a>
              <a href="#pricing" className="text-text-secondary hover:text-text-primary transition-colors">Pricing</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-text-primary mb-6">
              Find Your Perfect Pet, Reduce Returns
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              AI-powered matching platform connecting adopters with their ideal companions while helping shelters reduce return rates.
            </p>
            
            {/* Search Demo */}
            <div className="max-w-md mx-auto mb-12">
              <div className="bg-surface rounded-lg shadow-card p-6">
                <h3 className="text-lg font-semibold mb-4">Find your perfect furry match</h3>
                <input 
                  type="text" 
                  placeholder="Tell us about your lifestyle..."
                  className="input mb-4"
                />
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Dog lover</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Active lifestyle</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">First-time owner</span>
                </div>
              </div>
            </div>

            {/* Featured Pets */}
            <div className="mb-12">
              <h3 className="text-lg font-semibold mb-6">Featured Pets Looking for Homes</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
                {[
                  { name: 'Luna', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=150&h=150&fit=crop' },
                  { name: 'Whiskers', image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=150&h=150&fit=crop' },
                  { name: 'Max', image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=150&h=150&fit=crop' },
                  { name: 'Bella', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=150&h=150&fit=crop' },
                  { name: 'Oliver', image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=150&h=150&fit=crop' }
                ].map((pet, index) => (
                  <div key={index} className="bg-surface rounded-lg shadow-card p-3 text-center">
                    <img src={pet.image} alt={pet.name} className="w-full h-24 object-cover rounded-md mb-2" />
                    <p className="text-sm font-medium">{pet.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => handleGetStarted('adopter')}
                className="btn-primary text-lg px-8 py-4"
              >
                I'm Looking to Adopt
              </button>
              <button 
                onClick={() => handleGetStarted('shelter_admin')}
                className="btn-accent text-lg px-8 py-4"
              >
                I'm a Shelter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-text-primary mb-4">
              Why Choose Pawsitive Match?
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Our AI-powered platform ensures better matches, reducing returns and creating lasting bonds.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'AI Pet Matching',
                description: 'Advanced algorithms analyze personality, lifestyle, and preferences for perfect matches.'
              },
              {
                icon: TrendingUp,
                title: 'Return Prediction',
                description: 'Identify at-risk adoptions early and provide targeted support to prevent returns.'
              },
              {
                icon: Users,
                title: 'Success Dashboard',
                description: 'Track adoption rates, return reasons, and optimize your shelter\'s processes.'
              },
              {
                icon: Shield,
                title: 'Post-Adoption Support',
                description: 'Personalized guidance and resources to ensure successful transitions.'
              }
            ].map((feature, index) => (
              <div key={index} className="card text-center">
                <feature.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-text-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-text-primary mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* For Adopters */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-center">For Pet Adopters</h3>
              <div className="space-y-6">
                {[
                  { step: '1', title: 'Create Your Profile', desc: 'Tell us about your lifestyle, experience, and preferences' },
                  { step: '2', title: 'Get Matched', desc: 'Our AI analyzes your profile and suggests compatible pets' },
                  { step: '3', title: 'Meet Your Match', desc: 'Connect with shelters and meet your potential new companion' },
                  { step: '4', title: 'Ongoing Support', desc: 'Receive personalized post-adoption guidance and resources' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-semibold">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-text-secondary">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* For Shelters */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-center">For Shelters</h3>
              <div className="space-y-6">
                {[
                  { step: '1', title: 'List Your Pets', desc: 'Add detailed behavioral and medical information for each pet' },
                  { step: '2', title: 'AI Matching', desc: 'System automatically matches pets with compatible adopters' },
                  { step: '3', title: 'Monitor Success', desc: 'Track adoption rates and identify potential return risks' },
                  { step: '4', title: 'Optimize Process', desc: 'Use data insights to improve your adoption strategies' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-text-secondary">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Heart className="h-6 w-6 text-accent" />
              <span className="text-xl font-bold">Pawsitive Match</span>
            </div>
            <p className="text-gray-300 mb-6">
              Connecting hearts, reducing returns, creating forever homes.
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage