import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiShoppingBag } from 'react-icons/fi'

function CartDrawer({ items, open, onClose, onRemove, onCheckout }) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price.replace(/[^0-9]/g, '')), 0)

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div className="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside className="cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
            <div className="cart-header">
              <h3>Your Cart</h3>
              <button type="button" onClick={onClose} className="icon-btn" aria-label="Close cart">
                <FiX />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="cart-empty">
                <FiShoppingBag />
                <p>Your cart is empty.</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {items.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <h4>{item.name}</h4>
                        <p>{item.price}</p>
                      </div>
                      <button type="button" className="text-btn" onClick={() => onRemove(item.id)}>Remove</button>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>PKR {subtotal.toLocaleString()}</strong>
                  </div>
                  <button type="button" className="btn btn-primary full-width" onClick={onCheckout}>Proceed to Checkout</button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}

export default CartDrawer
