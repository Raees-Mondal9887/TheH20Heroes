'use client';

import useScrollReveal from '@/hooks/useScrollReveal';
import Navbar from '@/components/Navbar';
import Ticker from '@/components/Ticker';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

// export const metadata = undefined;

export default function AboutPage() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <Ticker />

      <main>
        {/* PAGE HERO */}
        <div
          className="page-hero"
          style={{ background: 'url(/images/why_choose_us.png) top/cover no-repeat' }}
        >
          <div className="page-hero-inner">
            <h1 style={{ textShadow: '4px 4px 0 var(--red), 8px 8px 0 #121212' }}>
              Why Choose Us?
            </h1>
            <p>Four heroes. One mission. Cleaner water for every home in Valrico.</p>
          </div>
        </div>

        {/* ABOUT SECTION */}
        <section className="about-section">
          <div className="container">
            <div className="about-grid">
              <div className="about-img-wrap reveal">
                <div className="stars-bg" />
                <Image
                  src="/images/heroes.png"
                  alt="The H2O Heroes team"
                  width={600}
                  height={600}
                  style={{ width: '100%', objectFit: 'contain' }}
                />
              </div>

              <div className="about-copy">
                <h2 className="section-title">Our Story</h2>
                <p>
                  The H2O Heroes were born from a simple frustration: families in Valrico deserved
                  clean, safe water — but most companies made it complicated and expensive.
                </p>
                <p>
                  We built a team of certified water specialists who show up fast, speak plainly,
                  and treat every home like it&apos;s their own. No jargon. No upsells you
                  don&apos;t need. Just results.
                </p>
                <ul className="value-list">
                  {[
                    { icon: '⚡', text: 'Same-day and next-day appointments available across Valrico', delay: '0.05s' },
                    { icon: '🔬', text: 'Certified water quality specialists with years of hands-on experience', delay: '0.15s' },
                    { icon: '💰', text: 'Transparent pricing — we beat any written competitor quote', delay: '0.25s' },
                    { icon: '🏠', text: 'Locally owned and operated — your neighbors, not a franchise', delay: '0.35s' },
                  ].map(({ icon, text, delay }) => (
                    <li className="reveal" key={text} style={{ transitionDelay: delay }}>
                      <span className="icon">{icon}</span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* TEAM SECTION */}
        <section className="team-section">
          <div className="container">
            <h2 className="section-title">Meet the Squad</h2>
            <div className="team-grid">
              {[
                {
                  initials: 'JB',
                  bg: 'var(--blue)',
                  name: 'JB — The Analyst',
                  desc: 'Water quality expert. First to test, first to find the problem, first to fix it right.',
                  delay: '0.05s',
                },
                {
                  initials: 'KB',
                  bg: 'var(--red)',
                  name: 'KB — The Strategist',
                  desc: "Systems specialist. Maps out the perfect solution for your home's unique water needs.",
                  delay: '0.15s',
                },
                {
                  initials: 'MB',
                  bg: 'var(--yellow)',
                  color: 'var(--ink)',
                  name: 'MB — The Engineer',
                  desc: 'Lead installer. Every system goes in correctly the first time — guaranteed.',
                  delay: '0.25s',
                },
                {
                  initials: 'KB',
                  bg: '#222',
                  name: 'KB — The Guardian',
                  desc: 'Customer champion. Follows up to make sure your system keeps performing perfectly.',
                  delay: '0.35s',
                },
              ].map(({ initials, bg, color, name, desc, delay }) => (
                <article
                  key={name}
                  className="panel team-card reveal"
                  style={{ transitionDelay: delay }}
                >
                  <div
                    className="team-avatar"
                    style={{ background: bg, color: color || '#fff' }}
                  >
                    {initials}
                  </div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
