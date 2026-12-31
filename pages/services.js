import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL } from '../lib/seo'
import { SERVICES } from '../lib/site'
import Layout from '../components/Layout'
import ScrollSpy from '../components/ScrollSpy'
import ServiceInspector from '../components/ServiceInspector'

const SERVICE_SECTIONS = [
  { id: 'inspector', label: 'Services' },
  { id: 'details', label: 'Details' },
  { id: 'repairs', label: 'Repairs' },
]

export default function Services() {
  return (
    <Layout>
      <Head>
        <title>Hair Restoration Services | Brian Ivie Hair &amp; Extensions — St. Louis</title>
        <meta name="description" content="Custom hair systems, laser therapy, extensions, and transplant consultations. St. Louis's premier hair restoration services by Brian Ivie." />
        <link rel="canonical" href={`${SITE_URL}/services`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Hair Restoration Services | Brian Ivie Hair & Extensions" />
        <meta property="og:description" content="Custom hair systems, laser therapy, extensions, and transplant consultations in St. Louis." />
        <meta property="og:url" content={`${SITE_URL}/services`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hair Restoration Services | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Custom hair systems, laser therapy, extensions, and transplant consultations in St. Louis." />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Our Services</h1>
            <p>
              Comprehensive restoration solutions tailored for the modern professional. From custom systems to clinical technology.
            </p>
          </div>
        </section>

        <div className="wrap page-shell section-tight">
          <ScrollSpy items={SERVICE_SECTIONS} />
          <div>
            <section id="inspector">
              <h2 id="services-inspector-heading">Our Services</h2>
              <ServiceInspector services={SERVICES} headingId="services-inspector-heading" />
            </section>

            <section id="details" className="section">
              {SERVICES.map((service) => (
                <article key={service.id} id={service.id} className="service-row">
                  <div>
                    <p className="inspector-kicker">{service.subtitle}</p>
                    <h2 style={{ marginTop: 0 }}>{service.title}</h2>
                    <p className="lede">{service.desc}</p>
                    <ul className="feature-list">
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <Link href="/book" className="btn btn-primary">Book Consultation</Link>
                  </div>
                </article>
              ))}
            </section>
          </div>
        </div>

        <section id="repairs" className="section band-stone" style={{ borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap-narrow">
            <h2>Need a Custom Repair?</h2>
            <p className="lede">
              We offer expert hair ventilation and system repairs at $50/hour. Restore your system to its original glory.
            </p>
            <p className="price">$50/hour</p>
            <Link href="/book" className="btn btn-secondary">Inquire About Repairs</Link>
          </div>
        </section>
      </main>
    </Layout>
  )
}
