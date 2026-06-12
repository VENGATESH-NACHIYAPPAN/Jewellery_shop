import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const slides = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&q=80',
    eyebrow: 'New Arrival 2025',
    title: 'Where Every Diamond Tells Your Story',
    sub: 'Explore our handcrafted bridal collections — forged from the finest metals and stones.',
    cta: 'Shop Bridal',
    link: '/products',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1400&q=80',
    eyebrow: 'Gold Collection',
    title: 'Timeless Gold. Modern Elegance.',
    sub: '22K and 18K gold jewellery crafted by master artisans with decades of expertise.',
    cta: 'Explore Gold',
    link: '/products',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1400&q=80',
    eyebrow: 'Pearl Series',
    title: 'The Quiet Luxury of Pearls',
    sub: 'Natural and cultured pearl jewellery — understated, classic, unforgettable.',
    cta: 'View Pearls',
    link: '/products',
  },
]

const categories = [
  { icon: '💍', label: 'Rings' },
  { icon: '📿', label: 'Necklaces' },
  { icon: '✨', label: 'Earrings' },
  { icon: '💎', label: 'Bridal Sets' },
  { icon: '⌚', label: 'Bracelets' },
  { icon: '👑', label: 'Bangles' },
]

const featured = [
  {
    id: 1,
    name: 'Solitaire Diamond Ring',
    category: 'Rings',
    price: 85000,
    img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: '22K Gold Necklace Set',
    category: 'Necklaces',
    price: 124000,
    img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Pearl Drop Earrings',
    category: 'Earrings',
    price: 18500,
    img: 'https://images.unsplash.com/photo-1635767798638-3665a0a107fc?w=600&q=80',
    badge: 'Limited',
  },
]

const testimonials = [
  {
    name: 'Priya Rajan',
    role: 'Bride, Chennai',
    stars: 5,
    quote: 'The bridal set from Lumière made my wedding day even more magical. Every detail was perfect.',
  },
  {
    name: 'Ananya Krishnan',
    role: 'Regular Customer',
    stars: 5,
    quote: "I've bought four pieces from them over two years. Quality never disappoints, and the service is exceptional.",
  },
  {
    name: 'Meena Sundaram',
    role: 'Gift Buyer',
    stars: 4,
    quote: 'Gifted my mother a gold bangle set on her birthday. She was moved to tears. Thank you Lumière!',
  },
]

export default function Home() {
  const { addToCart } = useCart()

  return (
    <>
      {/* ── CAROUSEL ──────────────────────────────── */}
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={i}
              className={i === 0 ? 'active' : ''}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {slides.map((s, i) => (
            <div key={s.id} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
              <div className="hero-slide">
                <img src={s.img} alt={s.title} />
                <div className="hero-overlay" />
                <div className="container">
                  <div className="hero-text">
                    <span className="hero-eyebrow">{s.eyebrow}</span>
                    <h1 className="hero-title">{s.title}</h1>
                    <p className="hero-subtitle">{s.sub}</p>
                    <Link to={s.link} className="btn btn-gold me-3">{s.cta}</Link>
                    <Link to="/about" className="btn btn-outline-gold">Our Story</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" />
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" />
        </button>
      </div>

      {/* ── TRUST STRIP ───────────────────────────── */}
      <div className="trust-strip">
        <div className="container">
          <div className="row g-3 text-center">
            {[
              { icon: '🔒', label: 'BIS Hallmarked' },
              { icon: '🚚', label: 'Free Insured Shipping' },
              { icon: '↩️', label: '30-Day Easy Returns' },
              { icon: '💳', label: 'EMI Available' },
            ].map(({ icon, label }) => (
              <div key={label} className="col-6 col-md-3 trust-item">
                <span className="icon">{icon}</span>
                <span className="label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CATEGORIES ────────────────────────────── */}
      <section className="py-5" style={{ background: '#FAF7F2' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">Browse</span>
            <h2 className="display-6 fw-bold">Shop by Category</h2>
            <div className="section-divider mx-auto mt-3" />
          </div>
          <div className="row g-3 justify-content-center">
            {categories.map(c => (
              <div key={c.label} className="col-6 col-md-4 col-lg-2">
                <Link to="/products" className="text-decoration-none">
                  <div className="category-card">
                    <div className="category-icon">{c.icon}</div>
                    <div className="category-label">{c.label}</div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ─────────────────────── */}
      <section className="py-5" style={{ background: '#fff' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">Handpicked</span>
            <h2 className="display-6 fw-bold">Featured Collections</h2>
            <div className="section-divider mx-auto mt-3" />
          </div>
          <div className="row g-4">
            {featured.map(p => (
              <div key={p.id} className="col-md-4">
                <div className="product-card h-100">
                  <div className="position-relative">
                    <img src={p.img} alt={p.name} className="w-100" style={{ height: 240, objectFit: 'cover' }} />
                    {p.badge && <span className="product-badge">{p.badge}</span>}
                  </div>
                  <div className="p-4">
                    <p style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 4 }}>{p.category}</p>
                    <h5 className="fw-bold mb-2">{p.name}</h5>
                    <p className="product-price mb-3">₹{p.price.toLocaleString('en-IN')}</p>
                    <button className="btn btn-gold w-100" onClick={() => addToCart(p)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/products" className="btn btn-outline-gold px-5">View All Collections</Link>
          </div>
        </div>
      </section>

      {/* ── BANNER ────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, #1C1C1E 0%, #8B6914 100%)',
        padding: '80px 0',
      }}>
        <div className="container text-center text-white">
          <span className="section-label" style={{ color: '#E8C97A' }}>Our Promise</span>
          <h2 className="display-5 fw-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            25+ Years of Crafting <br />Pure Gold Memories
          </h2>
          <p className="mb-4" style={{ maxWidth: 560, margin: '0 auto 28px', color: 'rgba(255,255,255,0.75)' }}>
            From a small workshop in Madurai to a beloved jewellery destination — our story is built on trust, craftsmanship, and your milestones.
          </p>
          <Link to="/about" className="btn btn-gold px-5">Read Our Story</Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────── */}
      <section className="py-5" style={{ background: '#FAF7F2' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">Customers</span>
            <h2 className="display-6 fw-bold">What Our Customers Say</h2>
            <div className="section-divider mx-auto mt-3" />
          </div>
          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div key={i} className="col-md-4">
                <div className="testimonial-card h-100">
                  <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                  <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: 20 }}>
                    "{t.quote}"
                  </p>
                  <div>
                    <strong style={{ color: '#C9A84C' }}>{t.name}</strong>
                    <small style={{ color: '#888', display: 'block' }}>{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ────────────────────────────── */}
      <section className="newsletter-section">
        <div className="container text-center text-white">
          <span style={{ fontSize: '0.75rem', letterSpacing: '4px', textTransform: 'uppercase', display: 'block', marginBottom: 8, opacity: 0.9 }}>Stay Informed</span>
          <h3 className="display-6 fw-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Get Exclusive Offers</h3>
          <p style={{ opacity: 0.88, marginBottom: 28 }}>Subscribe and receive 10% off your first purchase.</p>
          <div className="d-flex justify-content-center">
            <input className="newsletter-input" style={{ width: 280 }} type="email" placeholder="your@email.com" />
            <button className="newsletter-btn">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  )
}
