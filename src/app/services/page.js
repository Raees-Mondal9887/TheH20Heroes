'use client';

import useScrollReveal from '@/hooks/useScrollReveal';
import Navbar from '@/components/Navbar';
import Ticker from '@/components/Ticker';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function ServicesPage() {
  useScrollReveal('.section-title,.reveal', 0.15);

  const services = [
    {
      id: 'install',
      chapter: 'Chapter 01',
      gif: '/gifs/mechanic.gif',
      cardClass: 'card-blue',
      icon: '🔧',
      title: 'System Install',
      desc: 'Our team helps choose the right treatment setup and installs it correctly so it runs efficiently from day one.',
      features: [
        'Whole-home filtration systems',
        'Under-sink reverse osmosis',
        'Softener + conditioner combos',
        'UV purification systems',
      ],
      delay: '0.05s',
    },
    {
      id: 'repair',
      chapter: 'Chapter 02',
      gif: '/gifs/process.gif',
      cardClass: 'card-red',
      icon: '⚡',
      title: 'Fast Repair',
      desc: 'When a treatment unit fails, we diagnose and fix it before it turns into a bigger water headache.',
      features: [
        'Same-day emergency repair',
        'All major brand servicing',
        'Membrane & filter replacement',
        'Valve & head rebuilds',
      ],
      delay: '0.15s',
    },
    {
      id: 'testing',
      chapter: 'Chapter 03',
      gif: '/gifs/microscope.gif',
      cardClass: 'card-green',
      icon: '🔬',
      title: 'Free Water Test',
      desc: "In-home testing reveals what's hiding in the water you drink, cook with, and bathe in — at zero cost.",
      features: [
        'Hardness & mineral analysis',
        'pH & chlorine levels',
        'Contaminant screening',
        'Full written report included',
      ],
      delay: '0.25s',
    },
    {
      id: 'sales',
      chapter: 'Chapter 04',
      gif: '/gifs/sales-enablement.gif',
      cardClass: 'card-yellow',
      icon: '🛒',
      title: 'Custom Sales',
      desc: "No one-size-fits-all pitch. Systems are matched to your home, water goals, and long-term needs.",
      features: [
        'Brand-agnostic recommendations',
        'Budget-matched options',
        'Financing available',
        'Best-price guarantee',
      ],
      delay: '0.35s',
    },
  ];

  return (
    <>
      <Navbar />
      <Ticker />

      <main>
        {/* PAGE HERO */}
        <div
          className="page-hero"
          style={{ background: 'url(/images/services.png) top center/cover no-repeat' }}
        >
          <div className="page-hero-inner">
            <h1 style={{ textShadow: '4px 4px 0 var(--blue), 8px 8px 0 #121212' }}>
              Our Services
            </h1>
            <p style={{ color: '#dff' }}>
              From testing to install to repair — we cover every drop of your water journey.
            </p>
          </div>
        </div>

        {/* SERVICE CARDS */}
        <section className="services-section">
          <div className="container">
            <h2 className="section-title">The Full Hero Toolkit</h2>
            <div className="strip-grid">
              {services.map(({ id, chapter, gif, cardClass, icon, title, desc, features, delay }) => (
                <article
                  key={id}
                  className={`panel service-card ${cardClass} reveal`}
                  style={{ transitionDelay: delay }}
                >
                  <div className="svc-banner">
                    <img
                      className="svc-gif-bg"
                      src={gif}
                      alt=""
                      aria-hidden="true"
                    />
                    <div className="svc-overlay" />
                    <div className="svc-shimmer" />
                    <span className="svc-chapter">{chapter}</span>
                  </div>
                  <div className="svc-title-bar">
                    <span className="svc-title-icon">{icon}</span>
                    <h3>{title}</h3>
                  </div>
                  <div className="svc-body">
                    <p>{desc}</p>
                    <ul className="svc-features">
                      {features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-wrap">
          <div className="container">
            <div className="panel cta-panel reveal">
              <div className="cta-flex">
                <div>
                  <h2 className="section-title" style={{ marginBottom: '8px' }}>
                    Not sure what you need?
                  </h2>
                  <p>
                    Start with a free water test — we&apos;ll tell you exactly what&apos;s going on
                    and what (if anything) to do about it.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="btn btn-red"
                  style={{ fontSize: '1.1rem', padding: '16px 26px' }}
                >
                  Get Free Test ⚡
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
