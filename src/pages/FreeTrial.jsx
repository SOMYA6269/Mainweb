import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './FreeTrial.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export default function FreeTrial() {
  const navigate = useNavigate()
  const [trialForm, setTrialForm] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: 'grocery',
    plan: 'basic'
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleTrialSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')
    setErrors({})

    try {
      const response = await fetch(`${API_URL}/trials`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(trialForm),
      })

      const data = await response.json()

      if (!response.ok) {
        // Handle validation errors from backend
        if (data.errors && Array.isArray(data.errors)) {
          const newErrors = {}
          data.errors.forEach(error => {
            newErrors[error.path || error.param] = error.msg
          })
          setErrors(newErrors)
          setSubmitMessage(data.message || 'Please correct the errors and try again.')
        } else {
          setSubmitMessage(data.message || 'Something went wrong. Please try again.')
        }
        setIsSubmitting(false)
        return
      }

      // Success
      setSubmitMessage(data.message || 'Thank you! Your 7-day free trial will start immediately. Check your email for login credentials.')
      setTrialForm({ name: '', email: '', phone: '', businessName: '', businessType: 'grocery', plan: 'basic' })
      
      // Navigate after a short delay
      setTimeout(() => {
        navigate('/')
      }, 2000)
    } catch (error) {
      console.error('Error submitting trial:', error)
      setSubmitMessage('Network error. Please check your connection and try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="trial-page">
      <Navbar />
      <div className="page-hero">
        <div className="container">
          <h1>Start Your Free 7-Day Trial</h1>
          <p>Experience the full power of our grocery ERP. No credit card required.</p>
        </div>
      </div>
      
      <section className="trial-form-section">
        <div className="container">
          <div className="trial-form-container">
            <form onSubmit={handleTrialSubmit} className="trial-form-full">
              <div className="form-section">
                <h3>👤 Personal Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      type="text"
                      value={trialForm.name}
                      onChange={(e) => setTrialForm({...trialForm, name: e.target.value})}
                      required
                      placeholder="John Doe"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      value={trialForm.email}
                      onChange={(e) => setTrialForm({...trialForm, email: e.target.value})}
                      required
                      placeholder="john.doe@example.com"
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      type="tel"
                      value={trialForm.phone}
                      onChange={(e) => setTrialForm({...trialForm, phone: e.target.value})}
                      required
                      placeholder="+91 9876543210"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="businessName">Business Name *</label>
                    <input
                      id="businessName"
                      type="text"
                      value={trialForm.businessName}
                      onChange={(e) => setTrialForm({...trialForm, businessName: e.target.value})}
                      required
                      placeholder="My Grocery Store"
                      className="form-input"
                    />
                    {errors.businessName && (
                      <span className="error-message">{errors.businessName}</span>
                    )}
                    {errors.name && (
                      <span className="error-message">{errors.name}</span>
                    )}
                    {errors.email && (
                      <span className="error-message">{errors.email}</span>
                    )}
                    {errors.phone && (
                      <span className="error-message">{errors.phone}</span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="form-section">
                <h3>🏪 Business Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="businessType">Business Type</label>
                    <select 
                      id="businessType"
                      value={trialForm.businessType} 
                      onChange={(e) => setTrialForm({...trialForm, businessType: e.target.value})}
                      className="form-input"
                    >
                      <option value="grocery">Grocery Store</option>
                      <option value="supermarket">Supermarket</option>
                      <option value="convenience">Convenience Store</option>
                      <option value="wholesale">Wholesale</option>
                      <option value="other">Other Retail</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="plan">Preferred Plan</label>
                    <select 
                      id="plan"
                      value={trialForm.plan} 
                      onChange={(e) => setTrialForm({...trialForm, plan: e.target.value})}
                      className="form-input"
                    >
                      <option value="basic">Basic - ₹299/month</option>
                      <option value="standard">Standard - ₹999/month</option>
                      <option value="premium">Premium - ₹1,299/month</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {submitMessage && (
                <div className={`submit-message ${submitMessage.includes('Thank you') ? 'success' : 'error'}`}>
                  {submitMessage}
                </div>
              )}
              <button 
                type="submit" 
                className="trial-submit-btn-large"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Start My Free Trial'}
              </button>
              <p className="trial-terms">
                By starting your trial, you agree to our <a href="/legal/terms">Terms of Service</a> and <a href="/legal/privacy">Privacy Policy</a>. 
                You can cancel anytime during the trial period.
              </p>
            </form>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

