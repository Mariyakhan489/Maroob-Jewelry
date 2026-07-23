import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import SectionTitle from '../components/SectionTitle'
import ProductCard from '../components/ProductCard'
import Gallery from '../components/Gallery'
import products from '../data/products'
import testimonials from '../data/testimonials'
import { FiAward, FiStar, FiShield, FiHeart, FiHeadphones, FiGift } from 'react-icons/fi'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const categories = [
  'Bridal Jewelry',
  'Necklace Sets',
  'Earrings',
  'Rings',
  'Bangles',
  'Bracelets',
  'Pendants',
  'Fashion Jewelry',
  'Gift Collection',
]

const reasons = [
  { icon: FiAward, title: 'Premium Quality', text: 'Meticulously crafted pieces with lasting shine.' },
  { icon: FiStar, title: 'Elegant Designs', text: 'Timeless styling that fits every celebration.' },
  { icon: FiShield, title: 'Affordable Luxury', text: 'Luxury finishes at accessible prices.' },
  { icon: FiHeart, title: 'Trusted Local Brand', text: 'Built on friendship, quality, and lasting relationships.' },
  { icon: FiHeadphones, title: 'Friendly Support', text: 'A warm team ready to guide you with care.' },
  { icon: FiGift, title: 'Beautiful Packaging', text: 'Gift-ready elegance in every detail.' },
]

const galleryItems = [
  { title: 'Bridal Glow', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80' },
  { title: 'Golden Charm', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80' },
  { title: 'Luxury Stack', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80' },
]

function Home({ addToCart, openQuickView }) {
  return (
    <main>
      <Hero />

      <section className="section container">
        <SectionTitle eyebrow="Our Story" title="Crafted for elegance, friendship, and celebration" text="Maroob Jewelry brings together timeless beauty, quality craftsmanship, and warm service for every occasion." />
        <motion.div className="story-grid" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
          <div className="story-card">
            <h3>Mission</h3>
            <p>To create beautiful, accessible jewelry that reflects confidence, grace, and joy.</p>
          </div>
          <div className="story-card">
            <h3>Vision</h3>
            <p>To become a cherished local luxury brand known for elegance and trust.</p>
          </div>
          <div className="story-card">
            <h3>Values</h3>
            <p>Friendship, quality, creativity, and exceptional customer care guide everything we do.</p>
          </div>
        </motion.div>
      </section>

      <section className="section container">
        <div className="promo-banner">
          <div>
            <p className="eyebrow">Limited Edition</p>
            <h3>Bridal sparkle for your most cherished moments</h3>
            <p>Explore curated pieces designed for elegance, warmth, and lasting memories.</p>
          </div>
          <a href="/collections" className="btn btn-primary">View Bridal Collection</a>
        </div>

        <SectionTitle eyebrow="Collections" title="Discover the signature pieces" text="A curated selection of artistic jewelry made to shine." />
        <div className="chip-row">
          {categories.map((category) => (
            <span key={category} className="chip">{category}</span>
          ))}
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} onQuickView={openQuickView} />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Featured Collection" title="Luxury pieces in motion" />
        <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} slidesPerView={1} spaceBetween={30} breakpoints={{ 768: { slidesPerView: 2 } }}>
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="featured-slide">
                <img src={product.image} alt={product.name} />
                <div>
                  <p className="eyebrow">Featured</p>
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Why Choose Us" title="The Maroob difference" />
        <div className="reason-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div key={reason.title} className="reason-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.08 }}>
                <Icon />
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Testimonials" title="Loved by our clients" />
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="testimonial-card">
              <p className="stars">★★★★★</p>
              <p>“{testimonial.quote}”</p>
              <h3>{testimonial.name}</h3>
              <span>{testimonial.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Gallery" title="A closer look at our luxury pieces" />
        <Gallery items={galleryItems} />
      </section>
    </main>
  )
}

export default Home
