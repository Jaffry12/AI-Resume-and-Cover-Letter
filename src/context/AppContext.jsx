import { createContext, useState, useEffect } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext()

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [theme, setTheme] = useState('light')
  const [resumes, setResumes] = useState([])
  const [coverLetters, setCoverLetters] = useState([])
  const [loading, setLoading] = useState(false)

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    if (savedTheme === 'dark') {
      document.body.classList.add('dark')
    }
  }, [])

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    
    if (newTheme === 'dark') {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }

  // Login user
  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // Logout user
  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  // Add resume
  const addResume = (resume) => {
    setResumes([...resumes, resume])
  }

  // Add cover letter
  const addCoverLetter = (coverLetter) => {
    setCoverLetters([...coverLetters, coverLetter])
  }

  // Delete resume
  const deleteResume = (id) => {
    setResumes(resumes.filter(resume => resume.id !== id))
  }

  // Delete cover letter
  const deleteCoverLetter = (id) => {
    setCoverLetters(coverLetters.filter(letter => letter.id !== id))
  }

  const value = {
    user,
    theme,
    resumes,
    coverLetters,
    loading,
    setLoading,
    toggleTheme,
    login,
    logout,
    addResume,
    addCoverLetter,
    deleteResume,
    deleteCoverLetter
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppProvider