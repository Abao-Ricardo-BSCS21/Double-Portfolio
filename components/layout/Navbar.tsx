"use client";

import { getPersonHref, personNavItems, type PersonSlug } from "@/lib/portfolio";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavbarProps = {
  person?: PersonSlug;
};

export default function Navbar({ person }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const personLabel = person === "ricardo" ? "Ricardo" : person === "joshua" ? "Joshua" : null;

  const isActive = (href: string) => pathname === href;

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="nav-container">
        <Link href="/" className="logo" onClick={closeMenu}>
          <span className="logo-text">DP</span>
        </Link>
        <ul className={`nav-menu${menuOpen ? " active" : ""}`}>
          <li>
            <Link
              href="/"
              className={`nav-link${isActive("/") ? " active" : ""}`}
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          {person ? (
            personNavItems.map((item) => {
              const href = getPersonHref(person, item.segment);
              return (
                <li key={item.label}>
                  <Link
                    href={href}
                    className={`nav-link${isActive(href) ? " active" : ""}`}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })
          ) : (
            <>
              <li>
                <Link
                  href="/ricardo"
                  className={`nav-link${pathname.startsWith("/ricardo") ? " active" : ""}`}
                  onClick={closeMenu}
                >
                  Ricardo
                </Link>
              </li>
              <li>
                <Link
                  href="/joshua"
                  className={`nav-link${pathname.startsWith("/joshua") ? " active" : ""}`}
                  onClick={closeMenu}
                >
                  Joshua
                </Link>
              </li>
            </>
          )}
        </ul>
        <div className={`nav-actions${menuOpen ? " active" : ""}`}>
          {person ? (
            <Link href="/" className="button-gfc" onClick={closeMenu}>
              Main Home
            </Link>
          ) : (
            <>
              <Link href="/ricardo" className="button-gfc" onClick={closeMenu}>
                View Ricardo
              </Link>
              <Link href="/joshua" className="button-lrn" onClick={closeMenu}>
                View Joshua
              </Link>
            </>
          )}
        </div>
        <button
          type="button"
          className={`hamburger${menuOpen ? " active" : ""}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {person && personLabel ? (
        <div className="person-nav-banner">
          <div className="container">
            <span>{personLabel}&apos;s Portfolio</span>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
