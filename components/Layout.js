import { useEffect, useRef, useState } from 'react'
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

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()
  const toggleRef = useRef(null)
  const drawerRef = useRef(null)

  useEffect(() => {
    const close = () => setMenuOpen(false)
    router.events.on('routeChangeComplete', close)
    return () => router.events.off('routeChangeComplete', close)
  }, [router.events])

  useEffect(() => {
    if (!menuOpen) return undefined

    const drawer = drawerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusables = () => Array.from(drawer?.querySelectorAll(FOCUSABLE) || [])
    const first = focusables()[0]
    first?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const nodes = focusables()
      if (nodes.length === 0) return
      const firstNode = nodes[0]
      const lastNode = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === firstNode) {
        event.preventDefault()
        lastNode.focus()
      } else if (!event.shiftKey && document.activeElement === lastNode) {
        event.preventDefault()
        firstNode.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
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
            ref={toggleRef}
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
      </header>

      {menuOpen && (
        <div className="drawer-root">
          <button
            type="button"
            className="drawer-backdrop"
            aria-label="Close menu"
            onClick={() => {
              setMenuOpen(false)
              toggleRef.current?.focus()
            }}
          />
          <nav
            ref={drawerRef}
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile"
          >
            <p className="drawer-kicker data">Studio menu</p>
            <Link href="/">Home</Link>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
            <Link href="/contact">Contact</Link>
            <Link href="/physicians">Physicians</Link>
            <Link href="/book" className="btn btn-primary">Book Session</Link>
            <p className="drawer-meta data">
              <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
            </p>
          </nav>
        </div>
      )}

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
            <p className="data footer-data">
              {SITE_ADDRESS_LINE_1}<br />
              {SITE_ADDRESS_LINE_2}<br />
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a><br />
              <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
            </p>
          </div>
        </div>
        <div className="wrap footer-meta">
          <p className="data">&copy; {new Date().getFullYear()} Personal Image Solution. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
