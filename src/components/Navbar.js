"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "Why Us" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Free Water Test", cta: true },
  ];

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        {/* <Link href="/" className="brand">
          <Image
            className="logo-burst"
            src="/images/h2o_heroes_logo.webp"
            alt="H2O Heroes"
            width={54}
            height={54}
            priority
          />
          <span>THE H2O HEROES</span>
        </Link> */}

        <Link href="/" className="brand">
          <div className="logo-wrapper">
            <Image
              className="logo-burst"
              src="/images/h2o_heroes_logo.webp"
              alt="H2O Heroes"
              width={100}
              height={100}
              priority
            />
          </div>
          <span>THE H2O HEROES</span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {links.map(({ href, label, cta }) => (
            <Link
              key={href}
              href={href}
              className={`nav-link${cta ? " nav-cta" : ""}${pathname === href ? " active" : ""}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <button
          className="hamburger"
          id="ham"
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          &#9776;
        </button>
      </div>

      <div className={`mobile-nav${menuOpen ? " open" : ""}`}>
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
      </div>
    </header>
  );
}
