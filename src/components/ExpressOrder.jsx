import { useState } from 'react'
import './ExpressOrder.css'

const MENU_CATEGORIES = [
  { key: 'popular', label: 'Popular', icon: '⭐' },
  { key: 'snacks', label: 'Snacks', icon: '🍿' },
  { key: 'meals', label: 'Meals', icon: '🍽️' },
  { key: 'drinks', label: 'Drinks', icon: '🥤' },
  { key: 'desserts', label: 'Desserts', icon: '🍦' },
]

const MENU_ITEMS = [
  { id: 1, name: 'Classic Vada Pav', price: 60, category: 'popular', prep: 3, rating: 4.8, orders: 1240, icon: '🥙', veg: true },
  { id: 2, name: 'Chicken Biryani', price: 250, category: 'meals', prep: 8, rating: 4.7, orders: 890, icon: '🍛', veg: false },
  { id: 3, name: 'Masala Dosa', price: 120, category: 'meals', prep: 6, rating: 4.6, orders: 650, icon: '🫓', veg: true },
  { id: 4, name: 'Paneer Tikka', price: 180, category: 'popular', prep: 5, rating: 4.9, orders: 1100, icon: '🧀', veg: true },
  { id: 5, name: 'Cold Coffee', price: 90, category: 'drinks', prep: 2, rating: 4.5, orders: 2100, icon: '☕', veg: true },
  { id: 6, name: 'Mango Lassi', price: 80, category: 'drinks', prep: 2, rating: 4.7, orders: 1800, icon: '🥭', veg: true },
  { id: 7, name: 'Samosa (2 pcs)', price: 50, category: 'snacks', prep: 3, rating: 4.6, orders: 3200, icon: '🥟', veg: true },
  { id: 8, name: 'French Fries', price: 100, category: 'snacks', prep: 4, rating: 4.3, orders: 980, icon: '🍟', veg: true },
  { id: 9, name: 'Butter Chicken', price: 280, category: 'meals', prep: 10, rating: 4.8, orders: 720, icon: '🍗', veg: false },
  { id: 10, name: 'Kulfi Stick', price: 60, category: 'desserts', prep: 1, rating: 4.4, orders: 1500, icon: '🍦', veg: true },
  { id: 11, name: 'Gulab Jamun', price: 70, category: 'desserts', prep: 2, rating: 4.6, orders: 900, icon: '🍩', veg: true },
  { id: 12, name: 'Lime Soda', price: 50, category: 'drinks', prep: 1, rating: 4.2, orders: 2800, icon: '🍋', veg: true },
]

export default function ExpressOrder() {
  const [category, setCategory] = useState('popular')
  const [cart, setCart] = useState([])
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [seatNumber, setSeatNumber] = useState('')

  const filtered = category === 'popular'
    ? MENU_ITEMS.filter(i => i.category === 'popular' || i.orders > 1000).slice(0, 6)
    : MENU_ITEMS.filter(i => i.category === category)

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(c => c.id === item.id)
      if (exists) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
      return [...prev, { ...item, qty: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: c.qty - 1 } : c).filter(c => c.qty > 0))
  }

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0)
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0)
  const estTime = Math.max(...cart.map(c => c.prep), 0)

  const placeOrder = () => {
    if (cart.length === 0 || !seatNumber) return
    setOrderPlaced(true)
    setTimeout(() => {
      setOrderPlaced(false)
      setCart([])
      setSeatNumber('')
    }, 5000)
  }

  return (
    <section className="express-order" id="order">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Express Service</span>
          <h2 className="section-title">
            Mobile <span className="gradient-text">Food & Drinks</span>
          </h2>
          <p className="section-subtitle">
            Order from your seat — delivered before the next over
          </p>
        </div>

        <div className="order-layout">
          {/* Menu Panel */}
          <div className="menu-panel">
            {/* Category Tabs */}
            <div className="menu-categories">
              {MENU_CATEGORIES.map(c => (
                <button
                  key={c.key}
                  className={`cat-btn ${category === c.key ? 'active' : ''}`}
                  onClick={() => setCategory(c.key)}
                  id={`cat-${c.key}`}
                >
                  <span className="cat-icon">{c.icon}</span>
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            {/* Menu Grid */}
            <div className="menu-grid">
              {filtered.map((item, i) => {
                const inCart = cart.find(c => c.id === item.id)
                return (
                  <div key={item.id} className="menu-item glass-card" style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className="menu-item-header">
                      <span className="menu-item-icon">{item.icon}</span>
                      {item.veg ? (
                        <span className="veg-badge" title="Vegetarian">🟢</span>
                      ) : (
                        <span className="veg-badge" title="Non-vegetarian">🔴</span>
                      )}
                    </div>
                    <h4 className="menu-item-name">{item.name}</h4>
                    <div className="menu-item-meta">
                      <span className="menu-item-rating">⭐ {item.rating}</span>
                      <span className="menu-item-prep">⏱ {item.prep} min</span>
                    </div>
                    <div className="menu-item-footer">
                      <span className="menu-item-price">₹{item.price}</span>
                      {inCart ? (
                        <div className="qty-controls">
                          <button className="qty-btn" onClick={() => removeFromCart(item.id)}>−</button>
                          <span className="qty-value">{inCart.qty}</span>
                          <button className="qty-btn" onClick={() => addToCart(item)}>+</button>
                        </div>
                      ) : (
                        <button className="add-btn" onClick={() => addToCart(item)} id={`add-${item.id}`}>
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Cart Panel */}
          <div className="cart-panel">
            <div className="cart-card glass-card">
              <h3 className="cart-title">
                🛒 Your Order
                {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
              </h3>

              {orderPlaced ? (
                <div className="order-success animate-scaleIn">
                  <span className="success-icon">✅</span>
                  <h4>Order Placed!</h4>
                  <p>Estimated delivery: <strong>{estTime} mins</strong></p>
                  <p className="success-seat">Seat: {seatNumber}</p>
                  <div className="order-tracking">
                    <div className="tracking-step active">
                      <span className="tracking-dot" />
                      <span>Confirmed</span>
                    </div>
                    <div className="tracking-line" />
                    <div className="tracking-step">
                      <span className="tracking-dot" />
                      <span>Preparing</span>
                    </div>
                    <div className="tracking-line" />
                    <div className="tracking-step">
                      <span className="tracking-dot" />
                      <span>On the way</span>
                    </div>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="cart-empty">
                  <span className="cart-empty-icon">🍽️</span>
                  <p>Your cart is empty</p>
                  <span className="cart-empty-hint">Add items from the menu</span>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <span className="cart-item-icon">{item.icon}</span>
                        <div className="cart-item-info">
                          <span className="cart-item-name">{item.name}</span>
                          <span className="cart-item-price">₹{item.price} × {item.qty}</span>
                        </div>
                        <span className="cart-item-total">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>

                  <div className="cart-seat">
                    <label htmlFor="seat-input" className="seat-label">Seat / Section</label>
                    <input
                      id="seat-input"
                      type="text"
                      className="seat-input"
                      placeholder="e.g., N-42"
                      value={seatNumber}
                      onChange={e => setSeatNumber(e.target.value)}
                    />
                  </div>

                  <div className="cart-summary">
                    <div className="summary-row">
                      <span>Subtotal</span>
                      <span>₹{total}</span>
                    </div>
                    <div className="summary-row">
                      <span>Est. Time</span>
                      <span>{estTime} min</span>
                    </div>
                    <div className="summary-row summary-total">
                      <span>Total</span>
                      <span>₹{total}</span>
                    </div>
                  </div>

                  <button
                    className="btn btn-primary btn-lg place-order-btn"
                    onClick={placeOrder}
                    disabled={!seatNumber}
                    id="place-order"
                  >
                    Place Order — ₹{total}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
