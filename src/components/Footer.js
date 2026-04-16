import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© 2025 The H2O Heroes — Valrico, Florida</div>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">Why Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Free Water Test</Link>
        </div>
      </div>
    </footer>
  );
}
