import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { Moon, Sun, X, CheckCircle, AlertCircle } from 'lucide-react'

// Button Component
export const Button = ({ 
  children, 
  onClick, 
  disabled, 
  variant = 'primary', 
  className = '',
  type = 'button',
  as = 'button'
}) => {
  const Component = as
  const baseStyles = 'px-4 py-2 rounded-lg font-semibold transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105',
    secondary: 'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20',
    outline: 'border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg hover:shadow-red-500/50'
  }

  return (
    <Component
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </Component>
  )
}

// Input Component
export const Input = ({ 
  label, 
  name, 
  value, 
  onChange, 
  type = 'text', 
  placeholder = '',
  required = false,
  className = ''
}) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white placeholder-gray-400 transition-all"
      />
    </div>
  )
}

// Textarea Component
export const Textarea = ({ 
  label, 
  name, 
  value, 
  onChange, 
  placeholder = '',
  rows = 4,
  required = false,
  className = ''
}) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white placeholder-gray-400 resize-vertical transition-all"
      />
    </div>
  )
}

// Alert Component
export const Alert = ({ type = 'info', message, onClose }) => {
  const types = {
    success: {
      bg: 'bg-green-500/10 backdrop-blur-sm',
      border: 'border-green-500/50',
      text: 'text-green-400',
      icon: <CheckCircle className="w-5 h-5" />
    },
    error: {
      bg: 'bg-red-500/10 backdrop-blur-sm',
      border: 'border-red-500/50',
      text: 'text-red-400',
      icon: <AlertCircle className="w-5 h-5" />
    },
    info: {
      bg: 'bg-blue-500/10 backdrop-blur-sm',
      border: 'border-blue-500/50',
      text: 'text-blue-400',
      icon: <AlertCircle className="w-5 h-5" />
    }
  }

  const style = types[type]

  return (
    <div className={`${style.bg} border ${style.border} p-4 mb-4 rounded-lg flex items-start justify-between`}>
      <div className="flex items-start space-x-3">
        <span className={style.text}>{style.icon}</span>
        <p className={`${style.text} text-sm font-medium`}>{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className={`${style.text} hover:opacity-70 transition-opacity`}>
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

// Card Component
export const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl shadow-2xl p-6 ${className}`}>
      {children}
    </div>
  )
}

// Spinner Component
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }

  return (
    <div className={`${sizes[size]} ${className}`}>
      <div className="animate-spin rounded-full border-4 border-white/20 border-t-cyan-500 h-full w-full"></div>
    </div>
  )
}

// Theme Toggle Component
export const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(AppContext)

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg hover:bg-white/10 transition-all"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-yellow-400" />
      ) : (
        <Moon className="w-5 h-5 text-gray-300" />
      )}
    </button>
  )
}