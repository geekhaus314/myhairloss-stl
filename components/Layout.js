import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import {
  BRAND_NAME,
  LEGAL_NAME,
  NAV_LINKS,
  SERVICE_LANDING_PAGES,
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
    focusables()[0]?.focus()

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
            <span className="brand-name">{BRAND_NAME}</span>
            <span className="brand-place">Private suite, Saint Louis Galleria</span>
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
            <a href={`tel:${SITE_PHONE_TEL}`} className="nav-call">{SITE_PHONE_DISPLAY}</a>
            <Link href="/book" className="btn btn-primary">Book a private consultation</Link>
          </nav>

          <div className="header-mobile-actions">
            <a href={`tel:${SITE_PHONE_TEL}`} className="nav-call">{SITE_PHONE_DISPLAY}</a>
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
          <nav ref={drawerRef} id="mobile-nav" className="mobile-nav" aria-label="Mobile">
            <Link href="/">Home</Link>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
            <Link href="/contact">Contact</Link>
            <Link href="/physicians">Physicians</Link>
            <Link href="/book" className="btn btn-primary">Book a private consultation</Link>
            <a href={`tel:${SITE_PHONE_TEL}`}>Call {SITE_PHONE_DISPLAY}</a>
          </nav>
        </div>
      )}

      <div id="main">{children}</div>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-brand">{BRAND_NAME}</p>
            <p>Hair systems, extensions, and laser therapy in a private suite at the Saint Louis Galleria.</p>
            <div className="footer-links">
              <Link href="/book">Book a private consultation</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
              {SERVICE_LANDING_PAGES.map((page) => (
                <Link key={page.href} href={page.href}>{page.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="footer-label">Studio</p>
            <p>
              {SITE_ADDRESS_LINE_1}<br />
              {SITE_ADDRESS_LINE_2}<br />
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a><br />
              <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
            </p>
          </div>
        </div>
        <div className="wrap footer-meta">
          <p>{LEGAL_NAME} doing business as myhairloss.com. {new Date().getFullYear()}.</p>
        </div>
      </footer>
    </>
  )
}
