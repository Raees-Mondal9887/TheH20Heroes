'use client';

import { useState } from 'react';
import useScrollReveal from '@/hooks/useScrollReveal';
import Navbar from '@/components/Navbar';
import Ticker from '@/components/Ticker';
import Footer from '@/components/Footer';

export default function ContactPage() {
  useScrollReveal();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    issue: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setSuccess(true);
    setForm({ name: '', phone: '', email: '', address: '', issue: '', message: '' });
    setTimeout(() => setSuccess(false), 6000);
  };

  return (
    <>
      <Navbar />
      <Ticker />

      <main>
        {/* PAGE HERO */}
        <div className="contact-hero">
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              textAlign: 'center',
              padding: '40px 16px',
            }}
          >
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: '#fff',
                textShadow: '4px 4px 0 var(--blue), 8px 8px 0 #121212',
                animation: 'titleReveal 1s cubic-bezier(0.22,1,0.36,1) both',
                lineHeight: 1,
                margin: 0,
              }}
            >
              Free Water Test
            </h1>
            <p
              style={{
                color: '#dff',
                fontWeight: 700,
                fontSize: '1.1rem',
                marginTop: '12px',
                animation: 'fadeInUp 0.7s 0.4s ease both',
              }}
            >
              Book your complimentary in-home water test — zero cost, zero pressure.
            </p>
          </div>
        </div>

        {/* SUCCESS BANNER */}
        {success && (
          <div
            style={{
              background: 'var(--green)',
              border: '4px solid var(--ink)',
              boxShadow: '6px 6px 0 var(--ink)',
              padding: '16px 24px',
              fontWeight: 700,
              fontSize: '1.05rem',
              textAlign: 'center',
              margin: '0 0 0',
              animation: 'fadeInDown 0.4s ease both',
            }}
          >
            🎉 Your request has been sent! We&apos;ll contact you within 24 hours.
          </div>
        )}

        {/* CONTACT SECTION */}
        <section className="contact-section">
          <div className="container">
            <div className="contact-grid">
              {/* FORM */}
              <div className="panel contact-form-wrap reveal">
                <h2>Book Your Free Test</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="(813) 555-0100"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="address">Service Address *</label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      required
                      placeholder="123 Hero Lane, Wichita KS"
                      value={form.address}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="issue">Water Concern</label>
                    <select id="issue" name="issue" value={form.issue} onChange={handleChange}>
                      <option value="">— Select an issue —</option>
                      <option value="smell">Odor / Smell</option>
                      <option value="hardness">Hard Water / Scale</option>
                      <option value="taste">Taste Issues</option>
                      <option value="discoloration">Discoloration</option>
                      <option value="install">New System Install</option>
                      <option value="repair">Repair / Service</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="message">Additional Notes</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your water concerns…"
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-red form-submit"
                    disabled={submitting}
                  >
                    {submitting ? 'Sending…' : 'Book Free Water Test ⚡'}
                  </button>
                </form>
              </div>

              {/* INFO PANEL */}
              <div className="reveal" style={{ transitionDelay: '0.15s' }}>
                <div className="panel contact-info-wrap">
                  <h3>Get In Touch</h3>

                  {[
                    { icon: '📞', label: 'Phone', value: '(813) 555-H2O-HERO' },
                    { icon: '📧', label: 'Email', value: 'heroes@h2oheroes.com' },
                    { icon: '📍', label: 'Service Area', value: 'Wichita, KS & Surrounding Areas' },
                    { icon: '🕐', label: 'Hours', value: 'Mon–Sat 7am–7pm, Sun 9am–5pm' },
                  ].map(({ icon, label, value }) => (
                    <div className="info-item" key={label}>
                      <span className="info-icon">{icon}</span>
                      <div>
                        <strong style={{ display: 'block', textTransform: 'uppercase', fontSize: '0.9rem' }}>
                          {label}
                        </strong>
                        <span>{value}</span>
                      </div>
                    </div>
                  ))}

                  <div className="guarantee-box">
                    <h4>⚡ Our Promise</h4>
                    <p>
                      We&apos;ll arrive on time, test your water thoroughly, explain our findings
                      in plain English, and never pressure you into anything. That&apos;s the H2O
                      Heroes guarantee.
                    </p>
                  </div>
                </div>

                {/* Why section quick bullets */}
                <div className="panel reveal" style={{ marginTop: '20px', padding: '24px', transitionDelay: '0.3s' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.8rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      marginBottom: '16px',
                    }}
                  >
                    Why Book Today?
                  </h3>
                  {[
                    '✅ 100% Free — no credit card needed',
                    '✅ Same-day appointments available',
                    '✅ Certified specialists, not salespeople',
                    '✅ Best-price guarantee on any system',
                    '✅ Local, family-owned business',
                  ].map((item) => (
                    <p key={item} style={{ fontWeight: 700, marginBottom: '10px' }}>
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section style={{ padding: '0 0 50px' }}>
          <div className="container">
            <div
              className="panel reveal"
              style={{
                padding: '28px',
                background: 'linear-gradient(135deg,#ffef79,#ffd84d)',
                animation: 'ctaPop 3s ease-in-out infinite',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '18px', flexWrap: 'wrap' }}>
                <div>
                  <h2 className="section-title" style={{ marginBottom: '8px' }}>
                    Have Questions?
                  </h2>
                  <p style={{ fontSize: '1.1rem', fontWeight: 700, maxWidth: '55ch' }}>
                    Call us directly or fill the form above — we respond within hours, not days.
                  </p>
                </div>
                <a
                  href="tel:+18135550000"
                  className="btn btn-red"
                  style={{ fontSize: '1.1rem', padding: '16px 28px' }}
                >
                  📞 Call Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
