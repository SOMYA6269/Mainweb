import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './UpcomingTools.css'

export default function UpcomingTools() {
  return (
    <div className="upcoming-tools-page">
      <Navbar />
      <div className="page-hero">
        <div className="container">
          <h1>Upcoming Tools</h1>
          <p>Exciting features coming soon to enhance your grocery management experience</p>
        </div>
      </div>
      
      <section className="tools-section">
        <div className="container">
          <div className="tools-grid">
            <div className="tool-card active">
              <div className="tool-icon">🛒</div>
              <h3>Grocery Management</h3>
              <p>Advanced inventory tracking, automated reordering, and smart shelf management for modern grocery stores.</p>
              <div className="tool-features">
                <span className="feature-tag">Smart Inventory</span>
                <span className="feature-tag">Auto Reorder</span>
                <span className="feature-tag">Shelf Management</span>
              </div>
              <Link to="/pricing" className="tool-cta">
                View Pricing →
              </Link>
            </div>
            <div className="tool-card">
              <div className="tool-icon">📱</div>
              <h3>Mobile App</h3>
              <p>Native mobile application for iOS and Android with full ERP functionality on the go.</p>
              <div className="tool-features">
                <span className="feature-tag">iOS & Android</span>
                <span className="feature-tag">Offline Mode</span>
                <span className="feature-tag">Push Notifications</span>
              </div>
              <span className="tool-cta disabled">Coming Soon</span>
            </div>
            <div className="tool-card">
              <div className="tool-icon">🤖</div>
              <h3>AI Analytics</h3>
              <p>Advanced AI-powered insights for demand forecasting, pricing optimization, and customer behavior analysis.</p>
              <div className="tool-features">
                <span className="feature-tag">Demand Forecasting</span>
                <span className="feature-tag">Price Optimization</span>
                <span className="feature-tag">Smart Insights</span>
              </div>
              <span className="tool-cta disabled">Coming Soon</span>
            </div>
            <div className="tool-card">
              <div className="tool-icon">🔔</div>
              <h3>Smart Notifications</h3>
              <p>Real-time alerts for low stock, expiry dates, and important business updates.</p>
              <div className="tool-features">
                <span className="feature-tag">Low Stock Alerts</span>
                <span className="feature-tag">Expiry Warnings</span>
                <span className="feature-tag">Custom Alerts</span>
              </div>
              <span className="tool-cta disabled">Coming Soon</span>
            </div>
            <div className="tool-card">
              <div className="tool-icon">📊</div>
              <h3>Advanced Reports</h3>
              <p>Comprehensive reporting with customizable dashboards and export options.</p>
              <div className="tool-features">
                <span className="feature-tag">Custom Dashboards</span>
                <span className="feature-tag">Export Options</span>
                <span className="feature-tag">Real-time Data</span>
              </div>
              <span className="tool-cta disabled">Coming Soon</span>
            </div>
            <div className="tool-card">
              <div className="tool-icon">🔐</div>
              <h3>Enterprise Security</h3>
              <p>Enhanced security features for multi-store operations and enterprise needs.</p>
              <div className="tool-features">
                <span className="feature-tag">Multi-Store Access</span>
                <span className="feature-tag">Role Management</span>
                <span className="feature-tag">Advanced Security</span>
              </div>
              <span className="tool-cta disabled">Coming Soon</span>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}
