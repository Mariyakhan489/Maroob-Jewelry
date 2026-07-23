import { motion } from 'framer-motion'
import { FiHeart, FiShoppingBag, FiEye } from 'react-icons/fi'

function ProductCard({ product, onAddToCart, onQuickView, onWishlistToggle, isWishlisted }) {
  return (
    <motion.article
      className="product-card"
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button type="button" className={`wishlist-btn ${isWishlisted ? 'active' : ''}`} aria-label="Add to wishlist" onClick={() => onWishlistToggle(product.id)}>
          <FiHeart />
        </button>
        <button type="button" className="view-btn" aria-label="Quick view" onClick={() => onQuickView(product)}>
          <FiEye />
        </button>
      </div>
      <div className="product-info">
        <div className="product-top">
          <p className="product-category">{product.category}</p>
          <span className="product-rating">★ {product.rating}</span>
        </div>
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <span className="price">{product.price}</span>
          <button type="button" className="add-cart-btn" onClick={() => onAddToCart(product)}>
            <FiShoppingBag /> Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default ProductCard
