import { useEffect, useMemo, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { SITE_URL, generateShopSchema } from '../lib/seo'
import { products, shopServices, stockHairSystems, womenWigs } from '../lib/shop-catalog'
import Layout from '../components/Layout'
import Honeypot from '../components/Honeypot'
import ScrollSpy from '../components/ScrollSpy'
import { isBlank, isEmail, isHoneypotFilled } from '../lib/validate'

const SHOP_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'services', label: 'Professional Services' },
  { id: 'systems', label: 'Premade Hair Systems' },
  { id: 'wigs', label: "Women's Premium Wigs" },
  { id: 'products', label: 'Hair Care Products' },
]

const SHOP_SECTIONS = [
  { id: 'services', label: 'Services' },
  { id: 'systems', label: 'Systems' },
  { id: 'wigs', label: 'Wigs' },
  { id: 'products', label: 'Products' },
]

function ProductCard({ item, actionLabel, onAction, loading }) {
  return (
    <article className="product">
      {item.image && (
        <img src={item.image} alt={item.name} width={800} height={800} loading="lazy" />
      )}
      <h3>{item.name}</h3>
      {item.subtitle && <p style={{ margin: 0, color: 'var(--color-muted)' }}>{item.subtitle}</p>}
      {(item.brand || item.sku) && (
        <p className="data" style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-muted)' }}>
          {[item.brand, item.sku].filter(Boolean).join(' · ')}
        </p>
      )}
      <p style={{ margin: 0, color: 'var(--color-ink-soft)' }}>{item.description}</p>
      <p className="price">
        ${item.price}
        {item.originalPrice && (
          <span style={{ marginLeft: '0.5rem', color: 'var(--color-muted)', textDecoration: 'line-through', fontSize: '1rem' }}>
            ${item.originalPrice}
          </span>
        )}
      </p>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => onAction(item)}
        disabled={loading === item.id}
      >
        {loading === item.id ? 'Loading...' : actionLabel}
      </button>
    </article>
  )
}

export default function Shop() {
  const router = useRouter()
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(null)
  const [inquiryProduct, setInquiryProduct] = useState(null)
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', phone: '', message: '', company_website: '' })
  const [inquiryError, setInquiryError] = useState('')
  /** @type {[Record<string, string>, Function]} */
  const [inquiryFields, setInquiryFields] = useState(/** @type {Record<string, string>} */ ({}))

  const querySection = typeof router.query.section === 'string' ? router.query.section : 'all'
  const selectedSection = SHOP_FILTERS.some((filter) => filter.id === querySection) ? querySection : 'all'

  const visibleSections = useMemo(() => {
    if (selectedSection === 'all') return SHOP_SECTIONS
    return SHOP_SECTIONS.filter((section) => section.id === selectedSection)
  }, [selectedSection])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!inquiryProduct) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setInquiryProduct(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [inquiryProduct])

  const showToast = (message, type = 'info') => {
    setToast({ message, type })
  }

  const chooseSection = (section) => {
    const nextQuery = section === 'all' ? {} : { section }
    router.replace({ pathname: '/shop', query: nextQuery }, undefined, { shallow: true })
  }

  const handleCheckout = async (product) => {
    setLoading(product.id)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          productName: product.name,
          brand: product.brand,
          sku: product.sku,
          price: product.price,
        }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        showToast(data.message || 'Checkout unavailable. Please call or email to order.', 'error')
      }
    } catch (error) {
      console.error('Checkout failed', error)
      showToast('Something went wrong. Please call or email to order.', 'error')
    }
    setLoading(null)
  }

  const handleInquiry = (product) => {
    setInquiryProduct(product)
    setInquiryError('')
    setInquiryFields({})
    setInquiryForm({
      name: '',
      email: '',
      phone: '',
      message: `I'm interested in the ${product.name}. Please send me pricing and availability.`,
      company_website: '',
    })
  }

  const submitInquiry = async (e) => {
    e.preventDefault()
    if (isHoneypotFilled(inquiryForm.company_website)) {
      setInquiryError('Something went wrong. Please email brian@myhairloss.com directly.')
      return
    }

    /** @type {Record<string, string>} */
    const errors = {}
    if (isBlank(inquiryForm.name)) errors.name = 'Enter your name.'
    if (isBlank(inquiryForm.email)) errors.email = 'Enter your email.'
    else if (!isEmail(inquiryForm.email)) errors.email = 'Enter a valid email address.'
    setInquiryFields(errors)
    if (Object.keys(errors).length > 0) {
      setInquiryError('Check the highlighted fields and try again.')
      return
    }

    setLoading(inquiryProduct.id)
    setInquiryError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: inquiryForm.name,
          email: inquiryForm.email,
          phone: inquiryForm.phone,
          service: inquiryProduct.name,
          message: inquiryForm.message,
          type: 'inquiry',
        }),
      })
      if (res.ok) {
        showToast('Inquiry sent. Brian will reach out soon.', 'success')
        setInquiryProduct(null)
      } else {
        let message = 'Something went wrong. Please email brian@myhairloss.com directly.'
        try {
          const data = await res.json()
          if (data?.message) message = data.message
        } catch (parseError) {
          console.error('Inquiry error response was not JSON', parseError)
        }
        setInquiryError(message)
        showToast(message, 'error')
      }
    } catch (error) {
      console.error('Inquiry failed', error)
      const message = 'Something went wrong. Please email brian@myhairloss.com directly.'
      setInquiryError(message)
      showToast(message, 'error')
    }
    setLoading(null)
  }

  const show = (id) => selectedSection === 'all' || selectedSection === id

  return (
    <Layout>
      <Head>
        <title>Shop Hair Restoration Products &amp; Services | Brian Ivie Hair &amp; Extensions</title>
        <meta name="description" content="Professional hair care products, custom hair systems, maintenance services, and laser therapy from Brian Ivie — St. Louis hair restoration specialist." />
        <link rel="canonical" href={`${SITE_URL}/shop`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Shop | Brian Ivie Hair & Extensions" />
        <meta property="og:description" content="Professional hair care products, custom systems, and services from St. Louis's premier hair restoration specialist." />
        <meta property="og:url" content={`${SITE_URL}/shop`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shop | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Professional hair care products, custom systems, and services." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateShopSchema([...stockHairSystems, ...womenWigs, ...products])),
          }}
        />
      </Head>

      {toast && (
        <div
          className={`alert ${toast.type === 'error' ? 'alert-error' : 'alert-success'}`}
          role="status"
          aria-live="polite"
          style={{ position: 'fixed', top: '5.5rem', left: '50%', transform: 'translateX(-50%)', zIndex: 50, width: 'min(28rem, calc(100% - 2rem))' }}
        >
          {toast.message}
        </div>
      )}

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Products &amp; Services</h1>
            <p>
              Every recommendation is backed by years of hands-on experience. Products are most effective
              when paired with professional guidance — and that&apos;s exactly what we provide.
            </p>
          </div>
        </section>

        <div className="wrap page-shell section-tight">
          <ScrollSpy items={visibleSections} />
          <div>
            <div className="filter-row" role="group" aria-label="Shop sections">
              {SHOP_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className="filter-chip"
                  aria-pressed={selectedSection === filter.id}
                  onClick={() => chooseSection(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {show('services') && (
              <section id="services">
                <h2>Professional Services</h2>
                <p className="lede">
                  Our strongest recommendation: let a specialist handle the details. Precision matters with hair systems.
                </p>
                {shopServices.map((service) => (
                  <article key={service.id} style={{ padding: '1.5rem 0', borderTop: '1px solid var(--color-line)' }}>
                    <h3 style={{ marginTop: 0 }}>{service.name}</h3>
                    <p className="price">{service.price}</p>
                    <p className="lede">{service.description}</p>
                    <Link href={service.link} className="btn btn-secondary">{service.linkText}</Link>
                  </article>
                ))}
              </section>
            )}

            {show('systems') && (
              <section id="systems" className="section band-paper">
                <h2>Premade Hair Systems</h2>
                <p className="lede">
                  Stock hair systems available for immediate order. Premium 100% human hair,
                  pre-sized and ready to be customized to your exact needs.
                </p>
                <div className="product-grid">
                  {stockHairSystems.map((system) => (
                    <ProductCard
                      key={system.id}
                      item={system}
                      actionLabel="Inquire"
                      onAction={handleInquiry}
                      loading={loading}
                    />
                  ))}
                </div>
              </section>
            )}

            {show('wigs') && (
              <section id="wigs" className="section">
                <h2>Women&apos;s Premium Wigs</h2>
                <p className="lede">
                  Premium human hair wigs for women experiencing thinning, traction alopecia, breakage,
                  or simply wanting a versatile new look. Expertly sourced and ready to wear.
                </p>
                <div className="product-grid">
                  {womenWigs.map((wig) => (
                    <ProductCard
                      key={wig.id}
                      item={wig}
                      actionLabel="Inquire"
                      onAction={handleInquiry}
                      loading={loading}
                    />
                  ))}
                </div>
              </section>
            )}

            {show('products') && (
              <section id="products" className="section band-paper">
                <h2>Hair Care Products</h2>
                <p className="lede">
                  These are the products we trust and use daily. For the best results,
                  ask Brian how they fit into your personalized plan.
                </p>
                <div className="product-grid">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      item={product}
                      actionLabel="Add to Cart"
                      onAction={handleCheckout}
                      loading={loading}
                    />
                  ))}
                </div>
              </section>
            )}

            <section className="section">
              <h2>Not Sure What You Need?</h2>
              <p className="lede">
                Every hair loss situation is unique. Brian will assess your specific needs and recommend
                the right combination of services and products — no guesswork involved.
              </p>
              <div className="hero-actions">
                <Link href="/book" className="btn btn-primary">Book a Consultation</Link>
                <a href="tel:8782334247" className="btn btn-secondary">Call Us</a>
              </div>
            </section>
          </div>
        </div>
      </main>

      {inquiryProduct && (
        <div className="modal-backdrop" onClick={() => setInquiryProduct(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'start' }}>
              <h2 id="inquiry-title" style={{ marginTop: 0 }}>Inquire About</h2>
              <button type="button" className="btn btn-ghost" onClick={() => setInquiryProduct(null)}>Close</button>
            </div>
            <p style={{ color: 'var(--color-pine)', fontWeight: 600 }}>{inquiryProduct.name}</p>
            <form onSubmit={submitInquiry} noValidate style={{ display: 'grid', gap: '1rem', position: 'relative' }}>
              <Honeypot
                id="inquiry-company"
                value={inquiryForm.company_website}
                onChange={(e) => setInquiryForm({ ...inquiryForm, company_website: e.target.value })}
              />
              <div className="field">
                <label htmlFor="inquiry-name">Your Name</label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={inquiryForm.name}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(inquiryFields.name)}
                  disabled={loading === inquiryProduct.id}
                />
                {inquiryFields.name && <p className="field-error">{inquiryFields.name}</p>}
              </div>
              <div className="field">
                <label htmlFor="inquiry-email">Your Email</label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={inquiryForm.email}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                  required
                  autoComplete="email"
                  aria-invalid={Boolean(inquiryFields.email)}
                  disabled={loading === inquiryProduct.id}
                />
                {inquiryFields.email && <p className="field-error">{inquiryFields.email}</p>}
              </div>
              <div className="field">
                <label htmlFor="inquiry-phone">Phone (optional)</label>
                <input
                  id="inquiry-phone"
                  type="tel"
                  value={inquiryForm.phone}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                  autoComplete="tel"
                  disabled={loading === inquiryProduct.id}
                />
              </div>
              <div className="field">
                <label htmlFor="inquiry-message">Message</label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={inquiryForm.message}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                  disabled={loading === inquiryProduct.id}
                />
              </div>
              {inquiryError && <p className="alert alert-error" role="alert">{inquiryError}</p>}
              <button type="submit" className="btn btn-primary" disabled={loading === inquiryProduct.id}>
                {loading === inquiryProduct.id ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}
