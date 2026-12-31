import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'
import { SERVICES } from '../lib/site'
import Layout from '../components/Layout'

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
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hair Restoration Services | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Custom hair systems, laser therapy, extensions, and transplant consultations in St. Louis." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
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

        <section className="section-tight">
          <div className="wrap">
            {SERVICES.map((service, index) => (
              <article key={service.id} id={service.id} className={`service-row${index % 2 === 1 ? ' reverse' : ''}`}>
                <div className="service-media">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={service.imageWidth}
                    height={service.imageHeight}
                  />
                </div>
                <div>
                  <p style={{ margin: '0 0 0.5rem', color: 'var(--color-pine)', fontWeight: 600 }}>{service.subtitle}</p>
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
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap-narrow">
            <h2>Need a Custom Repair?</h2>
            <p className="lede">
              We offer expert hair ventilation and system repairs at $50/hour. Restore your system to its original glory.
            </p>
            <Link href="/book" className="btn btn-secondary">Inquire About Repairs</Link>
          </div>
        </section>
      </main>
    </Layout>
  )
}
