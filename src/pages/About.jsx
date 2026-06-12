import { Link } from 'react-router-dom'

const stats = [
  { number: '1998', label: 'Founded' },
  { number: '25K+', label: 'Happy Customers' },
  { number: '5000+', label: 'Jewellery Designs' },
  { number: '12', label: 'Store Locations' },
]

const values = [
  { icon: '⚒️', title: 'Master Craftsmanship', desc: 'Every piece is handcrafted by artisans who have honed their skills across generations, blending traditional South Indian goldsmithing with contemporary design.' },
  { icon: '🔬', title: 'Certified Quality', desc: 'All our gold and diamond jewellery is BIS hallmarked and GIA certified. We source ethically and transparently — no exceptions.' },
  { icon: '💚', title: 'Ethical Sourcing', desc: 'We partner only with conflict-free diamond suppliers and responsible gold refineries, so your jewellery carries a clean conscience.' },
  { icon: '🤝', title: 'Customer First', desc: 'From complimentary lifetime cleaning to a 30-day return policy, every service policy is designed with the customer at the centre.' },
]

const team = [
  { name: 'Rajesh Venkataraman', role: 'Founder & Master Jeweller', years: '25 yrs experience' },
  { name: 'Lakshmi Krishnan', role: 'Head of Design', years: 'NIFT Graduate, 18 yrs' },
  { name: 'Arjun Balaji', role: 'Gemologist & Buyer', years: 'GIA Certified, 12 yrs' },
]

export default function About() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────── */}
      <div className="about-hero">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <span className="section-label">Our Story</span>
              <h1 className="display-4 fw-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Crafting Gold<br />Since 1998
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: 28 }}>
                Lumière Jewels began as a single workshop in Madurai, Tamil Nadu, with one goldsmith, one furnace, and an unshakeable belief: that fine jewellery should be accessible without ever being ordinary.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8 }}>
                Twenty-five years later, we operate twelve stores across South India, serve customers across the globe through our online boutique, and still hand-finish every piece the way Rajesh Venkataraman did in that first workshop — with patience, precision, and pride.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="row g-4">
                {stats.map(s => (
                  <div key={s.label} className="col-6">
                    <div className="about-stat">
                      <div className="number">{s.number}</div>
                      <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem', marginTop: 4 }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── JOURNEY ───────────────────────────────── */}
      <section className="py-5" style={{ background: '#FAF7F2' }}>
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5">
              <img
                src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80"
                alt="Jewellery workshop"
                className="img-fluid rounded"
                style={{ boxShadow: '0 12px 48px rgba(0,0,0,0.15)' }}
              />
            </div>
            <div className="col-lg-6 offset-lg-1">
              <span className="section-label">Heritage</span>
              <h2 className="display-6 fw-bold mb-4">The Lumière Journey</h2>
              <div className="section-divider section-divider-left mb-4" />
              <p style={{ lineHeight: 1.85, color: '#4a4a4a', marginBottom: 16 }}>
                Our founder Rajesh Venkataraman learned the art of jewellery-making from his grandfather in the narrow lanes of Madurai's jewellers' quarter. The techniques he absorbed — lost-wax casting, stone-setting by touch, hand-engraving — are still practised in our workshops today.
              </p>
              <p style={{ lineHeight: 1.85, color: '#4a4a4a', marginBottom: 16 }}>
                In 2005 we opened our first retail boutique. By 2012 we had introduced a bridal customisation studio that now handles over 300 bespoke commissions each year. In 2019 we launched our online store, bringing South India's finest gold work to customers in Chennai, Bangalore, Dubai, Singapore, and beyond.
              </p>
              <p style={{ lineHeight: 1.85, color: '#4a4a4a' }}>
                Through every expansion, one thing has stayed constant: the belief that great jewellery is a conversation between maker and wearer — a story told in gold and light.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────── */}
      <section className="py-5" style={{ background: '#fff' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">What We Stand For</span>
            <h2 className="display-6 fw-bold">Our Values</h2>
            <div className="section-divider mx-auto mt-3" />
          </div>
          <div className="row g-4">
            {values.map(v => (
              <div key={v.title} className="col-md-6">
                <div className="value-card h-100">
                  <div style={{ fontSize: '2rem', marginBottom: 12 }}>{v.icon}</div>
                  <h5 className="fw-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{v.title}</h5>
                  <p style={{ color: '#5a5a5a', lineHeight: 1.75, margin: 0 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────── */}
      <section className="py-5" style={{ background: '#FAF7F2' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">The People</span>
            <h2 className="display-6 fw-bold">Meet Our Experts</h2>
            <div className="section-divider mx-auto mt-3" />
          </div>
          <div className="row g-4 justify-content-center">
            {team.map(m => (
              <div key={m.name} className="col-md-4">
                <div className="text-center p-4" style={{ background: '#fff', borderRadius: 4, boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #C9A84C, #8B6914)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 28, margin: '0 auto 16px',
                  }}>👤</div>
                  <h6 className="fw-bold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{m.name}</h6>
                  <p style={{ color: '#C9A84C', fontSize: '0.82rem', margin: '0 0 4px' }}>{m.role}</p>
                  <p style={{ color: '#888', fontSize: '0.78rem' }}>{m.years}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, #1C1C1E, #C9A84C)', padding: '72px 0' }}>
        <div className="container text-center text-white">
          <h3 className="display-6 fw-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Find Your Perfect Piece?
          </h3>
          <p style={{ opacity: 0.82, marginBottom: 28 }}>
            Browse our curated collections or book a private consultation with one of our jewellery experts.
          </p>
          <Link to="/products" className="btn btn-gold me-3 px-5">Shop Now</Link>
          <Link to="/contact" className="btn btn-outline-gold px-5">Book Consultation</Link>
        </div>
      </section>
    </>
  )
}
