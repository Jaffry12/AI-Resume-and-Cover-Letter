import { useState, useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { resumeAPI } from '../services/api'
import { Button, Input, Textarea, Alert, Card, Spinner } from './UI'
import { Upload, Download, Sparkles, Eye } from 'lucide-react'
import { generatePDF, validateFile, generateId } from '../utils/helpers'

const ResumeBuilder = () => {
  const { addResume } = useContext(AppContext)
  const [step, setStep] = useState('upload') // upload, edit, preview
  const [file, setFile] = useState(null)
  const [resumeData, setResumeData] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    experience: '',
    education: '',
    skills: '',
  })
  const [enhancedResume, setEnhancedResume] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Handle file upload
  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0]
    if (!uploadedFile) return

    const validation = validateFile(uploadedFile)
    if (!validation.valid) {
      setError(validation.error)
      return
    }

    setFile(uploadedFile)
    console.log('Uploaded file:', uploadedFile.name)
    setError('')
    setLoading(true)

    try {
      const response = await resumeAPI.parse(uploadedFile)
      setResumeData(response.data)
      setStep('edit')
      setSuccess('Resume parsed successfully!')
    } catch (err) {
      console.error('Error parsing resume:', err)
      setError('Failed to parse resume. Please try again or enter manually.')
    } finally {
      setLoading(false)
    }
  }

  // Handle manual input
  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value })
  }

  // Enhance with AI
  const handleEnhance = async () => {
    if (!resumeData.name || !resumeData.email) {
      setError('Please fill in at least name and email')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await resumeAPI.enhance(resumeData)
      setEnhancedResume(response.enhanced)
      setSuccess('Resume enhanced with AI!')
      setStep('preview')
    } catch (err) {
      console.error('Error enhancing resume:', err)
      setError('Failed to enhance resume. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Download PDF
  const handleDownload = async () => {
    try {
      await generatePDF('resume-preview', `${resumeData.name}_Resume.pdf`)
      setSuccess('Resume downloaded successfully!')
      
      // Save to database
      const savedResume = {
        id: generateId(),
        ...resumeData,
        enhanced: enhancedResume,
        createdAt: new Date().toISOString(),
      }
      await resumeAPI.save(savedResume)
      addResume(savedResume)
    } catch (err) {
      console.error('Error downloading resume:', err)
      setError('Failed to download resume')
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        AI Resume Builder
      </h1>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Input Section */}
        <Card>
          {step === 'upload' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Upload Resume</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Upload your existing resume or start from scratch
              </p>

              <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="mb-4 text-gray-600 dark:text-gray-400">
                  Drag and drop or click to upload
                </p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button as="span" className="cursor-pointer">
                    Choose File
                  </Button>
                </label>
                <p className="text-sm text-gray-500 mt-2">PDF, DOC, DOCX (Max 5MB)</p>
                
                {file && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-medium">
                    Selected: {file.name}
                  </p>
                )}
              </div>

              <div className="my-6 text-center">
                <span className="text-gray-500">OR</span>
              </div>

              <Button onClick={() => setStep('edit')} variant="outline" className="w-full">
                Start from Scratch
              </Button>

              {loading && (
                <div className="flex justify-center mt-4">
                  <Spinner />
                </div>
              )}
            </div>
          )}

          {step === 'edit' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Edit Your Resume</h2>
              
              <Input
                label="Full Name *"
                name="name"
                value={resumeData.name}
                onChange={handleChange}
                placeholder="John Doe"
              />
              
              <Input
                label="Email *"
                type="email"
                name="email"
                value={resumeData.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
              
              <Input
                label="Phone"
                name="phone"
                value={resumeData.phone}
                onChange={handleChange}
                placeholder="+1 234 567 8900"
              />
              
              <Textarea
                label="Professional Summary"
                name="summary"
                value={resumeData.summary}
                onChange={handleChange}
                placeholder="Brief overview of your experience and skills..."
                rows={3}
              />
              
              <Textarea
                label="Work Experience"
                name="experience"
                value={resumeData.experience}
                onChange={handleChange}
                placeholder="Company Name | Job Title | Duration&#10;• Achievement 1&#10;• Achievement 2"
                rows={5}
              />
              
              <Textarea
                label="Education"
                name="education"
                value={resumeData.education}
                onChange={handleChange}
                placeholder="University Name | Degree | Year"
                rows={3}
              />
              
              <Textarea
                label="Skills"
                name="skills"
                value={resumeData.skills}
                onChange={handleChange}
                placeholder="JavaScript, React, Node.js, Python..."
                rows={2}
              />

              <div className="flex gap-4">
                <Button onClick={() => setStep('upload')} variant="secondary" className="flex-1">
                  Back
                </Button>
                <Button onClick={handleEnhance} disabled={loading} className="flex-1">
                  {loading ? <Spinner size="sm" /> : <><Sparkles className="w-4 h-4 mr-2" /> Enhance with AI</>}
                </Button>
              </div>
            </div>
          )}

          {step === 'preview' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">AI Enhanced Resume</h2>
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg mb-4 max-h-96 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm">{enhancedResume}</pre>
              </div>
              
              <div className="flex gap-4">
                <Button onClick={() => setStep('edit')} variant="secondary" className="flex-1">
                  Edit Again
                </Button>
                <Button onClick={handleDownload} className="flex-1">
                  <Download className="w-4 h-4 mr-2" /> Download PDF
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Right: Preview Section */}
        <Card>
          <div className="flex items-center mb-4">
            <Eye className="w-5 h-5 mr-2" />
            <h2 className="text-2xl font-bold">Preview</h2>
          </div>
          
          <div id="resume-preview" className="bg-white p-8 rounded shadow-inner min-h-[500px]">
            {step === 'preview' ? (
              <div className="space-y-4">
                <div className="text-center border-b pb-4">
                  <h1 className="text-3xl font-bold">{resumeData.name}</h1>
                  <p className="text-gray-600">{resumeData.email} | {resumeData.phone}</p>
                </div>
                
                {enhancedResume && (
                  <div className="whitespace-pre-wrap text-sm">{enhancedResume}</div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p>Your resume preview will appear here</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ResumeBuilder