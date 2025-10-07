import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import Layout from './components/Layout'
import Auth from './components/Auth'
import ResumeBuilder from './components/ResumeBuilder'
import CoverLetterBuilder from './components/CoverLetterBuilder'
import Dashboard from './components/Dashboard'
import { Link } from 'react-router-dom'
import { FileText, Mail, Sparkles, Zap, Download, ArrowRight, CheckCircle, Star, TrendingUp, Shield, Clock, Award, Target, Briefcase } from 'lucide-react'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section - Dark Professional Theme */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400">
                AI-Powered Professional Tool
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
              <span className="text-white">
                Career Success
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform your career with AI-powered resumes and cover letters. 
              Professional, modern, and designed to get you hired.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link 
                to="/resume-builder" 
                className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <FileText className="w-6 h-6 relative z-10" />
                <span className="relative z-10">Build Resume</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform relative z-10" />
              </Link>
              <Link 
                to="/cover-letter-builder" 
                className="group px-10 py-5 bg-white/5 backdrop-blur-sm border-2 border-white/10 text-white rounded-xl font-bold text-lg hover:bg-white/10 hover:border-cyan-500/50 hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                <Mail className="w-6 h-6" />
                <span>Cover Letter</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8">
              <div className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="font-medium">Free Forever</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Shield className="w-5 h-5 text-blue-400" />
                <span className="font-medium">Secure & Private</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span className="font-medium">AI-Powered</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="w-5 h-5 text-purple-400" />
                <span className="font-medium">Ready in Minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-black/30 backdrop-blur-sm border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-110 transition-all">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">50K+</div>
              <div className="text-sm text-gray-400 font-medium">Resumes Created</div>
            </div>
            <div className="transform hover:scale-110 transition-all">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">98%</div>
              <div className="text-sm text-gray-400 font-medium">Success Rate</div>
            </div>
            <div className="transform hover:scale-110 transition-all">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-2">4.9★</div>
              <div className="text-sm text-gray-400 font-medium">User Rating</div>
            </div>
            <div className="transform hover:scale-110 transition-all">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-400 to-cyan-500 bg-clip-text text-transparent mb-2">24/7</div>
              <div className="text-sm text-gray-400 font-medium">Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
              <span className="text-sm font-semibold text-cyan-400">Features</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to create professional documents that stand out
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group relative p-8 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/50 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  AI-Powered Intelligence
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Advanced AI technology creates compelling, tailored content that highlights your unique skills and achievements
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative p-8 bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-blue-500/20 rounded-2xl backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/50 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Lightning Fast Results
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Generate professional documents in minutes, not hours. Save time and focus on landing your dream job
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative p-8 bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/20 rounded-2xl backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/50 group-hover:scale-110 transition-transform">
                  <Download className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Professional PDF Export
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Download ATS-friendly PDFs in professional format, ready to impress any employer or recruiter
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
              <span className="text-sm font-semibold text-blue-400">Process</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Simple 3-Step Process
            </h2>
            <p className="text-xl text-gray-400">
              From zero to professional resume in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center group">
              <div className="relative inline-flex items-center justify-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/50 group-hover:scale-110 transition-all">
                  <span className="text-4xl font-black text-white">1</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-slate-900" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Enter Information</h3>
              <p className="text-gray-400">Fill in your details using our intuitive form</p>
            </div>

            {/* Step 2 */}
            <div className="text-center group">
              <div className="relative inline-flex items-center justify-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/50 group-hover:scale-110 transition-all">
                  <span className="text-4xl font-black text-white">2</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-slate-900" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">AI Enhancement</h3>
              <p className="text-gray-400">Our AI optimizes your content for maximum impact</p>
            </div>

            {/* Step 3 */}
            <div className="text-center group">
              <div className="relative inline-flex items-center justify-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/50 group-hover:scale-110 transition-all">
                  <span className="text-4xl font-black text-white">3</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-slate-900" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Download & Apply</h3>
              <p className="text-gray-400">Export your professional resume and get hired</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4">
              <span className="text-sm font-semibold text-purple-400">Testimonials</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-400">
              Hear from people who landed their dream jobs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Software Engineer @ Google", quote: "Landed 5 interviews in 2 weeks! This tool is a game-changer.", avatar: "SJ" },
              { name: "Michael Chen", role: "Marketing Director @ Meta", quote: "The AI suggestions were spot-on. Got my dream job offer!", avatar: "MC" },
              { name: "Emily Rodriguez", role: "Product Designer @ Apple", quote: "Best resume builder I've ever used. Highly recommended!", avatar: "ER" }
            ].map((testimonial, i) => (
              <div key={i} className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-cyan-500/50 transition-all transform hover:-translate-y-2">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center font-bold text-white">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-cyan-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-purple-600/20"></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-2xl text-gray-300 mb-12 font-medium">
            Join thousands of professionals building better careers
          </p>
          <Link 
            to="/resume-builder" 
            className="inline-flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-xl hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
          >
            <Briefcase className="w-7 h-7" />
            Start Building Now
            <ArrowRight className="w-7 h-7" />
          </Link>
          <p className="mt-8 text-gray-400 font-medium">
            No credit card required • Free forever • Takes only 5 minutes
          </p>
        </div>
      </section>
    </div>
  )
}

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AppContext)
  return user ? children : <Navigate to="/login" />
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/signup" element={<Auth mode="signup" />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/cover-letter-builder" element={<CoverLetterBuilder />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App