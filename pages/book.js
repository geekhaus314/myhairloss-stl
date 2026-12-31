import Head from 'next/head'
import { useState } from 'react'
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'
import Layout from '../components/Layout'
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

const services = [
  'Restoration Consultation (New Client)',
  'Hair System Fitting',
  'Hair System Maintenance',
  'Hair Extensions',
  'Laser Hair Therapy',
  'Cut & Style',
  'Repair & Ventilation',
  'General Inquiry',
]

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
}

export default function Book() {
  const [consultationType, setConsultationType] = useState('in-person')
  const [formData, setFormData] = useState(emptyForm)
  const [status, setStatus] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)
    setErrorMessage('')

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          consultationType,
          type: 'booking',
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData(emptyForm)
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
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book a Consultation | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Book an in-person or virtual consultation. Hair loss assessment and personalized solutions." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Book Your Session.</h1>
            <p>
              Every consultation is private and personalized. Choose in-person at our private studio or virtual from anywhere.
            </p>
          </div>
        </section>

        <section className="section-tight">
          <div className="wrap">
            <h2>Choose Consultation Type</h2>
            <div style={{ display: 'grid', gap: '1rem', margin: '1.5rem 0 2.5rem' }} className="choice-grid">
              {consultationTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  className="choice"
                  aria-pressed={consultationType === type.id}
                  onClick={() => setConsultationType(type.id)}
                >
                  <h3 style={{ marginTop: 0 }}>{type.title}</h3>
                  <p style={{ margin: '0 0 0.75rem', color: 'var(--color-muted)' }}>
                    {type.duration} · {type.location}
                  </p>
                  <p className="lede" style={{ marginBottom: '0.75rem' }}>{type.desc}</p>
                  <p style={{ margin: 0, fontWeight: 600 }}>Best for: {type.bestFor}</p>
                </button>
              ))}
            </div>

            <div className="wrap-narrow" style={{ width: '100%', margin: 0 }}>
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
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem', marginTop: '1.25rem' }}>
                  <div className="field">
                    <label htmlFor="book-name">Full Name</label>
                    <input id="book-name" type="text" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="book-email">Email</label>
                    <input id="book-email" type="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" />
                  </div>
                  <div className="field">
                    <label htmlFor="book-phone">Phone</label>
                    <input id="book-phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" />
                  </div>
                  <div className="field">
                    <label htmlFor="book-service">Service</label>
                    <select id="book-service" name="service" value={formData.service} onChange={handleChange} required>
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
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="book-time">Preferred Time</label>
                    <select id="book-time" name="preferred_time" value={formData.preferred_time} onChange={handleChange} required>
                      <option value="">Select a time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="book-message">Tell Us About Your Goals</label>
                    <textarea id="book-message" name="message" value={formData.message} onChange={handleChange} rows={4} />
                  </div>

                  <button type="submit" disabled={loading} className="btn btn-primary">
                    {loading ? 'Submitting...' : `Request ${consultationType === 'in-person' ? 'In-Person' : 'Virtual'} Appointment`}
                  </button>

                  {status === 'error' && (
                    <p className="alert alert-error" role="alert">{errorMessage}</p>
                  )}
                </form>
              )}
            </div>

            {consultationType === 'in-person' && (
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-line)' }}>
                <h3>Studio Location</h3>
                <p>
                  {SITE_ADDRESS_LINE_1}<br />
                  {SITE_ADDRESS_LINE_2}
                </p>
                <p>
                  <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
                  {' · '}
                  <a href={`mailto:${SITE_BOOKING_EMAIL}`}>{SITE_BOOKING_EMAIL}</a>
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </Layout>
  )
}
