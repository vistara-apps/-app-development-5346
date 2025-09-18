import React from 'react'
import { Star } from 'lucide-react'

export default function MatchScoreIndicator({ score, variant = 'high' }) {
  const getVariantStyles = () => {
    if (score >= 80) {
      return {
        bg: 'bg-green-500',
        text: 'text-white',
        variant: 'high'
      }
    } else if (score >= 60) {
      return {
        bg: 'bg-yellow-500',
        text: 'text-white',
        variant: 'medium'
      }
    } else {
      return {
        bg: 'bg-gray-500',
        text: 'text-white',
        variant: 'low'
      }
    }
  }
  
  const styles = getVariantStyles()
  
  return (
    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full ${styles.bg} ${styles.text}`}>
      <Star className="w-3 h-3 fill-current" />
      <span className="text-xs font-medium">{score}%</span>
    </div>
  )
}