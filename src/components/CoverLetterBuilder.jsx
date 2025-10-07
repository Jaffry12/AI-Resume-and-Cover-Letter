import { useState, useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { coverLetterAPI } from '../services/api'
import { Button, Input, Textarea, Alert, Card, Spinner } from './UI'
import { Link2, Download, Sparkles, Eye } from 'lucide-react'
import { generatePDF, generateId } from '../utils/helpers'

const CoverLetterBuilder = () => {
  const { addCoverLetter } = useContext(AppContext)
  const [step, setStep] = useState('input') // input, generate, preview
  const [formData, setFormData] = useState({
    jobUrl: '',
    jobTitle: '',
    companyName: '',
    yourName: '',
    yourEmail: '',
    yourExperience: '',
    whyInterested: '',
  })
  const [generatedLetter, setGeneratedLetter] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  // Scrape job details from URL
  const handleScrapeJob = async () => {
    if (!formData.jobUrl) {
      setError('Please enter a job URL')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await coverLetterAPI.scrapeJob(formData.jobUrl)
      setFormData({
        ...formData,
        jobTitle: response.title || formData.jobTitle,
        companyName: response.company || formData.companyName,
      })
      setSuccess('Job details extracted successfully!')
    } catch (err) {
      console.error('Error scraping job:', err)
      setError('Failed to extract job details. Please enter manually.')
    } finally {
      setLoading(false)
    }
  }

  // Generate cover letter with AI
  const handleGenerate = async () => {
    // Validation
    if (!formData.yourName || !formData.jobTitle || !formData.companyName) {
      setError('Please fill in your name, job title, and company name')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await coverLetterAPI.generate({
        name: formData.yourName,
        email: formData.yourEmail,
        jobTitle: formData.jobTitle,
        companyName: formData.companyName,
        experience: formData.yourExperience,
        whyInterested: formData.whyInterested,
      })
      
      setGeneratedLetter(response.coverLetter)
      setSuccess('Cover letter generated successfully!')
      setStep('preview')
    } catch (err) {
      console.error('Error generating cover letter:', err)
      setError('Failed to generate cover letter. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Edit generated letter
  const handleEdit = (e) => {
    setGeneratedLetter(e.target.value)
  }

  // Download PDF
  const handleDownload = async () => {
    try {
      await generatePDF('cover-letter-preview', `${formData.yourName}_CoverLetter.pdf`)
      setSuccess('Cover letter downloaded successfully!')
      
      // Save to database
      const savedLetter = {
        id: generateId(),
        ...formData,
        content: generatedLetter,
        createdAt: new Date().toISOString(),
      }
      await coverLetterAPI.save(savedLetter)
      addCoverLetter(savedLetter)
    } catch (err) {
      console.error('Error downloading cover letter:', err)
      setError('Failed to download cover letter')
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        AI Cover Letter Generator
      </h1>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Input Section */}
        <Card>
          {step === 'input' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Job Details</h2>
              
              {/* Job URL Section */}
              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-300 mb-3">
                  Paste a job posting URL to auto-fill details (LinkedIn, Indeed, etc.)
                </p>
                <div className="flex gap-2">
                  <Input
                    name="jobUrl"
                    value={formData.jobUrl}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/jobs/..."
                    className="flex-1 mb-0"
                  />
                  <Button onClick={handleScrapeJob} disabled={loading}>
                    {loading ? <Spinner size="sm" /> : <Link2 className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <Input
                label="Job Title *"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="Senior Software Engineer"
              />
              
              <Input
                label="Company Name *"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Tech Company Inc."
              />

              <h2 className="text-2xl font-bold mb-4 mt-6">Your Information</h2>
              
              <Input
                label="Your Name *"
                name="yourName"
                value={formData.yourName}
                onChange={handleChange}
                placeholder="John Doe"
              />
              
              <Input
                label="Your Email"
                type="email"
                name="yourEmail"
                value={formData.yourEmail}
                onChange={handleChange}
                placeholder="john@example.com"
              />
              
              <Textarea
                label="Your Relevant Experience"
                name="yourExperience"
                value={formData.yourExperience}
                onChange={handleChange}
                placeholder="5+ years in full-stack development, expert in React and Node.js..."
                rows={4}
              />
              
              <Textarea
                label="Why Are You Interested?"
                name="whyInterested"
                value={formData.whyInterested}
                onChange={handleChange}
                placeholder="I'm passionate about building scalable applications and your company's mission aligns with..."
                rows={3}
              />

              <Button 
                onClick={handleGenerate} 
                disabled={loading} 
                className="w-full"
              >
                {loading ? (
                  <><Spinner size="sm" className="mr-2" /> Generating...</>
                ) : (
                  <><Sparkles className="w-4 h-4 mr-2" /> Generate Cover Letter</>
                )}
              </Button>
            </div>
          )}

          {step === 'preview' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Edit Your Cover Letter</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Review and edit the AI-generated cover letter before downloading
              </p>
              
              <Textarea
                value={generatedLetter}
                onChange={handleEdit}
                rows={20}
                className="font-mono text-sm"
              />

              <div className="flex gap-4 mt-4">
                <Button onClick={() => setStep('input')} variant="secondary" className="flex-1">
                  Start Over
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
          
          <div id="cover-letter-preview" className="bg-white p-8 rounded shadow-inner min-h-[500px]">
            {step === 'preview' && generatedLetter ? (
              <div className="space-y-4">
                <div className="mb-8">
                  <p className="font-semibold">{formData.yourName}</p>
                  <p className="text-sm text-gray-600">{formData.yourEmail}</p>
                  <p className="text-sm text-gray-600 mt-4">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                
                <div className="mb-8">
                  <p className="font-semibold">{formData.companyName}</p>
                  <p className="text-sm text-gray-600">Hiring Manager</p>
                </div>

                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {generatedLetter}
                </div>

                <div className="mt-8">
                  <p>Sincerely,</p>
                  <p className="font-semibold mt-2">{formData.yourName}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Your cover letter preview will appear here</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Tips Section */}
      <Card className="mt-8">
        <h3 className="text-xl font-bold mb-4">💡 Tips for a Great Cover Letter</h3>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li>• <strong>Be specific:</strong> Mention the exact job title and company name</li>
          <li>• <strong>Show enthusiasm:</strong> Explain why you're excited about this opportunity</li>
          <li>• <strong>Highlight achievements:</strong> Include quantifiable results from your experience</li>
          <li>• <strong>Keep it concise:</strong> Aim for 3-4 paragraphs, max 1 page</li>
          <li>• <strong>Customize:</strong> Tailor each cover letter to the specific job posting</li>
        </ul>
      </Card>
    </div>
  )
}

export default CoverLetterBuilder