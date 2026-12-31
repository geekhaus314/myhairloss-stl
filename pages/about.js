import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'
import Layout from '../components/Layout'

const approach = [
  {
    title: 'Case-by-Case Assessment',
    desc: "Every client's hair loss is unique. We assess your specific situation, discuss all available options, and create a personalized plan.",
  },
  {
    title: 'Medical Partnerships',
    desc: "We work directly with St. Louis medical professionals to connect you with treatments that are right for you — whether that's medication, transplant surgery, or non-surgical solutions.",
  },
  {
    title: 'Not a Medical Professional',
    desc: 'Brian Ivie is a hair restoration specialist, not a medical doctor. He does not prescribe medication or perform medical procedures. His expertise lies in hair systems, styling, laser therapy, and coordinating your care with qualified physicians.',
  },
]

const expertise = [
  {
    title: 'Custom Molding & Fitting',
    desc: 'Each unit is individually molded to your exact head shape and specifications for perfect comfort and natural appearance.',
  },
  {
    title: 'Color Matching',
    desc: 'Expert color formulation ensures your hair system matches your natural hair perfectly, regardless of shade or tone.',
  },
  {
    title: 'Hairline Design',
    desc: 'Undetectable hairlines are our specialty. We create natural-looking fronts that blend seamlessly with your skin.',
  },
  {
    title: 'Medical-Grade Solutions',
    desc: 'Experience with alopecia, post-surgery, and chemotherapy patients. We understand medical and emotional needs.',
  },
  {
    title: 'Ongoing Maintenance',
    desc: 'Lifetime support includes adjustments, replacements, and care guidance to keep your hair looking perfect.',
  },
  {
    title: 'Physician Partnerships',
    desc: 'Coordinated care with St. Louis medical professionals for comprehensive hair loss treatment.',
  },
]

const values = [
  { title: 'Excellence', desc: 'We never compromise on quality. Every detail matters, from material selection to final fitting.' },
  { title: 'Personalization', desc: 'Your needs are unique. We customize every solution to match your specific requirements and preferences.' },
  { title: 'Confidentiality', desc: 'Your privacy is paramount. All consultations and patient information are handled with complete discretion.' },
  { title: 'Compassion', desc: 'We understand the emotional impact of hair loss. Our approach is always caring and supportive.' },
  { title: 'Innovation', desc: 'We stay current with the latest techniques and materials to deliver cutting-edge solutions.' },
  { title: 'Integrity', desc: 'Transparent communication, honest pricing, and genuine care for your satisfaction.' },
]

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About Brian Ivie | St. Louis Hair Restoration Specialist</title>
        <meta name="description" content="Meet Brian Ivie — a lifetime of hair restoration expertise spanning three generations in St. Louis. Custom hair systems, laser therapy, extensions, and physician partnerships." />
        <link rel="canonical" href={`${SITE_URL}/about`} />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content="About Brian Ivie | Hair Restoration Specialist" />
        <meta property="og:description" content="A lifetime of hair restoration expertise spanning three generations in St. Louis. Custom hair systems, laser therapy, and compassionate care." />
        <meta property="og:url" content={`${SITE_URL}/about`} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Brian Ivie | Hair Restoration Specialist" />
        <meta name="twitter:description" content="A lifetime of hair restoration expertise spanning three generations in St. Louis." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      </Head>

      <main>
        <section className="wrap split-hero">
          <div>
            <p style={{ margin: '0 0 0.75rem', color: 'var(--color-pine)', fontWeight: 600 }}>
              Three Generations of St. Louis Hair Care
            </p>
            <h1>A Lifetime of Hair Restoration Expertise</h1>
            <p className="lede">
              From House of Ivie in 1967 to today — a lifetime of family tradition.
            </p>
          </div>
          <figure className="hero-photo">
            <img src="/images/about-brian.jpg" alt="Brian Ivie" width={1254} height={1254} />
          </figure>
        </section>

        <section className="section" style={{ borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
            <h2>Our Story</h2>
            <div className="lede" style={{ maxWidth: '46rem' }}>
              <p>
                Hair restoration runs in the Ivie family. In 1967, Brian&apos;s parents Billie J. and Brenda Ivie opened <strong>House of Ivie</strong> in Hazelwood, MO — a family-owned business with a barber shop on one side and a hair replacement studio on the other. Brian grew up in that shop alongside his older brothers <strong>BJ</strong> (Billie J. Jr.) and <strong>Barry</strong>, learning the craft from the ground up.
              </p>
              <p>
                After Ivie&apos;s Hair Replacement, Brian opened his own shop carrying on the same dual-service tradition — barbering and hair replacement under one roof. He later moved the business to its current studio location, where he continues to build on the family legacy.
              </p>
              <p>
                Now operating as Brian Ivie Hair &amp; Extensions, every client receives individualized attention, custom solutions, and ongoing support. The philosophy is simple: hair restoration should be seamless, natural, and confidence-restoring — whether you&apos;re seeking custom hair systems, professional styling, or medical-grade wig fitting.
              </p>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
            <h2>Our Approach</h2>
            {approach.map((item) => (
              <article key={item.title} style={{ padding: '1.5rem 0', borderTop: '1px solid var(--color-line)' }}>
                <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                <p className="lede" style={{ marginBottom: 0 }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>Our Expertise</h2>
            {expertise.map((item) => (
              <article key={item.title} style={{ padding: '1.25rem 0', borderTop: '1px solid var(--color-line)' }}>
                <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                <p className="lede" style={{ marginBottom: 0 }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
            <h2>Our Values</h2>
            {values.map((item) => (
              <article key={item.title} style={{ padding: '1.25rem 0', borderTop: '1px solid var(--color-line)' }}>
                <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                <p className="lede" style={{ marginBottom: 0 }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p>
              <Link href="/blog" className="btn btn-ghost">Read Our Hair Loss Research</Link>
            </p>
            <h2>Experience the Difference</h2>
            <p className="lede">Schedule your consultation with Brian Ivie Hair &amp; Extensions today.</p>
            <Link href="/contact" className="btn btn-primary">Book Consultation</Link>
          </div>
        </section>
      </main>
    </Layout>
  )
}
