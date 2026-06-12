import { useState } from 'react'
import { useCart } from '../context/CartContext'

const allProducts = [
  { id: 1, name: 'Solitaire Diamond Ring', category: 'Rings', price: 85000, oldPrice: 92000, img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', badge: 'Bestseller', rating: 5, reviews: 48 },
  { id: 2, name: '22K Gold Necklace Set', category: 'Necklaces', price: 124000, img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', badge: 'New', rating: 5, reviews: 22 },
  { id: 3, name: 'Pearl Drop Earrings', category: 'Earrings', price: 18500, img: 'https://media.istockphoto.com/id/2224442519/photo/golden-earrings-isolated.webp?a=1&b=1&s=612x612&w=0&k=20&c=t-htkSy_MhKU06Qs2ystl2lyeQoREy0sqjwbm8BTpqs=', badge: 'Limited', rating: 4, reviews: 35 },
  { id: 4, name: 'Diamond Pavé Bangle', category: 'Bangles', price: 55000, oldPrice: 62000, img: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80', badge: 'Sale', rating: 5, reviews: 17 },
  { id: 5, name: 'Kundan Bridal Set', category: 'Bridal', price: 210000, img: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80', badge: 'Premium', rating: 5, reviews: 9 },
  { id: 6, name: 'Men\'s Gold Chain 22K', category: 'Chains', price: 67000, img: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=80', badge: null, rating: 4, reviews: 31 },
  { id: 7, name: 'Ruby Halo Ring', category: 'Rings', price: 45000, img: 'https://images.unsplash.com/photo-1603561589171-f8f02d8d6a5a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJ1cHklMjBoYWxvJTIwcmluZ3xlbnwwfHwwfHx8MA%3D%3D', badge: 'New', rating: 4, reviews: 14 },
  { id: 8, name: 'Emerald Pendant Necklace', category: 'Necklaces', price: 39000, oldPrice: 44000, img: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80', badge: 'Sale', rating: 4, reviews: 20 },
  { id: 9, name: 'South Sea Pearl Strand', category: 'Necklaces', price: 95000, img: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80', badge: null, rating: 5, reviews: 7 },
]

const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bangles', 'Bridal', 'Chains']

export default function Products() {
  const { addToCart } = useCart()
  const [active, setActive] = useState('All')
  const [sort, setSort] = useState('default')
  const [added, setAdded] = useState({})

  const handleAdd = (p) => {
    addToCart(p)
    setAdded(prev => ({ ...prev, [p.id]: true }))
    setTimeout(() => setAdded(prev => ({ ...prev, [p.id]: false })), 1500)
  }

  let filtered = active === 'All' ? allProducts : allProducts.filter(p => p.category === active)
  if (sort === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price)

  return (
    <>
      {/* ── PAGE HEADER ───────────────────────────── */}
      <div style={{ background: 'linear-gradient(135deg, #1C1C1E, #2e2e30)', padding: '72px 0 52px' }}>
        <div className="container text-center text-white">
          <span className="section-label">Explore</span>
          <h1 className="display-5 fw-bold" style={{ fontFamily: 'Playfair Display, serif' }}>Our Collections</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12 }}>
            {allProducts.length} handcrafted pieces — from everyday elegance to statement bridal.
          </p>
        </div>
      </div>

      <section className="py-5" style={{ background: '#FAF7F2', minHeight: '60vh' }}>
        <div className="container">
          {/* ── FILTERS ─────────────────────────────── */}
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
            <div className="d-flex flex-wrap gap-2">
              {categories.map(c => (
                <button
                  key={c}
                  className={`btn btn-sm ${active === c ? 'btn-gold' : 'btn-outline-secondary'}`}
                  style={{ borderRadius: 2, fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.5px' }}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            
          </div>

          {/* ── PRODUCT GRID ────────────────────────── */}
          <div className="row g-4">
            {filtered.map(p => (
              <div key={p.id} className="col-sm-6 col-lg-4">
                <div className="product-card h-100">
                  <div className="position-relative">
                    <img src={p.img} alt={p.name} style={{ height: 230, objectFit: 'cover', width: '100%' }} />
                    {p.badge && <span className="product-badge">{p.badge}</span>}
                  </div>
                  <div className="p-4 d-flex flex-column" style={{ flexGrow: 1 }}>
                    <p style={{ fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#C9A84C', margin: '0 0 4px' }}>{p.category}</p>
                    <h6 className="fw-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{p.name}</h6>

                    {/* Stars */}
                    <div className="mb-2" style={{ color: '#C9A84C', fontSize: '0.82rem' }}>
                      {'★'.repeat(p.rating)}{'☆'.repeat(5 - p.rating)}
                      <span style={{ color: '#888', marginLeft: 6, fontSize: '0.75rem' }}>({p.reviews})</span>
                    </div>

                    <div className="d-flex align-items-baseline gap-2 mb-3">
                      <span className="product-price">₹{p.price.toLocaleString('en-IN')}</span>
                      {p.oldPrice && <span className="product-old-price">₹{p.oldPrice.toLocaleString('en-IN')}</span>}
                    </div>

                    <button
                      className={`btn mt-auto ${added[p.id] ? 'btn-success' : 'btn-gold'} w-100`}
                      onClick={() => handleAdd(p)}
                      style={{ borderRadius: 2, fontWeight: 700, letterSpacing: 0.5 }}
                    >
                      {added[p.id] ? '✓ Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-5">
              <p style={{ color: '#888', fontSize: '1.1rem' }}>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
