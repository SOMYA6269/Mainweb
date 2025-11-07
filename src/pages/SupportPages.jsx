import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './SupportPages.css'

export default function SupportPages() {
  const { page } = useParams()
  
  const content = {
    'help-center': {
      title: 'Help Center',
      content: <HelpCenterContent />
    },
    'contact': {
      title: 'Contact Us',
      content: <ContactContent />
    },
    'documentation': {
      title: 'Documentation',
      content: <DocumentationContent />
    },
    'training': {
      title: 'Training',
      content: <TrainingContent />
    }
  }
  
  const currentContent = content[page] || content['help-center']
  
  return (
    <div className="support-page">
      <Navbar />
      <div className="page-hero">
        <div className="container">
          <h1>{currentContent.title}</h1>
          <p>We're here to help you succeed</p>
        </div>
      </div>
      <section className="support-content">
        <div className="container">
          {currentContent.content}
        </div>
      </section>
      <Footer />
    </div>
  )
}

function HelpCenterContent() {
  return (
    <div>
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        <div className="faq-item">
          <h3>How do I get started?</h3>
          <p>Sign up for a free 7-day trial. No credit card required. You'll have full access to all features during the trial period.</p>
        </div>
        <div className="faq-item">
          <h3>Can I import my existing data?</h3>
          <p>Yes! We provide tools to import your existing inventory, customer, and sales data. Our support team will help you with the migration process.</p>
        </div>
        <div className="faq-item">
          <h3>Is there a mobile app?</h3>
          <p>Our ERP is fully responsive and works on all devices including smartphones and tablets. You can access all features from any device with an internet connection.</p>
        </div>
        <div className="faq-item">
          <h3>What payment methods do you accept?</h3>
          <p>We accept all major credit cards, debit cards, UPI, and net banking. Payments are processed securely.</p>
        </div>
      </div>
    </div>
  )
}

function ContactContent() {
  return (
    <div className="contact-content">
      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">📧</div>
          <h3>Email</h3>
          <p>dragdroperp@gmail.com</p>
          <span>Response within 2 hours</span>
        </div>
      </div>
      <div className="contact-form-container">
        <h3>Send us a Message</h3>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  )
}

function DocumentationContent() {
  return (
    <div className="documentation-content">
      <h2>How Our ERP Works</h2>
      <p className="doc-intro">Our comprehensive grocery management system helps you streamline operations, track profits, manage inventory, and grow your business efficiently. Here's how each feature works:</p>
      
      <div className="features-docs">
        <div className="feature-doc-card">
          <div className="feature-doc-icon">📊</div>
          <h3>Daily & Monthly Profit Tracking</h3>
          <p>Get real-time insights into your business performance with comprehensive profit tracking. View daily sales, expenses, and net profit at a glance. Monthly reports help you understand trends and make informed decisions for business growth.</p>
          <ul>
            <li>Real-time profit calculations</li>
            <li>Daily sales summaries</li>
            <li>Monthly profit reports</li>
            <li>Expense tracking and categorization</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">📦</div>
          <h3>Purchase Management</h3>
          <p>Streamline your procurement process with automated purchase order management. Track daily purchases from suppliers, manage delivery schedules, and maintain detailed purchase history for better inventory planning.</p>
          <ul>
            <li>Create purchase orders daily</li>
            <li>Track supplier deliveries</li>
            <li>Manage purchase history</li>
            <li>Automated inventory updates</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">⚠️</div>
          <h3>Smart Alerts & Notifications</h3>
          <p>Never miss important updates with intelligent alert systems. Get notified about low stock levels before items run out, receive expiry date warnings to prevent waste, and stay on top of critical business metrics.</p>
          <ul>
            <li>Low stock alerts - Get notified when items are running low</li>
            <li>Expiry date alerts - Prevent waste with timely expiry warnings</li>
            <li>Customizable alert thresholds</li>
            <li>Push notifications and email alerts</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">💬</div>
          <h3>Billing via WhatsApp</h3>
          <p>Send bills directly to customers via WhatsApp for faster, more convenient service. Generate professional bills instantly and share them through WhatsApp, making it easy for customers to receive and pay invoices.</p>
          <ul>
            <li>Generate bills instantly</li>
            <li>Send bills via WhatsApp</li>
            <li>Professional invoice templates</li>
            <li>Quick payment tracking</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">📱</div>
          <h3>Barcode Scanner</h3>
          <p>Speed up your checkout process with integrated barcode scanning. Quickly add products to inventory, process sales, and update stock levels by simply scanning product barcodes using your device camera.</p>
          <ul>
            <li>Scan barcodes with device camera</li>
            <li>Quick product lookup</li>
            <li>Instant inventory updates</li>
            <li>Faster billing process</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">👥</div>
          <h3>Add Customer & Debtors</h3>
          <p>Efficiently manage your customer database and track outstanding payments. Add new customers with complete details, assign them as debtors, track their purchase history, and manage credit limits. Send automatic payment reminders and maintain accurate records of all transactions.</p>
          <ul>
            <li>Add new customers with full details</li>
            <li>Manage debtors and track outstanding payments</li>
            <li>Set credit limits per customer</li>
            <li>Track customer purchase history</li>
            <li>Automated payment reminders</li>
            <li>Customer debt reporting</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">🛒</div>
          <h3>Add Product & Inventory</h3>
          <p>Complete control over your product catalog and stock levels. Add products with barcode, pricing, categories, and supplier information. Manage inventory in real-time with automatic stock updates, low stock alerts, and expiry tracking for perishable items.</p>
          <ul>
            <li>Add products with barcode, name, price, category</li>
            <li>Set product pricing and apply discounts</li>
            <li>Manage product categories and subcategories</li>
            <li>Real-time inventory tracking</li>
            <li>Track stock levels automatically</li>
            <li>Manage supplier information per product</li>
            <li>Bulk product import</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">🤖</div>
          <h3>AI Assistant</h3>
          <p>Get intelligent recommendations and automated assistance powered by AI. The AI assistant helps with pricing decisions, inventory optimization, demand forecasting, and provides actionable business insights to help grow your store.</p>
          <ul>
            <li>Smart pricing recommendations based on market trends</li>
            <li>Inventory optimization suggestions</li>
            <li>Demand forecasting for better planning</li>
            <li>Business growth insights and tips</li>
            <li>Voice commands for quick actions</li>
            <li>Automated billing suggestions</li>
          </ul>
        </div>

        <div className="feature-doc-card">
          <div className="feature-doc-icon">🧾</div>
          <h3>Advanced Billing System</h3>
          <p>Create professional bills quickly with our advanced POS system. Support for multiple payment methods, GST compliance, receipt printing, and seamless integration with inventory and customer management. All bills are automatically tracked for profit calculations.</p>
          <ul>
            <li>Quick bill generation</li>
            <li>GST compliant invoices</li>
            <li>Multiple payment modes</li>
            <li>Receipt printing</li>
            <li>Credit and debit notes</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function TrainingContent() {
  return (
    <div>
      <h2>Training Programs</h2>
      <div className="training-grid">
        <div className="training-card">
          <h3>Basic Training</h3>
          <p>Perfect for new users. Learn the fundamentals of using our ERP system.</p>
          <ul>
            <li>2-hour live session</li>
            <li>Basic features walkthrough</li>
            <li>Q&A session</li>
          </ul>
        </div>
        <div className="training-card">
          <h3>Advanced Training</h3>
          <p>Deep dive into advanced features and optimization techniques.</p>
          <ul>
            <li>4-hour comprehensive session</li>
            <li>Advanced features training</li>
            <li>Best practices workshop</li>
          </ul>
        </div>
        <div className="training-card">
          <h3>Custom Training</h3>
          <p>Tailored training program for your specific business needs.</p>
          <ul>
            <li>Customized curriculum</li>
            <li>One-on-one sessions</li>
            <li>Ongoing support</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

