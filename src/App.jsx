import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Loader from './components/Loader'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import About from './pages/About'
import Collections from './pages/Collections'
import GalleryPage from './pages/Gallery'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'
import './App.css'

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedRoutes({ addToCart, openQuickView }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home addToCart={addToCart} openQuickView={openQuickView} /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/collections" element={<PageTransition><Collections addToCart={addToCart} openQuickView={openQuickView} /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><GalleryPage /></PageTransition>} />
        <Route path="/testimonials" element={<PageTransition><Testimonials /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [checkoutSuccess, setCheckoutSuccess] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (loading) {
    return <Loader />
  }

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) return prev
      return [...prev, product]
    })
    setCartOpen(true)
  }

  const openQuickView = (product) => {
    setSelectedProduct(product)
  }

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleCheckout = () => {
    if (cartItems.length === 0) return
    setCheckoutSuccess(true)
    setCartOpen(false)
    setCartItems([])
  }

  return (
    <Router>
      <ScrollToTop />
      <Navbar scrolled={scrolled} cartCount={cartItems.length} onCartClick={() => setCartOpen(true)} />
      <AnimatedRoutes addToCart={addToCart} openQuickView={openQuickView} />
      <Footer />
      <CartDrawer items={cartItems} open={cartOpen} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onCheckout={handleCheckout} />
      {selectedProduct ? (
        <div className="product-modal" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal-card" onClick={(event) => event.stopPropagation()}>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="product-modal-content">
              <p className="eyebrow">Quick View</p>
              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.category}</p>
              <p>{selectedProduct.description}</p>
              <p className="product-modal-price">{selectedProduct.price}</p>
              <button type="button" className="btn btn-primary" onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
            </div>
          </div>
        </div>
      ) : null}
      {checkoutSuccess ? (
        <div className="product-modal" onClick={() => setCheckoutSuccess(false)}>
          <div className="product-modal-card checkout-card" onClick={(event) => event.stopPropagation()}>
            <p className="eyebrow">Order Confirmed</p>
            <h3>Thank you for your purchase</h3>
            <p>Your beautiful selection is being prepared with care. Our team will contact you shortly.</p>
            <button type="button" className="btn btn-primary" onClick={() => setCheckoutSuccess(false)}>Continue Shopping</button>
          </div>
        </div>
      ) : null}
    </Router>
  )
}

export default App
