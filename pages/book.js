import Head from 'next/head'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { SITE_URL } from '../lib/seo'
import Layout from '../components/Layout'
import Honeypot from '../components/Honeypot'
import ScrollSpy from '../components/ScrollSpy'
import { isBlank, isEmail, isHoneypotFilled } from '../lib/validate'
import { BOOKING_SERVICES } from '../lib/site'
import {
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_BOOKING_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '../lib/site'

const consultationTypes = [
  {
    id: 'in-person',
    title: 'In-Person Consultation',
    duration: '30-45 Minutes',
    location: 'St. Louis Galleria (private suite)',
    desc: 'Meet Brian at his private suite for a hands-on assessment. Includes scalp evaluation, color matching, and personalized treatment planning.',
    bestFor: 'New clients, hair system fitting, extensions, laser therapy',
  },
  {
    id: 'virtual',
    title: 'Virtual Consultation',
    duration: '20-30 Minutes',
    location: 'Zoom or Phone',
    desc: 'Discuss your hair loss concerns from anywhere. Brian will review photos, discuss options, and create a preliminary plan before your in-person visit.',
    bestFor: 'Out-of-town clients, initial assessment, follow-ups',
  },
]

const services = BOOKING_SERVICES

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM',
]

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  service: 'Restoration Consultation (New Client)',
  preferred_date: '',
  preferred_time: '',
  message: '',
  company_website: '',
}

const BOOK_SECTIONS = [
  { id: 'type', label: 'Type' },
  { id: 'request', label: 'Request' },
]

function validateBooking(formData) {
  /** @type {Record<string, string>} */
  const errors = {}
  if (isBlank(formData.name)) errors.name = 'Enter your full name.'
  if (isBlank(formData.email)) errors.email = 'Enter your email.'
  else if (!isEmail(formData.email)) errors.email = 'Enter a valid email address.'
  if (isBlank(formData.service)) errors.service = 'Choose a service.'
  if (isBlank(formData.preferred_date)) errors.preferred_date = 'Choose a preferred date.'
  if (isBlank(formData.preferred_time)) errors.preferred_time = 'Choose a preferred time.'
  return errors
}

export default function Book() {
  const router = useRouter()
  const [consultationType, setConsultationType] = useState('in-person')
  const [formData, setFormData] = useState(emptyForm)

  useEffect(() => {
    const requested = typeof router.query.service === 'string' ? router.query.service : ''
    if (BOOKING_SERVICES.includes(requested)) {
      setFormData((current) => ({ ...current, service: requested }))
    }
  }, [router.query.service])
  /** @type {[Record<string, string>, Function]} */
  const [fieldErrors, setFieldErrors] = useState(/** @type {Record<string, string>} */ ({}))
  const [status, setStatus] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isHoneypotFilled(formData.company_website)) {
      setStatus('error')
      setErrorMessage('Failed to submit. Please call (878) ADD-HAIR.')
      return
    }

    const errors = validateBooking(formData)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      setStatus('error')
      setErrorMessage('Check the highlighted fields and try again.')
      return
    }

    setLoading(true)
    setStatus(null)
    setErrorMessage('')

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          preferred_date: formData.preferred_date,
          preferred_time: formData.preferred_time,
          message: formData.message,
          consultationType,
          type: 'booking',
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData(emptyForm)
        setFieldErrors({})
      } else {
        let message = 'Failed to submit. Please call (878) ADD-HAIR.'
        try {
          const data = await response.json()
          if (data?.message) message = data.message
        } catch (parseError) {
          console.error('Booking error response was not JSON', parseError)
        }
        setStatus('error')
        setErrorMessage(message)
      }
    } catch (error) {
      console.error('Booking request failed', error)
      setStatus('error')
      setErrorMessage('Failed to submit. Please call (878) ADD-HAIR.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Book a Consultation | Brian Ivie Hair &amp; Extensions — St. Louis</title>
        <meta name="description" content="Book an in-person or virtual consultation with Brian Ivie. Hair loss assessment, treatment planning, and personalized solutions in St. Louis." />
        <link rel="canonical" href={`${SITE_URL}/book`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Book a Consultation | Brian Ivie Hair & Extensions" />
        <meta property="og:description" content="Book an in-person or virtual consultation. Hair loss assessment and personalized solutions." />
        <meta property="og:url" content={`${SITE_URL}/book`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book a Consultation | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Book an in-person or virtual consultation. Hair loss assessment and personalized solutions." />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Book a private consultation.</h1>
            <p>
              Choose an in-person visit at the suite or a virtual visit by Zoom or phone.
            </p>
          </div>
        </section>

        <div className="wrap page-shell section-tight">
          <ScrollSpy items={BOOK_SECTIONS} />
          <div>
            <section id="type">
              <h2>Choose Consultation Type</h2>
              <div className="choice-grid" style={{ margin: '1.5rem 0 2.5rem' }}>
                {consultationTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className="choice"
                    aria-pressed={consultationType === type.id}
                    onClick={() => setConsultationType(type.id)}
                  >
                    <h3 style={{ marginTop: 0 }}>{type.title}</h3>
                    <p className="data" style={{ margin: '0 0 0.75rem' }}>
                      {type.duration}, {type.location}
                    </p>
                    <p className="lede" style={{ marginBottom: '0.75rem' }}>{type.desc}</p>
                    <p style={{ margin: 0, fontWeight: 600 }}>Best for: {type.bestFor}</p>
                  </button>
                ))}
              </div>
            </section>

            <section id="request" className="book-grid">
              <div>
                <h2>Request Your Appointment</h2>

                {status === 'success' ? (
                  <div className="alert alert-success" role="status">
                    <h3 style={{ marginTop: 0 }}>Booking Request Received</h3>
                    <p>A confirmation email has been sent to your inbox.</p>
                    <p>
                      Brian will reach out within 24 hours to confirm your {consultationType === 'in-person' ? 'in-person' : 'virtual'} appointment.
                    </p>
                    <button type="button" className="btn btn-secondary" onClick={() => setStatus(null)}>
                      Book Another Session
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '1.25rem', marginTop: '1.25rem', position: 'relative' }}>
                    <Honeypot
                      id="book-company"
                      value={formData.company_website}
                      onChange={handleChange}
                    />
                    <div className="field">
                      <label htmlFor="book-name">Full Name</label>
                      <input
                        id="book-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? 'book-name-error' : undefined}
                        disabled={loading}
                      />
                      {fieldErrors.name && <p id="book-name-error" className="field-error">{fieldErrors.name}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="book-email">Email</label>
                      <input
                        id="book-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'book-email-error' : undefined}
                        disabled={loading}
                      />
                      {fieldErrors.email && <p id="book-email-error" className="field-error">{fieldErrors.email}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="book-phone">Phone</label>
                      <input
                        id="book-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        disabled={loading}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="book-service">Service</label>
                      <select
                        id="book-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        disabled={loading}
                      >
                        {services.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="book-date">Preferred Date</label>
                      <input
                        id="book-date"
                        type="date"
                        name="preferred_date"
                        value={formData.preferred_date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        aria-invalid={Boolean(fieldErrors.preferred_date)}
                        aria-describedby={fieldErrors.preferred_date ? 'book-date-error' : undefined}
                        disabled={loading}
                      />
                      {fieldErrors.preferred_date && <p id="book-date-error" className="field-error">{fieldErrors.preferred_date}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="book-time">Preferred Time</label>
                      <select
                        id="book-time"
                        name="preferred_time"
                        value={formData.preferred_time}
                        onChange={handleChange}
                        required
                        aria-invalid={Boolean(fieldErrors.preferred_time)}
                        aria-describedby={fieldErrors.preferred_time ? 'book-time-error' : undefined}
                        disabled={loading}
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                      {fieldErrors.preferred_time && <p id="book-time-error" className="field-error">{fieldErrors.preferred_time}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="book-message">Tell Us About Your Goals</label>
                      <textarea
                        id="book-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        disabled={loading}
                      />
                    </div>

                    <button type="submit" disabled={loading} className="btn btn-primary">
                      {loading ? 'Submitting...' : `Request ${consultationType === 'in-person' ? 'In-Person' : 'Virtual'} Appointment`}
                    </button>

                    <div className="live-status" aria-live="polite">
                      {status === 'error' && (
                        <p className="alert alert-error" role="alert">{errorMessage}</p>
                      )}
                    </div>
                  </form>
                )}
              </div>

              {consultationType === 'in-person' && (
                <aside className="band-stone" style={{ padding: '1.5rem' }}>
                  <h3>Studio Location</h3>
                  <p className="data">
                    {SITE_ADDRESS_LINE_1}<br />
                    {SITE_ADDRESS_LINE_2}
                  </p>
                  <p className="data">
                    <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
                    <br />
                    <a href={`mailto:${SITE_BOOKING_EMAIL}`}>{SITE_BOOKING_EMAIL}</a>
                  </p>
                </aside>
              )}
            </section>
          </div>
        </div>
      </main>
    </Layout>
  )
}
