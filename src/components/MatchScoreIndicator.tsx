import React from 'react'

interface MatchScoreIndicatorProps {
  score: number
  variant?: 'high' | 'medium' | 'low'
}

export default function MatchScoreIndicator({ score, variant }: MatchScoreIndicatorProps) {
  const getVariant = () => {
    if (variant) return variant
    if (score >= 80) return 'high'
    if (score >= 60) return 'medium'
    return 'low'
  }

  const currentVariant = getVariant()

  const colors = {
    high: 'bg-green-500 text-white',
    medium: 'bg-yellow-500 text-white', 
    low: 'bg-red-500 text-white'
  }

  return (
    <div className={`px-3 py-1 rounded-full text-sm font-medium ${colors[currentVariant]}`}>
      {score}% Match
    </div>
  )
}