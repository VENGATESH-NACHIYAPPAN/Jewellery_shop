import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <>
      <footer className="footer-main">
        <div className="container">
          <div className="row gy-5">
            {/* Brand */}
            <div className="col-lg-4">
              <div className="d-flex align-items-center mb-3">
                <div className="navbar-brand-logo me-2">💎</div>
                <span className="footer-logo-text">Lumière Jewels</span>
              </div>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: '#999' }}>
                Crafting timeless pieces since 1998. Every jewel we create carries the weight of a story — yours.
              </p>
              <div className="mt-4">
                {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                  <a key={i} href="#!" className="social-btn">{icon}</a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-6 col-lg-2">
              <p style={{ color: '#C9A84C', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 16 }}>Navigate</p>
              {[['/', 'Home'], ['/about', 'About'], ['/products', 'Collections'], ['/contact', 'Contact'], ['/cart', 'Cart']].map(([to, label]) => (
                <NavLink key={to} to={to} className="footer-link">{label}</NavLink>
              ))}
            </div>

            {/* Collections */}
            <div className="col-6 col-lg-3">
              <p style={{ color: '#C9A84C', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 16 }}>Collections</p>
              {['Diamond Rings', 'Gold Necklaces', 'Pearl Earrings', 'Bridal Sets', "Men's Chains", 'Bangles & Bracelets'].map(c => (
                <a key={c} href="#!" className="footer-link">{c}</a>
              ))}
            </div>

            {/* Contact */}
            <div className="col-lg-3">
              <p style={{ color: '#C9A84C', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 16 }}>Contact Us</p>
              <p className="footer-link">📍 42 Gold Tower, Chennai, Tamil Nadu 600001</p>
              <p className="footer-link">📞 +91 98765 43210</p>
              <p className="footer-link">✉️ hello@lumierejewels.in</p>
              <p className="footer-link">🕐 Mon–Sat: 10am – 8pm</p>
            </div>
          </div>

          <hr style={{ borderColor: '#222', marginTop: 48 }} />
          <div className="d-flex flex-wrap justify-content-between align-items-center" style={{ color: '#555', fontSize: '0.82rem', paddingTop: 12 }}>
            <span>© {new Date().getFullYear()} Lumière Jewels. All rights reserved.</span>
            <span>Designed with ✨ in Tamil Nadu</span>
          </div>
        </div>
      </footer>
    </>
  )
}
