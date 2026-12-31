import Head from 'next/head'
import { useState } from 'react'
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'
import Layout from '../components/Layout'
import {
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_CONTACT_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '../lib/site'

async function readErrorMessage(response, fallback) {
  try {
    const data = await response.json()
    return data?.message || fallback
  } catch (error) {
    console.error('Could not parse error response', error)
    return fallback
  }
}

export default function Contact() {
  const [status, setStatus] = useState(null)
  const [contactError, setContactError] = useState('')
  const [loading, setLoading] = useState(false)
  const [consultStatus, setConsultStatus] = useState(null)
  const [consultError, setConsultError] = useState('')
  const [consultLoading, setConsultLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setContactError('')
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setStatus('success')
        e.target.reset()
      } else {
        setStatus('error')
        setContactError(await readErrorMessage(response, 'Error sending inquiry. Please call (878) ADD-HAIR.'))
      }
    } catch (error) {
      console.error('Contact form failed', error)
      setStatus('error')
      setContactError('Error sending inquiry. Please call (878) ADD-HAIR.')
    } finally {
      setLoading(false)
    }
  }

  const handleConsultSubmit = async (e) => {
    e.preventDefault()
    setConsultLoading(true)
    setConsultError('')
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)
    data.timeframe = data.duration

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setConsultStatus('success')
        e.target.reset()
      } else {
        setConsultStatus('error')
        setConsultError(await readErrorMessage(response, 'Error submitting request. Please call (878) ADD-HAIR.'))
      }
    } catch (error) {
      console.error('Consultation form failed', error)
      setConsultStatus('error')
      setConsultError('Error submitting request. Please call (878) ADD-HAIR.')
    } finally {
      setConsultLoading(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Contact Brian Ivie Hair &amp; Extensions | St. Louis Hair Restoration</title>
        <meta name="description" content="Schedule a free consultation with Brian Ivie in St. Louis. Hair loss assessment, treatment planning, and personalized solutions." />
        <link rel="canonical" href={`${SITE_URL}/contact`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Brian Ivie Hair & Extensions" />
        <meta property="og:description" content="Schedule a free consultation. Hair loss assessment and personalized solutions in St. Louis." />
        <meta property="og:url" content={`${SITE_URL}/contact`} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Schedule a free consultation. Hair loss assessment and personalized solutions in St. Louis." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Let&apos;s Discuss Your Look.</h1>
            <p>Schedule a free consultation. Hair loss assessment and personalized solutions in St. Louis.</p>
          </div>
        </section>

        <section className="section-tight">
          <div className="wrap" style={{ display: 'grid', gap: '2.5rem' }}>
            <div>
              <h2>Get In Touch</h2>
              <p>
                <strong>Direct Line</strong><br />
                <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
              </p>
              <p>
                <strong>Email</strong><br />
                <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>
              </p>
              <p>
                <strong>Private Studio</strong><br />
                {SITE_ADDRESS_LINE_1}<br />
                {SITE_ADDRESS_LINE_2}
              </p>
            </div>

            <div>
              <h2>Consultation Inquiry</h2>
              <p>Free Consultation</p>
              {consultStatus === 'success' ? (
                <div className="alert alert-success" role="status">
                  <h3 style={{ marginTop: 0 }}>Consultation Request Received</h3>
                  <p>Brian will review your information and reach out within 24 hours.</p>
                  <button type="button" className="btn btn-secondary" onClick={() => setConsultStatus(null)}>
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConsultSubmit} style={{ display: 'grid', gap: '1.15rem' }}>
                  <div className="field">
                    <label htmlFor="consult-name">Full Name</label>
                    <input id="consult-name" type="text" name="name" required autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="consult-email">Email</label>
                    <input id="consult-email" type="email" name="email" required autoComplete="email" />
                  </div>
                  <div className="field">
                    <label htmlFor="consult-phone">Phone</label>
                    <input id="consult-phone" type="tel" name="phone" autoComplete="tel" />
                  </div>
                  <div className="field">
                    <label htmlFor="consult-type">Type of Hair Loss</label>
                    <select id="consult-type" name="hairLossType" required defaultValue="">
                      <option value="">Select one...</option>
                      <option value="Male Pattern Baldness">Male Pattern Baldness</option>
                      <option value="Female Pattern Hair Loss">Female Pattern Hair Loss</option>
                      <option value="Thinning All Over">Thinning All Over</option>
                      <option value="Patchy Hair Loss">Patchy Hair Loss</option>
                      <option value="Postpartum">Postpartum</option>
                      <option value="Menopause">Menopause</option>
                      <option value="Medical Condition">Medical Condition</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="consult-duration">How Long Have You Noticed This?</label>
                    <select id="consult-duration" name="duration" required defaultValue="">
                      <option value="">Select one...</option>
                      <option value="Recently noticed">Recently noticed</option>
                      <option value="6 months">6 months</option>
                      <option value="1-2 years">1-2 years</option>
                      <option value="3+ years">3+ years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="consult-concerns">Additional Concerns</label>
                    <textarea id="consult-concerns" name="concerns" rows={4} required />
                  </div>
                  <button type="submit" disabled={consultLoading} className="btn btn-primary">
                    {consultLoading ? 'Submitting...' : 'Request Consultation'}
                  </button>
                  {consultStatus === 'error' && (
                    <p className="alert alert-error" role="alert">{consultError}</p>
                  )}
                </form>
              )}
              <p className="lede" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                Brian Ivie is a hair restoration specialist, not a medical doctor. For medical concerns, please consult a healthcare provider.
              </p>
            </div>

            <div>
              <h2>Send a Message</h2>
              <p>General Inquiry</p>
              {status === 'success' ? (
                <div className="alert alert-success" role="status">
                  <h3 style={{ marginTop: 0 }}>Inquiry Received</h3>
                  <p>Brian will reach out to you personally within 24 hours.</p>
                  <button type="button" className="btn btn-secondary" onClick={() => setStatus(null)}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.15rem' }}>
                  <input type="hidden" name="type" value="contact" />
                  <div className="field">
                    <label htmlFor="contact-name">Full Name</label>
                    <input id="contact-name" type="text" name="name" required autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input id="contact-phone" type="tel" name="phone" required autoComplete="tel" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input id="contact-email" type="email" name="email" required autoComplete="email" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-message">How can we help?</label>
                    <textarea id="contact-message" name="message" rows={4} required />
                  </div>
                  <button type="submit" disabled={loading} className="btn btn-primary">
                    {loading ? 'Processing...' : 'Send Executive Inquiry'}
                  </button>
                  {status === 'error' && (
                    <p className="alert alert-error" role="alert">{contactError}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}
