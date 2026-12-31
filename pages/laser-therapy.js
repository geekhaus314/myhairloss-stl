import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'
import Layout from '../components/Layout'

const protocol = [
  { step: '01', title: 'Consultation', desc: 'We assess your hair density and determine if you are a candidate for laser therapy.' },
  { step: '02', title: 'Session Plan', desc: 'A custom schedule is created, typically involving 20-30 minute sessions.' },
  { step: '03', title: 'Monitoring', desc: 'We track your progress over 3-6 months to ensure optimal results.' },
]

export default function LaserTherapy() {
  return (
    <Layout>
      <Head>
        <title>Laser Hair Therapy | Brian Ivie Hair &amp; Extensions — St. Louis</title>
        <meta name="description" content="Clinical-grade low-level laser therapy (LLLT) for hair growth stimulation and follicle revitalization. Essential post-transplant care in St. Louis." />
        <link rel="canonical" href={`${SITE_URL}/laser-therapy`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Laser Hair Therapy | Brian Ivie Hair & Extensions" />
        <meta property="og:description" content="Clinical-grade LLLT for hair growth stimulation and follicle revitalization in St. Louis." />
        <meta property="og:url" content={`${SITE_URL}/laser-therapy`} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Laser Hair Therapy | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Clinical-grade LLLT for hair growth stimulation and follicle revitalization." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      </Head>

      <main>
        <section className="wrap split-hero">
          <div>
            <h1>Laser Hair Therapy</h1>
            <p className="lede">
              The non-invasive gold standard for hair density and follicle revitalization.
            </p>
          </div>
          <figure className="hero-photo">
            <img
              src="/images/laser-therapy.jpg"
              alt="iRestore laser therapy helmet"
              width={1500}
              height={1500}
            />
          </figure>
        </section>

        <section className="section" style={{ borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap-narrow">
            <h2>The Science of LLLT</h2>
            <h3>Photobiomodulation</h3>
            <p className="lede">
              Laser therapy works through a process called photobiomodulation. The laser light is absorbed by the cells in your hair follicles, stimulating ATP production and cellular activity. This revitalizes dormant follicles and extends the growth phase of your hair cycle.
            </p>
            <h3>Increased Blood Flow</h3>
            <p className="lede">
              The laser energy increases microcirculation to the scalp, ensuring your follicles receive the oxygen and nutrients they need to thrive.
            </p>
            <h3>Follicle Revitalization</h3>
            <p className="lede">
              By stimulating the mitochondria within the hair cells, laser therapy can actually reverse the miniaturization process of the hair follicle.
            </p>
          </div>
        </section>

        <section className="section" style={{ background: 'var(--color-paper-raised)', borderTop: '1px solid var(--color-line)' }}>
          <div className="wrap">
            <h2>The Treatment Protocol</h2>
            {protocol.map((item) => (
              <article key={item.step} style={{ padding: '1.25rem 0', borderTop: '1px solid var(--color-line)' }}>
                <p style={{ margin: 0, color: 'var(--color-pine)', fontWeight: 600 }}>{item.step}</p>
                <h3>{item.title}</h3>
                <p className="lede" style={{ marginBottom: 0 }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="wrap-narrow">
            <h2>Post-Transplant Excellence</h2>
            <p className="lede">
              We use laser hair therapy to help after transplants to get more hairs to grow and generate thick, healthy hair in the anagen phase.
            </p>
            <Link href="/book" className="btn btn-primary">Book Laser Consultation</Link>
          </div>
        </section>
      </main>
    </Layout>
  )
}
