import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Auth APIs
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },
  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },
}

// Resume APIs
export const resumeAPI = {
  parse: async (file) => {
    const formData = new FormData()
    formData.append('resume', file)
    const response = await api.post('/resume/parse', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },
  enhance: async (resumeData) => {
    const response = await api.post('/resume/enhance', resumeData)
    return response.data
  },
  save: async (resumeData) => {
    const response = await api.post('/resume/save', resumeData)
    return response.data
  },
  getAll: async () => {
    const response = await api.get('/resume/all')
    return response.data
  },
  delete: async (id) => {
    const response = await api.delete(`/resume/${id}`)
    return response.data
  },
}

// Cover Letter APIs
export const coverLetterAPI = {
  scrapeJob: async (jobUrl) => {
    const response = await api.post('/cover-letter/scrape-job', { jobUrl })
    return response.data
  },
  generate: async (data) => {
    const response = await api.post('/cover-letter/generate', data)
    return response.data
  },
  save: async (coverLetterData) => {
    const response = await api.post('/cover-letter/save', coverLetterData)
    return response.data
  },
  getAll: async () => {
    const response = await api.get('/cover-letter/all')
    return response.data
  },
  delete: async (id) => {
    const response = await api.delete(`/cover-letter/${id}`)
    return response.data
  },
}

export default api