import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL } from '../lib/seo'
import Layout from '../components/Layout'
import Accordion from '../components/Accordion'
import ScrollSpy from '../components/ScrollSpy'

const protocol = [
  { id: 'consult', title: 'Consultation', desc: 'We assess your hair density and determine if you are a candidate for laser therapy.' },
  { id: 'plan', title: 'Session Plan', desc: 'A custom schedule is created, typically involving 20-30 minute sessions.' },
  { id: 'monitor', title: 'Monitoring', desc: 'We track your progress over 3-6 months to ensure optimal results.' },
]

const science = [
  {
    id: 'photobiomodulation',
    title: 'Photobiomodulation',
    desc: 'Laser therapy works through a process called photobiomodulation. The laser light is absorbed by the cells in your hair follicles, stimulating ATP production and cellular activity. This revitalizes dormant follicles and extends the growth phase of your hair cycle.',
  },
  {
    id: 'blood-flow',
    title: 'Increased Blood Flow',
    desc: 'The laser energy increases microcirculation to the scalp, ensuring your follicles receive the oxygen and nutrients they need to thrive.',
  },
  {
    id: 'follicle',
    title: 'Follicle Revitalization',
    desc: 'By stimulating the mitochondria within the hair cells, laser therapy can actually reverse the miniaturization process of the hair follicle.',
  },
]

const LASER_SECTIONS = [
  { id: 'science', label: 'Science' },
  { id: 'protocol', label: 'Protocol' },
  { id: 'post-op', label: 'Post-transplant' },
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
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Laser Hair Therapy | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Clinical-grade LLLT for hair growth stimulation and follicle revitalization." />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Laser Hair Therapy</h1>
            <p>
              The non-invasive gold standard for hair density and follicle revitalization.
            </p>
          </div>
        </section>

        <div className="wrap page-shell section-tight">
          <ScrollSpy items={LASER_SECTIONS} />
          <div>
            <section id="science">
              <h2 id="laser-science-heading">The Science of LLLT</h2>
              <Accordion items={science} labelledBy="laser-science-heading" />
            </section>

            <section id="protocol" className="section band-paper">
              <h2 id="laser-protocol-heading">The Treatment Protocol</h2>
              <Accordion items={protocol} labelledBy="laser-protocol-heading" />
            </section>

            <section id="post-op" className="section">
              <h2>Post-Transplant Excellence</h2>
              <p className="lede">
                We use laser hair therapy to help after transplants to get more hairs to grow and generate thick, healthy hair in the anagen phase.
              </p>
              <Link href="/book" className="btn btn-primary">Book Laser Consultation</Link>
            </section>
          </div>
        </div>
      </main>
    </Layout>
  )
}
