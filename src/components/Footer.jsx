import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiInstagram, FiFacebook, FiPhone, FiMapPin } from 'react-icons/fi'

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>Maroob Jewelry</h3>
          <p>Luxury jewelry crafted with elegance, warmth, and timeless beauty.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/collections">Collections</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><FiMapPin /> Shop 6, Sector F-9, Phase 6, Hayatabad</li>
            <li><FiPhone /> +92 303 8629987</li>
          </ul>
        </div>
        <div>
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FiInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FiFacebook /></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Maroob Jewelry. All rights reserved.</p>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input type="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
      {subscribed ? <p className="newsletter-success">Thanks for subscribing to Maroob updates.</p> : null}
    </footer>
  )
}

export default Footer
