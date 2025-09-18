import React from 'react'
import { X, Info, AlertTriangle } from 'lucide-react'

export default function NotificationBanner({ type = 'info', message, onClose, className = '' }) {
  const getVariantStyles = () => {
    switch (type) {
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          text: 'text-yellow-800',
          icon: AlertTriangle,
          iconColor: 'text-yellow-500'
        }
      case 'info':
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-800',
          icon: Info,
          iconColor: 'text-blue-500'
        }
    }
  }
  
  const styles = getVariantStyles()
  const Icon = styles.icon
  
  return (
    <div className={`
      ${styles.bg} ${styles.border} border rounded-md p-4 ${className}
    `}>
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${styles.iconColor}`} />
        </div>
        <div className="ml-3 flex-1">
          <p className={`text-sm ${styles.text}`}>
            {message}
          </p>
        </div>
        {onClose && (
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                onClick={onClose}
                className={`
                  inline-flex rounded-md p-1.5 ${styles.text} hover:bg-opacity-20 
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent 
                  focus:ring-blue-600
                `}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}