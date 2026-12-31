import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'
import Layout from '../components/Layout'

const benefits = [
  'Comprehensive patient care',
  'Improved patient satisfaction',
  'Increased patient retention',
  'Referral revenue opportunities',
  'Practice differentiation',
  'Better treatment outcomes',
  'Coordinated patient care',
]

const models = [
  {
    title: 'Basic Referral',
    desc: 'Refer patients to Brian Ivie Hair & Extensions. We provide exceptional service; patients return to you with improved outcomes.',
    features: ['No formal agreement', 'Mutual benefit through patient satisfaction', 'Direct referral link'],
  },
  {
    title: 'Preferred Provider',
    desc: 'Formal partnership with dedicated support, priority scheduling, and referral commission.',
    features: ['Referral commission (15-25%)', 'Dedicated support', 'Priority patient scheduling', 'Joint marketing materials'],
  },
  {
    title: 'Clinical Collaboration',
    desc: 'Full integration with shared patient data, outcome tracking, and co-marketing.',
    features: ['Bi-directional referrals', 'Outcome tracking', 'Joint webinars', 'Published case studies'],
  },
]

const reasons = [
  { title: '15+ Years Experience', desc: 'Expert in hair replacement, restoration, and custom solutions.' },
  { title: '100% Custom Solutions', desc: 'Every unit individually molded and perfected for each patient.' },
  { title: 'Medical-Grade Quality', desc: 'Professional standards, HIPAA compliance, and clinical expertise.' },
  { title: 'Patient-Focused', desc: 'Compassionate care with focus on patient satisfaction and outcomes.' },
  { title: 'Reliable Partner', desc: 'Consistent, professional service your patients can trust.' },
  { title: 'St. Louis Based', desc: 'Local partner serving your community.' },
]

export default function Physicians() {
  return (
    <Layout>
      <Head>
        <title>Physician Partnership Program | Brian Ivie Hair &amp; Extensions — St. Louis</title>
        <meta name="description" content="Partner with Brian Ivie Hair & Extensions for comprehensive hair loss care. Physician referral program for St. Louis dermatologists and medical professionals." />
        <link rel="canonical" href={`${SITE_URL}/physicians`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Physician Partnership Program | Brian Ivie Hair & Extensions" />
        <meta property="og:description" content="Partner for comprehensive hair loss care. Physician referral program for St. Louis medical professionals." />
        <meta property="og:url" content={`${SITE_URL}/physicians`} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Physician Partnership Program | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Partner for comprehensive hair loss care. Referral program for St. Louis physicians." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Physician Partnership Program</h1>
            <p>
              Expand your hair loss treatment offerings with a trusted partner. Offer your patients comprehensive care—medical treatment + aesthetic restoration.
            </p>
          </div>
        </section>

        <section className="section-tight">
          <div className="wrap-narrow">
            <h2>The Challenge</h2>
            <p className="lede">
              Hair loss patients seeking medical treatment face a critical gap. While finasteride, minoxidil, microneedling, and other clinical treatments address the underlying biology, they often take months to show results. Patients become frustrated waiting and seek alternative solutions independently.
            </p>
            <p className="lede">
              <strong>The Result:</strong> Patients find low-quality providers, lose confidence in your treatment plan, and you lose touch with them during a critical period.
            </p>
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
            <h2>The Solution</h2>
            <p className="lede">
              <strong>Brian Ivie Hair &amp; Extensions</strong> bridges this gap by offering custom hair systems, professional styling, and medical-grade wig fitting. By partnering with us, you can refer patients to a trusted specialist who complements—not competes with—your medical treatment.
            </p>
            <p className="lede">
              Your patients receive immediate confidence restoration while medical treatments work. They stay engaged, satisfied, and loyal. And they return to you with better outcomes.
            </p>
            <h3>Partnership Benefits</h3>
            <ul className="feature-list">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Partnership Models</h2>
            {models.map((model) => (
              <article key={model.title} style={{ padding: '1.5rem 0', borderTop: '1px solid var(--color-line)' }}>
                <h3 style={{ marginTop: 0 }}>{model.title}</h3>
                <p className="lede">{model.desc}</p>
                <ul className="feature-list">
                  {model.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
            <h2>Why Partner with Brian Ivie Hair &amp; Extensions</h2>
            {reasons.map((item) => (
              <article key={item.title} style={{ padding: '1.15rem 0', borderTop: '1px solid var(--color-line)' }}>
                <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                <p className="lede" style={{ marginBottom: 0 }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="wrap-narrow">
            <h2>Ready to Expand Your Treatment Offerings?</h2>
            <p className="lede">
              Let&apos;s discuss how a partnership with Brian Ivie Hair &amp; Extensions can benefit your practice and patients.
            </p>
            <Link href="/contact" className="btn btn-primary">Schedule Consultation</Link>
          </div>
        </section>
      </main>
    </Layout>
  )
}
