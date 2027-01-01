import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import BrianPortrait from '../components/BrianPortrait'
import AnswerList from '../components/AnswerList'
import { SITE_URL } from '../lib/seo'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '../lib/site'

const NOTES = [
  {
    id: 'doctor',
    question: 'Are you a doctor?',
    answer: 'No. I am a hair restoration specialist. I do not prescribe medication or perform surgery. I fit hair systems, cut and style hair, offer laser sessions, and can help you find a physician.',
  },
  {
    id: 'visit',
    question: 'Who will I meet?',
    answer: 'You meet with me in the private suite. The first in-person visit is 30 to 45 minutes.',
  },
]

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About Brian Ivie | Hair restoration in St. Louis</title>
        <meta name="description" content="Brian Ivie fits hair systems and extensions in a private suite at the Saint Louis Galleria. He learned the trade in his parents shop in Hazelwood." />
        <link rel="canonical" href={`${SITE_URL}/about`} />
      </Head>
      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>I learned this work in my parents shop.</h1>
            <p>
              I am Brian Ivie. I fit hair in a private suite at the Saint Louis Galleria, and I still work the way I was taught: one person, one fitting, in the chair.
            </p>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <BrianPortrait caption="Brian Ivie" />
          </div>
        </section>

        <section className="band band-panel">
          <div className="wrap">
            <h2>House of Ivie was a family shop.</h2>
            <p className="lede">
              My father Billie Ivie opened House of Ivie in his own home in Hazelwood. He taught me the trade when I was a young teen. My mother Brenda was a big part of the shop, with the kind of tough love that kept the work honest. My brothers Barry and BJ worked there with our parents for years. Both of my parents were humble, hardworking people.
            </p>
            <p className="lede">
              I took the shop over and the name became Ivie&apos;s Hair Replacement. Today the business is myhairloss.com. I still fit hair systems, extensions, and laser sessions myself.
            </p>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>What I will and will not do.</h2>
            <AnswerList items={NOTES} />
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
