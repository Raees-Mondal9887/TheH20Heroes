'use client';

import useScrollReveal from '@/hooks/useScrollReveal';
import TwinkleStars from '@/components/TwinkleStars';
import Navbar from '@/components/Navbar';
import Ticker from '@/components/Ticker';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <Ticker />

      <main>
        {/* ══ HERO ══ */}
        <section className="hero">
          <div className="hero-bg">
            <div className="hero-bg-img" aria-hidden="true" />
            <TwinkleStars />

            <div style={{ position: 'relative', zIndex: 2, display: 'contents' }}>
              <div
                className="hero-copy"
                style={{
                  paddingLeft: 'max(16px, calc((100vw - 1180px) / 2 + 16px))',
                }}
              >
                <span className="eyebrow">Wichita, KS WATER DEFENSE TEAM!</span>
                <h1 className="hero-h1">
                  Zap Bad Water.
                  <br />
                  Save Every Drop.
                </h1>
                <p className="lead">
                  Your home's water supply has a new team of defenders — and they never clock out.
                </p>
                <div className="speech">
                  Your home should not battle mystery smells, hard water buildup, or hidden
                  contaminants alone. The H2O Heroes step in with filtration systems, installs,
                  repairs, and free in-home water testing.
                </div>
                <div className="hero-actions">
                  <Link className="btn btn-primary" href="/contact">
                    Schedule Free Water Test
                  </Link>
                  <Link className="btn btn-secondary" href="/services">
                    See Hero Services
                  </Link>
                </div>
                <div className="halftone" aria-hidden="true" />
              </div>

              {/* heroes image */}
              <div className="hero-img-col">
                <svg className="corner-star" viewBox="0 0 60 60" aria-hidden="true">
                  <polygon
                    points="30,2 36,20 55,20 40,32 46,50 30,38 14,50 20,32 5,20 24,20"
                    fill="#ffe55c"
                    stroke="#121212"
                    strokeWidth="3"
                  />
                </svg>
                <Image
                  src="/images/heroes.png"
                  alt="The H2O Heroes superhero team"
                  width={600}
                  height={700}
                  style={{ maxHeight: '75vh', width: 'auto', objectFit: 'contain' }}
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* ══ STATS ══ */}
        <div className="stats-strip reveal">
          <div className="container stats-flex">
            {[
              { num: '500+', label: 'Homes Protected' },
              { num: '15+', label: 'Years Experience' },
              { num: '100%', label: 'Free Water Tests' },
              { num: '★4.9', label: 'Customer Rating' },
            ].map(({ num, label }) => (
              <div className="stat" key={label}>
                <div className="stat-num">{num}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ══ WHY US ══ */}
        <section className="why-section">
          <div className="container">
            <h2 className="section-title">Why Choose H2O Heroes?</h2>
            <div className="why-grid">
              {[
                {
                  icon: '⚡',
                  title: 'Same-Day Service',
                  body: "Call us and we're there. No waiting weeks for clean water when your family needs it now.",
                  delay: '0.05s',
                },
                {
                  icon: '🔬',
                  title: 'Lab-Grade Testing',
                  body: "Our in-home water test reveals exactly what's lurking — contaminants, hardness, pH, and more.",
                  delay: '0.15s',
                },
                {
                  icon: '🏆',
                  title: 'Best Price Guarantee',
                  body: 'We beat competitor quotes. Premium filtration tech at a fair, transparent price — always.',
                  delay: '0.25s',
                },
              ].map(({ icon, title, body, delay }) => (
                <article
                  key={title}
                  className="panel why-card reveal"
                  style={{ transitionDelay: delay }}
                >
                  <div className="why-icon">{icon}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══ CTA ══ */}
        <section style={{ padding: '0 0 50px' }}>
          <div className="container">
            <div
              className="panel reveal"
              style={{
                padding: '28px',
                background: 'linear-gradient(135deg, #ffef79, #ffd84d)',
                animation: 'ctaPop 3s ease-in-out infinite',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '18px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <h2 className="section-title" style={{ marginBottom: '8px' }}>
                    Your Water Needs a Hero.
                  </h2>
                  <p style={{ fontSize: '1.1rem', fontWeight: 700, maxWidth: '55ch' }}>
                    Book your free in-home water test today — our superhero team takes it from there.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="btn btn-red"
                  style={{ fontSize: '1.1rem', padding: '16px 28px' }}
                >
                  Book Free Test ⚡
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
