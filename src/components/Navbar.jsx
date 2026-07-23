import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiMenu, FiX, FiShoppingBag } from 'react-icons/fi'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/collections', label: 'Collections' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

function Navbar({ scrolled, cartCount, onCartClick }) {
  const [open, setOpen] = useState(false)

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-wrap">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">M</span>
          <div>
            <strong>Maroob Jewelry</strong>
            <small>Luxury Crafted</small>
          </div>
        </NavLink>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <button type="button" className="cart-btn" onClick={onCartClick}>
            <FiShoppingBag />
            {cartCount > 0 ? <span>{cartCount}</span> : null}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
