import { motion } from 'framer-motion'

function Gallery({ items }) {
  return (
    <div className="gallery-grid">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          className={`gallery-item ${index === 0 ? 'tall' : ''}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: index * 0.08 }}
          whileHover={{ scale: 1.03 }}
        >
          <img src={item.image} alt={item.title} loading="lazy" />
          <div className="gallery-overlay">
            <h3>{item.title}</h3>
            <button type="button">View</button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default Gallery
