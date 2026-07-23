import { motion } from 'framer-motion'
import Button from './Button'

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-overlay" />
      <motion.div
        className="container hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">Crafted with love • Premium quality</p>
        <h1>Timeless Beauty, Crafted with Love</h1>
        <p className="hero-copy">
          Premium jewelry designed with elegance and inspired by friendship.
        </p>
        <div className="hero-actions">
          <Button to="/collections">Shop Collection</Button>
          <Button to="/contact" variant="secondary">Contact Us</Button>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
