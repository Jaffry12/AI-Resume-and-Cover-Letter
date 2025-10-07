import { useState, useEffect, useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { resumeAPI, coverLetterAPI } from '../services/api'
import { Card, Button, Alert, Spinner } from './UI'
import { FileText, Mail, Trash2, Download, Calendar, User } from 'lucide-react'
import { formatDate, generatePDF } from '../utils/helpers'

const Dashboard = () => {
  const { user, resumes, coverLetters, deleteResume, deleteCoverLetter } = useContext(AppContext)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [activeTab, setActiveTab] = useState('resumes') // resumes, coverLetters

  useEffect(() => {
    fetchDocuments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchDocuments = async () => {
    try {
      setLoading(true)
      // Fetch user's saved documents
      const resumesData = await resumeAPI.getAll()
      const lettersData = await coverLetterAPI.getAll()
      
      // Log fetched data for debugging
      console.log('Fetched resumes:', resumesData)
      console.log('Fetched cover letters:', lettersData)
      
      // Update context with fetched data
      // (In a real app, you'd have setResumes and setCoverLetters in context)
    } catch (err) {
      console.error('Error fetching documents:', err)
      setError('Failed to load documents')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteResume = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return

    try {
      await resumeAPI.delete(id)
      deleteResume(id)
      setSuccess('Resume deleted successfully')
    } catch (err) {
      console.error('Error deleting resume:', err)
      setError('Failed to delete resume')
    }
  }

  const handleDeleteCoverLetter = async (id) => {
    if (!window.confirm('Are you sure you want to delete this cover letter?')) return

    try {
      await coverLetterAPI.delete(id)
      deleteCoverLetter(id)
      setSuccess('Cover letter deleted successfully')
    } catch (err) {
      console.error('Error deleting cover letter:', err)
      setError('Failed to delete cover letter')
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      {/* User Profile Section */}
      <Card className="mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome back, {user?.name || 'User'}!
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{user?.email}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Resumes</p>
                <p className="text-2xl font-bold text-blue-600">{resumes.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Cover Letters</p>
                <p className="text-2xl font-bold text-purple-600">{coverLetters.length}</p>
              </div>
              <Mail className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Documents</p>
                <p className="text-2xl font-bold text-green-600">{resumes.length + coverLetters.length}</p>
              </div>
              <User className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab('resumes')}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'resumes'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
          }`}
        >
          <FileText className="w-5 h-5 inline mr-2" />
          My Resumes ({resumes.length})
        </button>
        <button
          onClick={() => setActiveTab('coverLetters')}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'coverLetters'
              ? 'bg-purple-600 text-white'
              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
          }`}
        >
          <Mail className="w-5 h-5 inline mr-2" />
          My Cover Letters ({coverLetters.length})
        </button>
      </div>

      {/* Documents List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'resumes' ? (
            resumes.length > 0 ? (
              resumes.map((resume) => (
                <Card key={resume.id} className="hover:shadow-xl transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                          {resume.name || 'Untitled Resume'}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {formatDate(resume.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <p className="truncate">{resume.email}</p>
                    <p className="truncate">{resume.phone}</p>
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => generatePDF('resume-preview', `${resume.name}_Resume.pdf`)}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button 
                      variant="danger"
                      onClick={() => handleDeleteResume(resume.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">No resumes yet</p>
                <Button onClick={() => window.location.href = '/resume-builder'}>
                  Create Your First Resume
                </Button>
              </div>
            )
          ) : (
            coverLetters.length > 0 ? (
              coverLetters.map((letter) => (
                <Card key={letter.id} className="hover:shadow-xl transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                        <Mail className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                          {letter.jobTitle || 'Untitled Letter'}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {formatDate(letter.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <p className="font-semibold">{letter.companyName}</p>
                    <p className="truncate">{letter.yourName}</p>
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => generatePDF('cover-letter-preview', `${letter.yourName}_CoverLetter.pdf`)}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button 
                      variant="danger"
                      onClick={() => handleDeleteCoverLetter(letter.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Mail className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">No cover letters yet</p>
                <Button onClick={() => window.location.href = '/cover-letter-builder'}>
                  Create Your First Cover Letter
                </Button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  )
}

export default Dashboard