import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Shield, Target, TrendingUp } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-text-primary mb-6">
              Find Your Perfect Pet,
              <br />
              <span className="text-primary-500">Reduce Returns</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
              AI-powered matching platform connecting pets with their ideal families.
              Increase adoption success rates and reduce shelter returns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/adopter/onboarding" className="btn-primary text-lg px-8 py-4">
                Find Your Perfect Pet
              </Link>
              <Link to="/shelter/onboarding" className="btn-secondary text-lg px-8 py-4">
                I'm a Shelter
              </Link>
            </div>
          </div>
        </div>

        {/* Pet Images Grid */}
        <div className="mt-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {[
                'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300',
                'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300',
                'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=300',
                'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=300',
                'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=300'
              ].map((url, index) => (
                <div key={index} className="relative">
                  <img 
                    src={url} 
                    alt={`Pet ${index + 1}`}
                    className="w-full h-32 sm:h-40 object-cover rounded-lg shadow-card"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Why Choose Pawsitive Match?
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Our AI-powered platform reduces pet returns by up to 70% through smart matching
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Pet Matching</h3>
              <p className="text-text-secondary">
                Advanced algorithms match pets with compatible families based on lifestyle and personality
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-accent-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Return Prediction</h3>
              <p className="text-text-secondary">
                Identify at-risk adoptions before they happen with predictive analytics
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Success Analytics</h3>
              <p className="text-text-secondary">
                Comprehensive dashboard showing adoption metrics and improvement opportunities
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-accent-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Post-Adoption Support</h3>
              <p className="text-text-secondary">
                Personalized guidance and resources for successful pet integration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-bold mb-2">70%</div>
              <div className="text-xl">Reduction in Returns</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold mb-2">95%</div>
              <div className="text-xl">Match Accuracy</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold mb-2">10k+</div>
              <div className="text-xl">Successful Adoptions</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}