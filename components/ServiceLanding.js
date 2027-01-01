import Head from 'next/head'
import Link from 'next/link'
import Layout from './Layout'
import AnswerList from './AnswerList'
import { generateLocalBusinessSchema, generateServiceSchema, SITE_URL } from '../lib/seo'
import {
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '../lib/site'

export default function ServiceLanding({
  path,
  title,
  description,
  heading,
  intro,
  sections,
  answers,
  bookService,
  serviceName,
}) {
  const canonical = `${SITE_URL}${path}`
  const bookHref = `/book?service=${encodeURIComponent(bookService)}`

  return (
    <Layout>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema()) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateServiceSchema({ name: serviceName, description, type: serviceName })),
          }}
        />
      </Head>
      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>{heading}</h1>
            <p>{intro}</p>
            <div className="hero-actions">
              <Link href={bookHref} className="btn btn-primary">Book a private consultation</Link>
              <a href={`tel:${SITE_PHONE_TEL}`} className="btn btn-secondary">Call {SITE_PHONE_DISPLAY}</a>
            </div>
          </div>
        </section>

        {sections.map((section) => (
          <section key={section.heading} className={section.panel ? 'band band-panel' : 'band'}>
            <div className="wrap">
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="lede">{paragraph}</p>
              ))}
            </div>
          </section>
        ))}

        <section className="band">
          <div className="wrap">
            <h2>Questions about this visit</h2>
            <AnswerList items={answers} />
            <p>
              {SITE_ADDRESS_LINE_1}<br />
              {SITE_ADDRESS_LINE_2}
            </p>
          </div>
        </section>
      </main>
    </Layout>
  )
}
