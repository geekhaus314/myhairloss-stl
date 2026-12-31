import Head from 'next/head'
import { useState } from 'react'
import { SITE_URL } from '../lib/seo'
import Layout from '../components/Layout'
import Honeypot from '../components/Honeypot'
import ScrollSpy from '../components/ScrollSpy'
import { isBlank, isEmail, isHoneypotFilled } from '../lib/validate'
import {
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_CONTACT_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '../lib/site'

const CONTACT_SECTIONS = [
  { id: 'touch', label: 'Studio' },
  { id: 'consult', label: 'Consultation' },
  { id: 'message', label: 'Message' },
]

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
  /** @type {[Record<string, string>, Function]} */
  const [contactFields, setContactFields] = useState(/** @type {Record<string, string>} */ ({}))
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    company_website: '',
  })
  const [loading, setLoading] = useState(false)
  const [consultStatus, setConsultStatus] = useState(null)
  const [consultError, setConsultError] = useState('')
  /** @type {[Record<string, string>, Function]} */
  const [consultFields, setConsultFields] = useState(/** @type {Record<string, string>} */ ({}))
  const [consultForm, setConsultForm] = useState({
    name: '',
    email: '',
    phone: '',
    hairLossType: '',
    duration: '',
    concerns: '',
    company_website: '',
  })
  const [consultLoading, setConsultLoading] = useState(false)

  const updateContact = (e) => {
    const { name, value } = e.target
    setContactForm({ ...contactForm, [name]: value })
    if (contactFields[name]) setContactFields({ ...contactFields, [name]: '' })
  }

  const updateConsult = (e) => {
    const { name, value } = e.target
    setConsultForm({ ...consultForm, [name]: value })
    if (consultFields[name]) setConsultFields({ ...consultFields, [name]: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isHoneypotFilled(contactForm.company_website)) {
      setStatus('error')
      setContactError('Error sending inquiry. Please call (878) ADD-HAIR.')
      return
    }

    /** @type {Record<string, string>} */
    const errors = {}
    if (isBlank(contactForm.name)) errors.name = 'Enter your full name.'
    if (isBlank(contactForm.phone)) errors.phone = 'Enter your phone number.'
    if (isBlank(contactForm.email)) errors.email = 'Enter your email.'
    else if (!isEmail(contactForm.email)) errors.email = 'Enter a valid email address.'
    if (isBlank(contactForm.message)) errors.message = 'Tell us how we can help.'
    setContactFields(errors)
    if (Object.keys(errors).length > 0) {
      setStatus('error')
      setContactError('Check the highlighted fields and try again.')
      return
    }

    setLoading(true)
    setContactError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: contactForm.name,
          phone: contactForm.phone,
          email: contactForm.email,
          message: contactForm.message,
        }),
      })

      if (response.ok) {
        setStatus('success')
        setContactForm({ name: '', phone: '', email: '', message: '', company_website: '' })
        setContactFields({})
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
    if (isHoneypotFilled(consultForm.company_website)) {
      setConsultStatus('error')
      setConsultError('Error submitting request. Please call (878) ADD-HAIR.')
      return
    }

    /** @type {Record<string, string>} */
    const errors = {}
    if (isBlank(consultForm.name)) errors.name = 'Enter your full name.'
    if (isBlank(consultForm.email)) errors.email = 'Enter your email.'
    else if (!isEmail(consultForm.email)) errors.email = 'Enter a valid email address.'
    if (isBlank(consultForm.hairLossType)) errors.hairLossType = 'Select a type of hair loss.'
    if (isBlank(consultForm.duration)) errors.duration = 'Select how long you have noticed this.'
    if (isBlank(consultForm.concerns)) errors.concerns = 'Describe your additional concerns.'
    setConsultFields(errors)
    if (Object.keys(errors).length > 0) {
      setConsultStatus('error')
      setConsultError('Check the highlighted fields and try again.')
      return
    }

    setConsultLoading(true)
    setConsultError('')

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: consultForm.name,
          email: consultForm.email,
          phone: consultForm.phone,
          hairLossType: consultForm.hairLossType,
          duration: consultForm.duration,
          timeframe: consultForm.duration,
          concerns: consultForm.concerns,
        }),
      })

      if (response.ok) {
        setConsultStatus('success')
        setConsultForm({
          name: '',
          email: '',
          phone: '',
          hairLossType: '',
          duration: '',
          concerns: '',
          company_website: '',
        })
        setConsultFields({})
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
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Schedule a free consultation. Hair loss assessment and personalized solutions in St. Louis." />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Let&apos;s Discuss Your Look.</h1>
            <p>Schedule a free consultation. Hair loss assessment and personalized solutions in St. Louis.</p>
          </div>
        </section>

        <div className="wrap page-shell section-tight">
          <ScrollSpy items={CONTACT_SECTIONS} />
          <div className="contact-grid">
            <section id="touch">
              <h2>Get In Touch</h2>
              <h3>Direct Line</h3>
              <p>
                <a className="data" href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
              </p>
              <h3>Email</h3>
              <p>
                <a className="data" href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>
              </p>
              <h3>Private Studio</h3>
              <p className="data">
                {SITE_ADDRESS_LINE_1}<br />
                {SITE_ADDRESS_LINE_2}
              </p>
            </section>

            <div>
              <section id="consult">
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
                  <form onSubmit={handleConsultSubmit} noValidate style={{ display: 'grid', gap: '1.15rem', position: 'relative' }}>
                    <Honeypot id="consult-company" value={consultForm.company_website} onChange={updateConsult} />
                    <div className="field">
                      <label htmlFor="consult-name">Full Name</label>
                      <input
                        id="consult-name"
                        type="text"
                        name="name"
                        value={consultForm.name}
                        onChange={updateConsult}
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(consultFields.name)}
                        disabled={consultLoading}
                      />
                      {consultFields.name && <p className="field-error">{consultFields.name}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="consult-email">Email</label>
                      <input
                        id="consult-email"
                        type="email"
                        name="email"
                        value={consultForm.email}
                        onChange={updateConsult}
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(consultFields.email)}
                        disabled={consultLoading}
                      />
                      {consultFields.email && <p className="field-error">{consultFields.email}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="consult-phone">Phone</label>
                      <input
                        id="consult-phone"
                        type="tel"
                        name="phone"
                        value={consultForm.phone}
                        onChange={updateConsult}
                        autoComplete="tel"
                        disabled={consultLoading}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="consult-type">Type of Hair Loss</label>
                      <select
                        id="consult-type"
                        name="hairLossType"
                        required
                        value={consultForm.hairLossType}
                        onChange={updateConsult}
                        aria-invalid={Boolean(consultFields.hairLossType)}
                        disabled={consultLoading}
                      >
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
                      {consultFields.hairLossType && <p className="field-error">{consultFields.hairLossType}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="consult-duration">How Long Have You Noticed This?</label>
                      <select
                        id="consult-duration"
                        name="duration"
                        required
                        value={consultForm.duration}
                        onChange={updateConsult}
                        aria-invalid={Boolean(consultFields.duration)}
                        disabled={consultLoading}
                      >
                        <option value="">Select one...</option>
                        <option value="Recently noticed">Recently noticed</option>
                        <option value="6 months">6 months</option>
                        <option value="1-2 years">1-2 years</option>
                        <option value="3+ years">3+ years</option>
                        <option value="5+ years">5+ years</option>
                      </select>
                      {consultFields.duration && <p className="field-error">{consultFields.duration}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="consult-concerns">Additional Concerns</label>
                      <textarea
                        id="consult-concerns"
                        name="concerns"
                        rows={4}
                        required
                        value={consultForm.concerns}
                        onChange={updateConsult}
                        aria-invalid={Boolean(consultFields.concerns)}
                        disabled={consultLoading}
                      />
                      {consultFields.concerns && <p className="field-error">{consultFields.concerns}</p>}
                    </div>
                    <button type="submit" disabled={consultLoading} className="btn btn-primary">
                      {consultLoading ? 'Submitting...' : 'Request Consultation'}
                    </button>
                    <div aria-live="polite">
                      {consultStatus === 'error' && (
                        <p className="alert alert-error" role="alert">{consultError}</p>
                      )}
                    </div>
                  </form>
                )}
                <p className="lede" style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
                  Brian Ivie is a hair restoration specialist, not a medical doctor. For medical concerns, please consult a healthcare provider.
                </p>
              </section>

              <section id="message" className="section">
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
                  <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '1.15rem', position: 'relative' }}>
                    <Honeypot id="contact-company" value={contactForm.company_website} onChange={updateContact} />
                    <div className="field">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={contactForm.name}
                        onChange={updateContact}
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(contactFields.name)}
                        disabled={loading}
                      />
                      {contactFields.name && <p className="field-error">{contactFields.name}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="contact-phone">Phone Number</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={contactForm.phone}
                        onChange={updateContact}
                        required
                        autoComplete="tel"
                        aria-invalid={Boolean(contactFields.phone)}
                        disabled={loading}
                      />
                      {contactFields.phone && <p className="field-error">{contactFields.phone}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="contact-email">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={contactForm.email}
                        onChange={updateContact}
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(contactFields.email)}
                        disabled={loading}
                      />
                      {contactFields.email && <p className="field-error">{contactFields.email}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="contact-message">How can we help?</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={contactForm.message}
                        onChange={updateContact}
                        aria-invalid={Boolean(contactFields.message)}
                        disabled={loading}
                      />
                      {contactFields.message && <p className="field-error">{contactFields.message}</p>}
                    </div>
                    <button type="submit" disabled={loading} className="btn btn-primary">
                      {loading ? 'Processing...' : 'Send Executive Inquiry'}
                    </button>
                    <div aria-live="polite">
                      {status === 'error' && (
                        <p className="alert alert-error" role="alert">{contactError}</p>
                      )}
                    </div>
                  </form>
                )}
              </section>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}
