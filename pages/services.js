import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import AnswerList from '../components/AnswerList'
import { SITE_URL } from '../lib/seo'
import { SERVICE_LANDING_PAGES, SERVICES, SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '../lib/site'

export default function Services() {
  return (
    <Layout>
      <Head>
        <title>Hair Services in St. Louis | Brian Ivie Hair and Extensions</title>
        <meta name="description" content="Hair systems, laser therapy, extensions, and transplant consultations with Brian Ivie at the Saint Louis Galleria." />
        <link rel="canonical" href={`${SITE_URL}/services`} />
      </Head>
      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>What I fit, and what the visit covers.</h1>
            <p>Hair systems, laser sessions, extensions, and transplant referrals. Each one starts with a private consultation.</p>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            {SERVICES.map((service) => (
              <article key={service.id} id={service.id} className="service-block">
                <h2>{service.title}</h2>
                <p className="lede">{service.desc}</p>
                <ul className="feature-list">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="hero-actions">
                  <Link href={`/book?service=${encodeURIComponent(service.bookService)}`} className="btn btn-primary">
                    Book a private consultation
                  </Link>
                  <Link href={service.href} className="btn btn-ghost">Read more</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="band band-panel">
          <div className="wrap">
            <h2>Local pages for each service</h2>
            <ul>
              {SERVICE_LANDING_PAGES.map((page) => (
                <li key={page.href}>
                  <Link href={page.href}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Repairs and ventilation are $50 an hour.</h2>
            <p className="lede">Bring the system in. I will look at the base, the hair, and what can be repaired.</p>
            <AnswerList
              items={[
                {
                  id: 'repair',
                  question: 'Do I need an appointment for a repair?',
                  answer: 'Yes. The suite is by appointment. Call or book, and say the visit is for a repair.',
                },
                {
                  id: 'call',
                  question: 'Can I ask about a repair by phone?',
                  answer: `Yes. Call ${SITE_PHONE_DISPLAY}.`,
                },
              ]}
            />
            <a href={`tel:${SITE_PHONE_TEL}`} className="btn btn-secondary">Call {SITE_PHONE_DISPLAY}</a>
          </div>
        </section>
      </main>
    </Layout>
  )
}
