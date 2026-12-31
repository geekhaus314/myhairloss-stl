import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import MediaSlot from '../components/MediaSlot'
import { generateLocalBusinessSchema, SITE_URL } from '../lib/seo'
import {
  SERVICES,
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '../lib/site'

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>Brian Ivie Hair & Extensions | Hair Restoration St. Louis</title>
        <meta name="description" content="Premier hair restoration in St. Louis. Custom hair systems, laser therapy, extensions." />
        <link rel="canonical" href={SITE_URL} />
        <meta name="geo.region" content="US-MO" />
        <meta name="geo.placename" content="Richmond Heights, MO" />
        <meta name="geo.position" content="38.6350;-90.3473" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema()) }} />
      </Head>

      <main>
        <section className="wrap split-hero">
          <div>
            <h1>Mastery in Every Strand.</h1>
            <p className="lede">
              Executive restoration for the modern professional. Custom molded systems, clinical laser therapy, and premium artistry.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
              <Link href="/book" className="btn btn-primary">Book Consultation</Link>
              <Link href="/services" className="btn btn-secondary">Explore Services</Link>
            </div>
          </div>
          <MediaSlot name="home-hero" />
        </section>

        <section className="section band-paper" style={{ borderTop: '1px solid var(--rule)' }}>
          <div className="wrap">
            <h2>Private &amp; Confidential.</h2>
            <p className="lede" style={{ maxWidth: '42rem' }}>
              Brian operates out of his own private salon suite at 1194 St Louis Galleria St, Suite 39 at the St. Louis Galleria. Discretion is paramount—our studio is a sanctuary for elite-level care.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <strong>Private Studio</strong><br />
              {SITE_ADDRESS_LINE_1}<br />
              {SITE_ADDRESS_LINE_2}<br />
              <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
            </p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Our Services</h2>
            <p className="lede" style={{ maxWidth: '40rem' }}>
              Comprehensive restoration solutions tailored for the modern professional. From custom systems to clinical technology.
            </p>
            {SERVICES.map((service) => (
              <article key={service.id} className="service-row">
                <MediaSlot name={`home-service-${service.id}`} />
                <div>
                  <p style={{ margin: '0 0 0.5rem', color: 'var(--accent-pine)', fontWeight: 600 }}>{service.subtitle}</p>
                  <h3 style={{ marginTop: 0 }}>{service.title}</h3>
                  <p className="lede">{service.desc}</p>
                  <Link href={`/services#${service.id}`} className="btn btn-ghost">Explore Services</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  )
}
