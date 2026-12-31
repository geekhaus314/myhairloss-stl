import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import {
  NAV_LINKS,
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '../lib/site'

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const close = () => setMenuOpen(false)
    router.events.on('routeChangeComplete', close)
    return () => router.events.off('routeChangeComplete', close)
  }, [router.events])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="wrap site-header-inner">
          <Link href="/" className="brand">
            <span className="brand-kicker">Brian Ivie Hair &amp; Extensions</span>
            <span className="brand-name">Private hair restoration in St. Louis</span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={router.pathname === link.href || router.pathname.startsWith(`${link.href}/`) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/book" className="btn btn-primary">Book Session</Link>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.75" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.75" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="wrap mobile-nav" aria-label="Mobile">
            <Link href="/">Home</Link>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
            <Link href="/contact">Contact</Link>
            <Link href="/book" className="btn btn-primary">Book Session</Link>
          </nav>
        )}
      </header>

      <div id="main">{children}</div>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-brand">Brian Ivie Hair &amp; Extensions</p>
            <p className="footer-copy">
              Executive hair restoration and extension services in St. Louis. Providing custom solutions and clinical technology for professional results.
            </p>
            <div className="footer-links">
              <Link href="/book">Book Session</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/physicians">Physicians</Link>
            </div>
          </div>
          <div>
            <p className="footer-kicker">Private Studio</p>
            <p>
              {SITE_ADDRESS_LINE_1}<br />
              {SITE_ADDRESS_LINE_2}<br />
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a><br />
              <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
            </p>
          </div>
        </div>
        <div className="wrap footer-meta">
          <p>&copy; {new Date().getFullYear()} Personal Image Solution. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
