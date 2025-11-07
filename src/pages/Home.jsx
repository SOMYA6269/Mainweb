import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import logoImg from '../assets/images/DD.png'
import './Home.css'

export default function Home() {
  return (
    <div className="homepage">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-logo-container">
            <img src={logoImg} alt="Drag & Drop Logo" className="hero-logo-img" />
          </div>
          <div className="hero-badge">
            <span className="badge-icon">🚀</span>
            <span>Trusted by 50+ Grocery Stores</span>
          </div>
          <h1 className="hero-title">Drag Your Data & Drop Your Power</h1>
          <p className="hero-subtitle">
            Our Grocery ERP simplifies store operations and empowers shop owners with smart automation. 
            Built with a modern and intuitive interface, it provides a seamless experience for managing 
            customers, inventory, billing, purchase orders, financial records, and more — all in one place.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Active Stores</div>
            </div>
            <div className="stat">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
          <div className="hero-buttons">
            <Link to="/trial" className="btn-primary">
              <span className="btn-icon">🎯</span>
              Start Free 7-Day Trial
            </Link>
            <Link to="/demo" className="btn-secondary">
              <span className="btn-icon">👀</span>
              Try Demo Now
            </Link>
          </div>
          <div className="hero-note">
            <span className="note-icon">✅</span>
            <span>No credit card required • Setup in 5 minutes • Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Our ERP?</h2>
            <p className="section-subtitle">
              Unlike traditional ERP systems that are complicated and expensive, our solution is lightweight, 
              affordable, and built specifically for grocery and retail stores. It combines simplicity with power — 
              allowing store owners to monitor real-time stock levels, generate quick bills, track expenses, 
              and make data-driven business decisions with ease.
            </p>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">🎯</div>
              <h3>Made for Indian Stores</h3>
              <p>Designed with Indian grocery business practices, GST compliance, and local requirements in mind.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">📊</div>
              <h3>Real-Time Analytics</h3>
              <p>Monitor real-time stock levels, track sales performance, and make data-driven business decisions instantly with comprehensive analytics dashboard.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🤖</div>
              <h3>AI-Assisted Operations</h3>
              <p>Smart automation and AI-powered insights that help you manage your business more efficiently. Get intelligent recommendations for inventory, pricing, and operations.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">💰</div>
              <h3>Affordable Pricing</h3>
              <p>Starting at just ₹299/month. No hidden costs, no expensive setup fees, no long-term contracts.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🔧</div>
              <h3>Easy Setup</h3>
              <p>Get started in 5 minutes. No technical knowledge required. Our team helps you migrate from day one.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">📱</div>
              <h3>Multi-Device Accessibility</h3>
              <p>Access your business anytime, anywhere. Manage your store from desktop, tablet, or mobile with full-featured access across all devices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="pricing-preview">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Simple, Transparent Pricing</h2>
            <p className="section-subtitle">
              Choose the plan that fits your store size. Upgrade or downgrade anytime.
            </p>
          </div>
          <div className="pricing-preview-grid">
            <div className="pricing-preview-card basic-card">
              <div className="pricing-badge">First Month Offer</div>
              <h3>Basic</h3>
              <div className="price-container">
                <div className="price-strike">₹499</div>
                <div className="price">₹299<span>/first month</span></div>
                <div className="price-then">Then ₹499/month</div>
              </div>
              <Link to="/pricing" className="btn-outline">View Details</Link>
            </div>
            <div className="pricing-preview-card standard-card">
              <div className="pricing-badge popular-badge">Most Popular</div>
              <h3>Standard</h3>
              <div className="price-container">
                <div className="price-strike">₹999</div>
                <div className="price">₹799<span>/first month</span></div>
                <div className="price-then">Then ₹999/month</div>
              </div>
              <Link to="/pricing" className="btn-outline">View Details</Link>
            </div>
            <div className="pricing-preview-card premium-card">
              <div className="pricing-badge premium-badge">Best Value</div>
              <h3>Premium</h3>
              <div className="price-container">
                <div className="price-strike">₹1,299</div>
                <div className="price">₹999<span>/first month</span></div>
                <div className="price-then">Then ₹1,299/month</div>
              </div>
              <Link to="/pricing" className="btn-outline">View Details</Link>
            </div>
          </div>
          <div className="pricing-note">
            <Link to="/trial" className="trial-link">Start your 7-day free trial →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

