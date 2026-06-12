import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, clearCart, totalItems, totalPrice } = useCart()
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [checkoutDone, setCheckoutDone] = useState(false)

  const discount = couponApplied ? Math.round(totalPrice * 0.1) : 0
  const shipping = totalPrice > 50000 ? 0 : 499
  const gst = Math.round((totalPrice - discount) * 0.03)
  const grandTotal = totalPrice - discount + shipping + gst

  const handleCoupon = () => {
    if (coupon.trim().toUpperCase() === 'LUMIERE10') {
      setCouponApplied(true)
    } else {
      alert('Invalid coupon code. Try LUMIERE10')
    }
  }

  const handleCheckout = () => {
    setCheckoutDone(true)
    clearCart()
  }

  if (checkoutDone) {
    return (
      <div style={{ background: '#FAF7F2', minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="container text-center py-5">
          <div style={{ fontSize: '4rem', marginBottom: 20 }}>🎉</div>
          <h2 className="fw-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>Order Placed Successfully!</h2>
          <p style={{ color: '#666', maxWidth: 480, margin: '0 auto 28px' }}>
            Thank you for shopping with Lumière Jewels. You'll receive a confirmation email within minutes. Our team will be in touch to arrange delivery.
          </p>
          <Link to="/products" className="btn btn-gold px-5">Continue Shopping</Link>
        </div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ background: '#FAF7F2', minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="container text-center py-5">
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🛍️</div>
          <h3 className="fw-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Your cart is empty</h3>
          <p style={{ color: '#888', marginBottom: 28 }}>Looks like you haven't added any jewellery yet.</p>
          <Link to="/products" className="btn btn-gold px-5">Explore Collections</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* ── HEADER ────────────────────────────────── */}
      <div style={{ background: '#1C1C1E', padding: '60px 0 48px' }}>
        <div className="container">
          <span className="section-label">Review</span>
          <h1 className="display-5 fw-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your Cart <span style={{ color: '#C9A84C' }}>({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
          </h1>
        </div>
      </div>

      <section style={{ background: '#FAF7F2', padding: '48px 0 72px' }}>
        <div className="container">
          <div className="row g-4 align-items-start">
            {/* ── ITEMS ─────────────────────────────── */}
            <div className="col-lg-8">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0" style={{ fontFamily: 'Playfair Display, serif' }}>Order Items</h5>
                <button className="btn btn-sm btn-outline-danger" onClick={clearCart} style={{ fontSize: '0.82rem' }}>
                  Clear Cart
                </button>
              </div>

              {cartItems.map(item => (
                <div key={item.id} className="cart-item-row">
                  <div className="d-flex gap-3 align-items-center">
                    <img src={item.img} alt={item.name} className="cart-item-img" />
                    <div className="flex-grow-1">
                      <p style={{ fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#C9A84C', margin: '0 0 2px' }}>{item.category}</p>
                      <h6 className="fw-bold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{item.name}</h6>
                      <span className="product-price" style={{ fontSize: '1rem' }}>₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="d-flex flex-column align-items-end gap-2">
                      {/* Qty */}
                      <div className="d-flex align-items-center gap-2">
                        <button className="btn btn-sm btn-outline-secondary" style={{ width: 30, height: 30, padding: 0, lineHeight: 1 }} onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                        <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                        <button className="btn btn-sm btn-outline-secondary" style={{ width: 30, height: 30, padding: 0, lineHeight: 1 }} onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                      </div>
                      <span style={{ fontWeight: 700, color: '#1C1C1E' }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                      <button className="btn btn-sm" style={{ color: '#dc3545', fontSize: '0.8rem', padding: '2px 8px' }} onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon */}
              <div className="mt-4 p-4" style={{ background: '#fff', borderRadius: 4, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                <p className="fw-bold mb-2" style={{ fontSize: '0.9rem' }}>🏷️ Apply Coupon Code</p>
                <div className="d-flex gap-2">
                  <input
                    className="form-control"
                    placeholder="Enter code (try LUMIERE10)"
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    disabled={couponApplied}
                    style={{ maxWidth: 240 }}
                  />
                  <button
                    className="btn btn-outline-secondary"
                    onClick={handleCoupon}
                    disabled={couponApplied}
                    style={{ borderRadius: 2 }}
                  >
                    {couponApplied ? '✓ Applied' : 'Apply'}
                  </button>
                </div>
                {couponApplied && <p style={{ color: 'green', fontSize: '0.82rem', marginTop: 8 }}>✅ 10% discount applied!</p>}
              </div>
            </div>

            {/* ── SUMMARY ───────────────────────────── */}
            <div className="col-lg-4">
              <div className="cart-summary">
                <h5 className="fw-bold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C' }}>
                  Order Summary
                </h5>

                {[
                  { label: 'Subtotal', value: `₹${totalPrice.toLocaleString('en-IN')}` },
                  { label: 'Discount', value: couponApplied ? `−₹${discount.toLocaleString('en-IN')}` : '—', color: couponApplied ? '#6eda8a' : '#999' },
                  { label: 'Shipping', value: shipping === 0 ? 'Free 🎉' : `₹${shipping}`, color: shipping === 0 ? '#6eda8a' : '#ccc' },
                  { label: 'GST (3%)', value: `₹${gst.toLocaleString('en-IN')}` },
                ].map(r => (
                  <div key={r.label} className="d-flex justify-content-between mb-3" style={{ fontSize: '0.9rem' }}>
                    <span style={{ color: '#aaa' }}>{r.label}</span>
                    <span style={{ color: r.color || '#fff', fontWeight: 600 }}>{r.value}</span>
                  </div>
                ))}

                <hr style={{ borderColor: '#333', margin: '16px 0' }} />

                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold" style={{ fontSize: '1.1rem' }}>Grand Total</span>
                  <span className="fw-bold" style={{ color: '#C9A84C', fontSize: '1.2rem' }}>
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>

                <button className="btn btn-gold w-100 mb-3" style={{ padding: '14px', fontSize: '1rem' }} onClick={handleCheckout}>
                  Proceed to Checkout
                </button>

                <Link to="/products" className="btn btn-outline-gold w-100" style={{ padding: '12px' }}>
                  ← Continue Shopping
                </Link>

                <div className="mt-4 pt-3" style={{ borderTop: '1px solid #333', textAlign: 'center' }}>
                  <p style={{ color: '#666', fontSize: '0.78rem', margin: 0 }}>
                    🔒 Secure checkout · 30-day returns · BIS Certified jewellery
                  </p>
                </div>
              </div>

              {/* EMI info */}
              <div className="mt-3 p-3" style={{ background: '#fff', borderRadius: 4, borderLeft: '4px solid #C9A84C', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#555' }}>
                  💳 <strong>EMI Available</strong> — pay in 3, 6, or 12 months with zero-cost EMI on all major credit cards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
