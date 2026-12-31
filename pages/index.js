import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import BrianPortrait from '../components/BrianPortrait'
import ScrollSpy from '../components/ScrollSpy'
import ServiceInspector from '../components/ServiceInspector'
import { generateLocalBusinessSchema, SITE_URL } from '../lib/seo'
import {
  SERVICES,
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '../lib/site'

const HOME_SECTIONS = [
  { id: 'studio', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'visit', label: 'Visit' },
]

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
            <div className="hero-actions">
              <Link href="/book" className="btn btn-primary">Book Consultation</Link>
              <Link href="/services" className="btn btn-secondary">Explore Services</Link>
            </div>
          </div>
          <BrianPortrait priority />
        </section>

        <div className="wrap page-shell">
          <ScrollSpy items={HOME_SECTIONS} />
          <div>
            <section id="studio" className="section band-paper" style={{ borderTop: '1px solid var(--rule)' }}>
              <h2>Private &amp; Confidential.</h2>
              <p className="lede">
                Brian operates out of his own private salon suite at 1194 St Louis Galleria St, Suite 39 at the St. Louis Galleria. Discretion is paramount—our studio is a sanctuary for elite-level care.
              </p>
            </section>

            <section id="services" className="section">
              <h2 id="home-services-heading">Our Services</h2>
              <p className="lede">
                Comprehensive restoration solutions tailored for the modern professional. From custom systems to clinical technology.
              </p>
              <ServiceInspector services={SERVICES} headingId="home-services-heading" />
            </section>
          </div>
        </div>

        <section id="visit" className="section band-ink">
          <div className="wrap studio-grid">
            <div>
              <h2>Private Studio</h2>
              <p className="lede">
                {SITE_ADDRESS_LINE_1}<br />
                {SITE_ADDRESS_LINE_2}
              </p>
              <p>
                <a href={`tel:${SITE_PHONE_TEL}`} className="btn btn-secondary" style={{ borderColor: 'var(--ink-on-dark)', color: 'var(--ink-on-dark)' }}>
                  {SITE_PHONE_DISPLAY}
                </a>
              </p>
            </div>
            <dl className="studio-facts">
              <div>
                <dt className="data">Phone</dt>
                <dd className="data">
                  <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div>
                <dt className="data">Address</dt>
                <dd className="data">
                  {SITE_ADDRESS_LINE_1}<br />
                  {SITE_ADDRESS_LINE_2}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
    </Layout>
  )
}
