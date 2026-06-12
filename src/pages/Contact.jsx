import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <>
      {/* ── PAGE HEADER ─────────────────────────── */}
      <div className="contact-hero">
        <div className="container text-center">
          <span className="section-label">We'd Love to Hear From You</span>
          <h1 className="display-5 fw-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            Get in Touch
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12, maxWidth: 520, margin: '12px auto 0' }}>
            Whether you're looking for a bespoke commission, need jewellery advice, or simply want to visit — we're here for you.
          </p>
        </div>
      </div>

      {/* ── CONTACT INFO CARDS ───────────────────── */}
      <section style={{ background: '#FAF7F2', padding: '60px 0' }}>
        <div className="container">
          <div className="row g-4 mb-5">
            {[
              { icon: '📍', title: 'Visit Us', lines: ['42 Goldsmith Lane,', 'Anna Nagar, Chennai', 'Tamil Nadu 600040'] },
              { icon: '📞', title: 'Call Us', lines: ['+91 98765 43210', '+91 44 2345 6789', 'Mon–Sat, 10am – 8pm'] },
              { icon: '✉️', title: 'Email Us', lines: ['hello@lumierejewels.in', 'orders@lumierejewels.in', 'We reply within 24 hours'] },
              { icon: '🕐', title: 'Store Hours', lines: ['Mon–Fri: 10am – 8pm', 'Saturday: 10am – 9pm', 'Sunday: 11am – 6pm'] },
            ].map(c => (
              <div key={c.title} className="col-sm-6 col-lg-3">
                <div className="contact-info-card h-100">
                  <div className="contact-icon">{c.icon}</div>
                  <h6 className="fw-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{c.title}</h6>
                  {c.lines.map(l => <p key={l} style={{ color: '#666', fontSize: '0.9rem', margin: '0 0 4px' }}>{l}</p>)}
                </div>
              </div>
            ))}
          </div>

          {/* ── FORM + MAP ───────────────────────── */}
          <div className="row g-5 align-items-start">
            <div className="col-lg-7">
              <div style={{ background: '#fff', borderRadius: 4, padding: '40px', boxShadow: '0 2px 20px rgba(0,0,0,0.07)' }}>
                <span className="section-label" style={{ display: 'block', marginBottom: 4 }}>Send a Message</span>
                <h3 className="fw-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>We'll Get Back to You</h3>

                {sent && (
                  <div className="alert" style={{ background: '#f0fff4', borderLeft: '4px solid #C9A84C', borderRadius: 2, marginBottom: 24 }}>
                    ✅ <strong>Message received!</strong> We'll respond within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Full Name *</label>
                      <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Email *</label>
                      <input className="form-control" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Phone</label>
                      <input className="form-control" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Subject</label>
                      <select className="form-select" name="subject" value={form.subject} onChange={handleChange}>
                        <option value="">Select a topic</option>
                        <option>Product Enquiry</option>
                        <option>Custom Commission</option>
                        <option>Order Status</option>
                        <option>Bridal Consultation</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Message *</label>
                      <textarea className="form-control" rows="5" name="message" value={form.message} onChange={handleChange} placeholder="Tell us how we can help you..." required />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-gold px-5">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Store Details Side */}
            <div className="col-lg-5">
              <div style={{ background: '#1C1C1E', color: '#fff', borderRadius: 4, padding: '40px' }}>
                <span className="section-label">Our Flagship Store</span>
                <h4 className="fw-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#fff' }}>Chennai Showroom</h4>
                <p style={{ color: '#bbb', lineHeight: 1.8, marginBottom: 24 }}>
                  Our 5,000 sq.ft. flagship showroom in Anna Nagar houses over 2,000 designs across six collections. Walk in for a personal consultation — no appointment necessary, though booking one gets you our undivided attention.
                </p>
                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 4, padding: '20px 20px', borderLeft: '3px solid #C9A84C', marginBottom: 20 }}>
                  <p style={{ color: '#C9A84C', fontWeight: 700, margin: '0 0 8px', fontSize: '0.82rem', letterSpacing: 1 }}>GETTING HERE</p>
                  <p style={{ color: '#bbb', fontSize: '0.88rem', margin: 0 }}>2 min walk from Anna Nagar West Metro Station. Free parking available for customers.</p>
                </div>
                <p style={{ color: '#888', fontSize: '0.85rem' }}>Other locations: Madurai · Coimbatore · Bengaluru · Hyderabad</p>
                <div className="mt-4 pt-3" style={{ borderTop: '1px solid #333' }}>
                  <p style={{ color: '#C9A84C', fontWeight: 700, margin: '0 0 8px', fontSize: '0.82rem', letterSpacing: 1 }}>CONNECT</p>
                  {['📘 Facebook', '📸 Instagram', '▶️ YouTube'].map(s => (
                    <a key={s} href="#!" style={{ display: 'block', color: '#999', textDecoration: 'none', marginBottom: 6, fontSize: '0.88rem' }}
                      onMouseOver={e => e.target.style.color = '#C9A84C'}
                      onMouseOut={e => e.target.style.color = '#999'}>{s}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
