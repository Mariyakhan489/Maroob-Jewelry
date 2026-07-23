import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

const filters = ['All', 'Bridal Jewelry', 'Necklace Sets', 'Earrings', 'Rings', 'Bangles', 'Bracelets', 'Pendants', 'Fashion Jewelry', 'Gift Collection']

function Collections({ addToCart, openQuickView }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [wishlist, setWishlist] = useState([])

  const visibleProducts = products.filter((product) => {
    const matchesFilter = activeFilter === 'All' ? true : product.category === activeFilter
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]))
  }

  return (
    <main className="page">
      <section className="page-hero small-hero">
        <div className="container">
          <p className="eyebrow">Collections</p>
          <h1>Discover pieces made to glow</h1>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Shop by Category" title="Browse our premium jewelry" />
        <div className="search-row">
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search jewelry" />
          <span>{wishlist.length} saved</span>
        </div>
        <div className="chip-row filters">
          {filters.map((filter) => (
            <button key={filter} type="button" className={`chip ${activeFilter === filter ? 'active' : ''}`} onClick={() => setActiveFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} onQuickView={openQuickView} onWishlistToggle={toggleWishlist} isWishlisted={wishlist.includes(product.id)} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default Collections
