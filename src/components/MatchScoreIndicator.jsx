import React, { useState } from 'react'
import { Info } from 'lucide-react'
import clsx from 'clsx'

function MatchScoreIndicator({ score, factors, variant = 'default' }) {
  const [showDetails, setShowDetails] = useState(false)

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-green-600 bg-green-50'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    if (score >= 60) return 'text-orange-600 bg-orange-100'
    return 'text-red-600 bg-red-100'
  }

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent Match'
    if (score >= 80) return 'Great Match'
    if (score >= 70) return 'Good Match'
    if (score >= 60) return 'Fair Match'
    return 'Poor Match'
  }

  const getProgressColor = (score) => {
    if (score >= 90) return 'bg-green-500'
    if (score >= 80) return 'bg-green-400'
    if (score >= 70) return 'bg-yellow-400'
    if (score >= 60) return 'bg-orange-400'
    return 'bg-red-400'
  }

  return (
    <div className="relative">
      {/* Main Score Display */}
      <div className={clsx(
        'flex items-center justify-between p-4 rounded-lg border-2',
        variant === 'high' && score >= 80 ? 'border-green-200 bg-green-50' :
        variant === 'medium' && score >= 60 ? 'border-yellow-200 bg-yellow-50' :
        variant === 'low' && score < 60 ? 'border-red-200 bg-red-50' :
        'border-gray-200 bg-gray-50'
      )}>
        <div>
          <div className="flex items-center space-x-3">
            <div className={clsx(
              'px-3 py-1 rounded-full font-bold text-lg',
              getScoreColor(score)
            )}>
              {score}%
            </div>
            <div>
              <div className="font-semibold text-text-primary">
                {getScoreLabel(score)}
              </div>
              <div className="text-sm text-text-secondary">
                Compatibility Score
              </div>
            </div>
          </div>
        </div>
        
        {factors && factors.length > 0 && (
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <Info className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mt-3">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={clsx('h-2 rounded-full transition-all duration-500', getProgressColor(score))}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Detailed Breakdown */}
      {showDetails && factors && (
        <div className="mt-4 p-4 bg-surface rounded-lg border border-gray-200 shadow-card animate-slide-up">
          <h4 className="font-semibold mb-3 text-text-primary">Match Breakdown:</h4>
          <div className="space-y-3">
            {factors.map((factor, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{factor.factor}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className={clsx('h-2 rounded-full', getProgressColor(factor.score))}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                  <span className={clsx(
                    'text-sm font-medium w-12 text-right',
                    factor.score >= 80 ? 'text-green-600' :
                    factor.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                  )}>
                    {Math.round(factor.score)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Tips */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <p className="text-xs text-text-secondary">
              💡 Higher scores indicate better compatibility based on lifestyle, experience, and household factors.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default MatchScoreIndicator