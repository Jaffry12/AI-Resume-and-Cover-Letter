import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

// PDF Generator
export const generatePDF = async (elementId, fileName = 'document.pdf') => {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
  })

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('p', 'mm', 'a4')
  const imgWidth = 210
  const imgHeight = (canvas.height * imgWidth) / canvas.width

  pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
  pdf.save(fileName)
}

// File Validators
export const validateFile = (file, maxSize = 5) => {
  const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  const maxSizeInBytes = maxSize * 1024 * 1024

  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Please upload PDF or DOC/DOCX' }
  }

  if (file.size > maxSizeInBytes) {
    return { valid: false, error: `File size must be less than ${maxSize}MB` }
  }

  return { valid: true, error: null }
}

// Text Parsers
export const parseResumeText = (text) => {
  const sections = {
    name: '',
    email: '',
    phone: '',
    summary: '',
    experience: [],
    education: [],
    skills: [],
  }

  // Extract email
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/)
  if (emailMatch) sections.email = emailMatch[0]

  // Extract phone
  const phoneMatch = text.match(/(\+?\d{1,3}[-.]?)?\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}/)
  if (phoneMatch) sections.phone = phoneMatch[0]

  // Extract name (first line usually)
  const lines = text.split('\n').filter(line => line.trim())
  if (lines.length > 0) sections.name = lines[0].trim()

  return sections
}

export const extractJobDetails = (html) => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')
  
  return {
    title: doc.querySelector('h1')?.textContent || 'Job Title',
    company: doc.querySelector('.company-name')?.textContent || 'Company Name',
    description: doc.querySelector('.job-description')?.textContent || 'Job Description',
  }
}

// Format Date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2)
}

// Constants
export const RESUME_TEMPLATES = [
  { id: 1, name: 'Professional', preview: '/templates/professional.png' },
  { id: 2, name: 'Modern', preview: '/templates/modern.png' },
  { id: 3, name: 'Creative', preview: '/templates/creative.png' },
]

export const SKILLS_SUGGESTIONS = [
  'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'SQL', 'AWS',
  'Git', 'Docker', 'Leadership', 'Communication', 'Problem Solving',
]

export const API_ERRORS = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
}

// Error Handler
export const handleError = (error) => {
  if (error.response) {
    return error.response.data.message || API_ERRORS.SERVER_ERROR
  } else if (error.request) {
    return API_ERRORS.NETWORK_ERROR
  }
  return error.message || 'An unexpected error occurred'
}