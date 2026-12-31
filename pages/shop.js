import { useEffect, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL, DEFAULT_OG_IMAGE, generateShopSchema } from '../lib/seo'
import { products, shopServices, stockHairSystems, womenWigs } from '../lib/shop-catalog'
import Layout from '../components/Layout'

function ProductCard({ item, actionLabel, onAction, loading }) {
  return (
    <article className="product">
      {item.image && (
        <img src={item.image} alt={item.name} width={800} height={800} loading="lazy" />
      )}
      <h3>{item.name}</h3>
      {item.subtitle && <p style={{ margin: 0, color: 'var(--color-muted)' }}>{item.subtitle}</p>}
      {(item.brand || item.sku) && (
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-muted)' }}>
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
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(null)
  const [inquiryProduct, setInquiryProduct] = useState(null)
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [inquiryError, setInquiryError] = useState('')

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message, type = 'info') => {
    setToast({ message, type })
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
    setInquiryForm({
      name: '',
      email: '',
      phone: '',
      message: `I'm interested in the ${product.name}. Please send me pricing and availability.`,
    })
  }

  const submitInquiry = async (e) => {
    e.preventDefault()
    if (!inquiryForm.name || !inquiryForm.email) {
      setInquiryError('Name and email are required.')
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
        showToast('Inquiry sent! Brian will reach out soon.', 'success')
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
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shop | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Professional hair care products, custom systems, and services." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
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

        <section className="section-tight">
          <div className="wrap">
            <h2>Professional Services</h2>
            <p className="lede">
              Our strongest recommendation: let a specialist handle the details. Precision matters with hair systems.
            </p>
            {shopServices.map((service) => (
              <article key={service.id} style={{ padding: '1.5rem 0', borderTop: '1px solid var(--color-line)' }}>
                <h3 style={{ marginTop: 0 }}>{service.name}</h3>
                <p style={{ fontWeight: 600, color: 'var(--color-pine)' }}>{service.price}</p>
                <p className="lede">{service.description}</p>
                <Link href={service.link} className="btn btn-secondary">{service.linkText}</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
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
          </div>
        </section>

        <section className="section">
          <div className="wrap">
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
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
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
          </div>
        </section>

        <section className="section">
          <div className="wrap-narrow">
            <h2>Not Sure What You Need?</h2>
            <p className="lede">
              Every hair loss situation is unique. Brian will assess your specific needs and recommend
              the right combination of services and products — no guesswork involved.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link href="/book" className="btn btn-primary">Book a Consultation</Link>
              <a href="tel:8782334247" className="btn btn-secondary">Call Us</a>
            </div>
          </div>
        </section>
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
            <form onSubmit={submitInquiry} style={{ display: 'grid', gap: '1rem' }}>
              <div className="field">
                <label htmlFor="inquiry-name">Your Name</label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={inquiryForm.name}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  required
                  autoComplete="name"
                />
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
                />
              </div>
              <div className="field">
                <label htmlFor="inquiry-phone">Phone (optional)</label>
                <input
                  id="inquiry-phone"
                  type="tel"
                  value={inquiryForm.phone}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                  autoComplete="tel"
                />
              </div>
              <div className="field">
                <label htmlFor="inquiry-message">Message</label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={inquiryForm.message}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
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
