import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Features.css'

export default function Features() {
  return (
    <div className="features-page">
      <Navbar />
      <div className="page-hero">
        <div className="container">
          <h1>Complete Feature Set</h1>
          <p>Everything you need to run a successful grocery business</p>
        </div>
      </div>
      
      <section className="features-detail">
        <div className="container">
          <div className="features-list">
            <div className="feature-detail-card">
              <div className="feature-icon-large">📊</div>
              <h2>Smart Dashboard</h2>
              <p>Get real-time insights into your business with an intuitive dashboard that shows sales, inventory, customer data, and key metrics at a glance.</p>
              <ul>
                <li>Daily sales summary and trends</li>
                <li>Top-selling products analytics</li>
                <li>Low stock alerts and notifications</li>
                <li>Customer behavior insights</li>
                <li>Profit and loss tracking</li>
              </ul>
            </div>
            
            <div className="feature-detail-card">
              <div className="feature-icon-large">📦</div>
              <h2>Inventory Management</h2>
              <p>Never run out of stock with intelligent inventory management that tracks products, manages suppliers, and alerts you when items are running low.</p>
              <ul>
                <li>Real-time stock tracking</li>
                <li>Barcode scanning support</li>
                <li>Supplier management</li>
                <li>Expiry date tracking</li>
                <li>Batch and serial number tracking</li>
              </ul>
            </div>
            
            <div className="feature-detail-card">
              <div className="feature-icon-large">🧾</div>
              <h2>Billing & POS</h2>
              <p>Process sales quickly and accurately with our powerful billing system that's GST compliant and supports multiple payment methods.</p>
              <ul>
                <li>Quick bill generation</li>
                <li>GST compliance (GSTR-1, GSTR-2)</li>
                <li>Multiple payment modes</li>
                <li>Receipt printing</li>
                <li>Credit and debit notes</li>
              </ul>
            </div>
            
            <div className="feature-detail-card">
              <div className="feature-icon-large">🛒</div>
              <h2>Purchase Orders</h2>
              <p>Streamline your procurement process with automated purchase order management and supplier tracking.</p>
              <ul>
                <li>PO generation and tracking</li>
                <li>Supplier comparison</li>
                <li>Delivery tracking</li>
                <li>Payment management</li>
                <li>Purchase history</li>
              </ul>
            </div>
            
            <div className="feature-detail-card">
              <div className="feature-icon-large">👥</div>
              <h2>Customer Management</h2>
              <p>Build stronger relationships with your customers through comprehensive CRM features.</p>
              <ul>
                <li>Customer database</li>
                <li>Purchase history tracking</li>
                <li>Loyalty programs</li>
                <li>Credit management</li>
                <li>Customer communication</li>
              </ul>
            </div>
            
            <div className="feature-detail-card">
              <div className="feature-icon-large">🤖</div>
              <h2>AI Assistant</h2>
              <p>Get intelligent recommendations powered by AI to optimize your business operations.</p>
              <ul>
                <li>Price optimization suggestions</li>
                <li>Demand forecasting</li>
                <li>Customer insights</li>
                <li>Inventory optimization</li>
                <li>Business growth tips</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

