import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import BrianPortrait from '../components/BrianPortrait'
import FittingPicker from '../components/FittingPicker'
import AnswerList from '../components/AnswerList'
import { generateLocalBusinessSchema, SITE_URL } from '../lib/seo'
import { getAllPosts } from '../lib/posts'
import {
  SITE_ADDRESS_LINE_1,
  SITE_ADDRESS_LINE_2,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  THEATER_CREDIT,
} from '../lib/site'

const ANSWERS = [
  {
    id: 'know',
    question: 'Will anyone know I came in?',
    answer: 'The studio is a private suite, by appointment. You meet with Brian directly.',
  },
  {
    id: 'natural',
    question: 'Will it look natural?',
    answer: 'Brian molds the system, matches color, and cuts the hairline in the suite. The goal is hair that holds up in daylight and at close range.',
  },
  {
    id: 'cost',
    question: 'What does it cost?',
    answer: 'Custom fitting starts at $200. Repairs and ventilation are $50 an hour. Maintenance is listed as a quarterly service. Other work is quoted at the visit.',
  },
  {
    id: 'ready',
    question: 'What if I am not ready to come in?',
    answer: 'You can start with a virtual visit, 20 to 30 minutes by Zoom or phone. Brian reviews photos and talks through options before an in-person visit.',
  },
  {
    id: 'medical',
    question: 'Is this medical care?',
    answer: 'No. Brian is a hair restoration specialist, not a doctor. He does not prescribe medication or perform surgery. If you need medical treatment, he can help you find a physician.',
  },
  {
    id: 'maintenance',
    question: 'What does maintenance involve?',
    answer: 'The shop lists hair system maintenance as a quarterly service: cleaning, re-bonding, and styling. Brian will tell you what your own system needs.',
  },
]

export async function getStaticProps() {
  const posts = getAllPosts()
  const featuredSlugs = ['hair-systems-for-men', 'wigs-vs-extensions-vs-systems', 'low-level-laser-therapy']
  const featured = featuredSlugs
    .map((slug) => posts.find((post) => post.slug === slug))
    .filter(Boolean)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
    }))

  return { props: { featured } }
}

export default function Home({ featured }) {
  return (
    <Layout>
      <Head>
        <title>Brian Ivie Hair and Extensions | Hair systems in St. Louis</title>
        <meta name="description" content="Brian Ivie fits custom hair systems, extensions, and laser therapy in a private suite at the Saint Louis Galleria." />
        <link rel="canonical" href={SITE_URL} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema()) }} />
      </Head>

      <main>
        <section className="wrap playbill">
          <h1>Hair that holds up in daylight.</h1>
          <p className="lede">
            I am Brian Ivie. I fit custom hair systems, extensions, and laser therapy in a private suite at the Saint Louis Galleria.
          </p>
          <div className="hero-actions">
            <Link href="/book" className="btn btn-primary">Book a private consultation</Link>
            <a href={`tel:${SITE_PHONE_TEL}`} className="btn btn-secondary">Call {SITE_PHONE_DISPLAY}</a>
          </div>
          <BrianPortrait priority />
        </section>

        <section className="band band-panel">
          <div className="wrap">
            <h2>{THEATER_CREDIT}</h2>
            <p className="lede">
              Stage hair has to look right under bright lights and from the front row. I bring the same eye to every fitting here.
            </p>
          </div>
        </section>

        <section className="band band-night">
          <div className="wrap">
            <h2>Tell me what you are noticing.</h2>
            <p>Pick the change you see. I will show the services that match, and what the first visit covers.</p>
            <FittingPicker />
            <p>
              Or call <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE_DISPLAY}</a> and we will talk it through.
            </p>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Your first visit takes 30 to 45 minutes.</h2>
            <div className="visit-row">
              <article className="visit-step">
                <h3>Scalp evaluation</h3>
                <p>Brian looks at density, the hairline, and what you want the hair to do in daily life.</p>
              </article>
              <article className="visit-step">
                <h3>Color matching</h3>
                <p>He matches color to the hair you have now, not to a catalog photo.</p>
              </article>
              <article className="visit-step">
                <h3>A plan</h3>
                <p>You leave with a plan for a system, extensions, laser sessions, or a physician referral.</p>
              </article>
            </div>
            <p className="lede">A virtual visit runs 20 to 30 minutes by Zoom or phone.</p>
            <Link href="/book" className="btn btn-primary">Book a private consultation</Link>
          </div>
        </section>

        <section className="band band-panel">
          <div className="wrap">
            <h2>A private suite, by appointment.</h2>
            <p className="lede">
              The studio is Suite 39 at Salons by JC inside the Saint Louis Galleria. You meet with me directly.
            </p>
            <p>
              {SITE_ADDRESS_LINE_1}<br />
              {SITE_ADDRESS_LINE_2}
            </p>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>I grew up in my parents&apos; shop in Hazelwood.</h2>
            <p className="lede">
              My father Billie opened House of Ivie in the family home. He taught me the trade when I was a young teen. My mother Brenda was a big part of the shop. My brothers Barry and BJ worked there with our parents. I later took the shop over. Today the work continues as myhairloss.com.
            </p>
            <Link href="/about" className="btn btn-ghost">Read the family story</Link>
          </div>
        </section>

        <section className="band band-panel">
          <div className="wrap">
            <h2>Prices, up front.</h2>
            <div className="price-list">
              <div>
                <span>Custom hair system fitting</span>
                <strong>Starting at $200</strong>
              </div>
              <div>
                <span>Repairs and ventilation</span>
                <strong>$50 an hour</strong>
              </div>
              <div>
                <span>Hair system maintenance</span>
                <strong>Quarterly service</strong>
              </div>
              <div>
                <span>Hair extensions</span>
                <strong>Custom quote</strong>
              </div>
            </div>
            <Link href="/shop" className="btn btn-secondary">See the shop</Link>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Questions people ask before they call.</h2>
            <AnswerList items={ANSWERS} />
          </div>
        </section>

        <section className="band band-panel">
          <div className="wrap">
            <h2>Read before you decide.</h2>
            {featured.map((post) => (
              <article key={post.slug} className="service-block">
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Come in, sit down, and we will look at it together.</h2>
            <div className="hero-actions">
              <Link href="/book" className="btn btn-primary">Book a private consultation</Link>
              <a href={`tel:${SITE_PHONE_TEL}`} className="btn btn-secondary">Call {SITE_PHONE_DISPLAY}</a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}
