import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Zap, Scissors, Users, ArrowRight, Menu, X, CreditCard, Star, Phone } from 'lucide-react'
import { generateLocalBusinessSchema, generateFAQSchema, SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'
import { getAllPosts } from '../lib/posts'
import PostCard from '../components/blog/PostCard'

export async function getStaticProps() {
  const featuredPosts = getAllPosts().slice(0, 3)
  return { props: { featuredPosts } }
}

export default function Home({ featuredPosts }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);

  const faqs = [
    { question: 'How discreet is the consultation process?', answer: 'Completely. Brian operates from a private studio in the Greater St. Louis Area. Your information and visit remain strictly confidential — no walk-in traffic, no shared waiting rooms, and never any unsolicited contact.' },
    { question: 'How much does a custom hair system cost?', answer: 'Custom systems range from $1,500 to $3,500 depending on hair quality, base construction, and density. Stock systems start at $279. Every client receives a detailed quote before any work begins — no surprises, ever.' },
    { question: 'Can you cut and style a system I already own?', answer: 'Yes. We cut and style ANY hair system, regardless of where it was purchased. Ventilation repairs, color blending, and density restoration start at $50/hour.' },
    { question: 'Is laser therapy covered by insurance?', answer: 'LLLT is not typically covered by insurance, but it is a one-time, non-invasive investment with no ongoing subscription. Most clients see measurable improvement within 4–6 months of protocol sessions.' },
    { question: 'Do you work with transplant patients?', answer: 'Extensively. We coordinate with top St. Louis surgeons and provide essential pre- and post-transplant care — including laser therapy, system fitting for the donor recovery period, and styling.' },
    { question: 'How do I get started?', answer: 'Book a private consultation online or call (314) 776-8990. We will assess your goals, walk you through every option, and build a plan tailored to you.' },
  ]

  const services = [
    { 
      title: 'Hair Replacement', 
      icon: <ShieldCheck className="w-6 h-6" />,
      desc: 'Custom molded systems, perfected for each customer\'s color and fit. Indistinguishable from natural growth.', 
      link: '/services' 
    },
    { 
      title: 'Laser Hair Therapy', 
      icon: <Zap className="w-6 h-6" />,
      desc: 'Clinical-grade LLLT to stimulate growth, thicken hair, and revitalize follicles. Essential post-op care.', 
      link: '/laser-therapy' 
    },
    { 
      title: 'Hair Extensions', 
      icon: <Scissors className="w-6 h-6" />,
      desc: 'Premium extensions for length, volume, and color. Expertly applied for a seamless, natural blend.', 
      link: '/services' 
    },
    { 
      title: 'Transplant Consultations', 
      icon: <Users className="w-6 h-6" />,
      desc: 'Professional coordination with top STL surgeons. We manage your journey and recovery.', 
      link: '/services' 
    }
  ];

  const products = [
    { name: 'Professional Tapes', desc: 'Ultra-hold adhesives for secure system placement.' },
    { name: 'Liquid Adhesives', desc: 'Medical-grade bonding for active lifestyles.' },
    { name: 'Specialty Shampoos', desc: 'Formulated for hair systems and extensions.' },
    { name: 'Conditioners & Serums', desc: 'Essential care for maintaining hair longevity.' }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="bg-[#fdfdfb]">
      <Head>
        <title>Brian Ivie Hair &amp; Extensions | Hair Restoration in the Greater St. Louis Area</title>
        <meta name="description" content="Premier hair restoration in the Greater St. Louis Area. Custom hair systems, laser therapy, extensions, and transplant consultations by Brian Ivie — 15+ years of expertise. Private studio serving the St. Louis metro." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="canonical" href={SITE_URL} />

        {/* Geo Meta for Local SEO */}
        <meta name="geo.region" content="US-MO" />
        <meta name="geo.placename" content="Greater St. Louis Area" />
        <meta name="geo.position" content="38.7209;-90.3868" />
        <meta name="ICBM" content="38.7209, -90.3868" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Brian Ivie Hair & Extensions | Hair Restoration St. Louis & St. Charles MO" />
        <meta property="og:description" content="Premier hair restoration in the Greater St. Louis Area. Custom hair systems, laser therapy, extensions, and transplant consultations." />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content="Brian Ivie Hair & Extensions" />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Brian Ivie Hair & Extensions | Hair Restoration St. Louis & St. Charles MO" />
        <meta name="twitter:description" content="Premier hair restoration in the Greater St. Louis Area. Custom hair systems, laser therapy, extensions, and transplant consultations." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />

        {/* Local Business Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema()) }}
        />

        {/* FAQ Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }}
        />
      </Head>

      {/* Top Branding Emphasis */}
      <motion.div 
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        className="bg-[#0a0a0a] text-[#c5a059] py-3 text-center"
      >
        <Link href="/" className="text-lg md:text-2xl font-black tracking-[0.4em] uppercase hover:text-white transition-colors">MYHAIRLOSS.COM</Link>
      </motion.div>

      <header className="glass-nav px-6 py-8 flex justify-between items-center">
        <Link href="/" className="flex flex-col group">
          <span className="text-xs font-serif italic text-[#c5a059] tracking-widest uppercase">Executive Hair Restoration</span>
          <h1 className="text-xl md:text-3xl font-bold tracking-tighter text-[#1a1a1a] leading-none">
            BRIAN IVIE <span className="font-light text-[#c5a059]">HAIR &amp; EXTENSIONS</span>
          </h1>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-10">
          <Link href="#services" className="nav-link">Services</Link>
          <Link href="/laser-therapy" className="nav-link">Laser Therapy</Link>
          <Link href="/shop" className="nav-link">Shop</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/blog" className="nav-link">Blog</Link>
          <Link href="/book" className="btn-primary">Book Session</Link>
        </nav>

        <button onClick={() => setMenuOpen(true)} className="lg:hidden">
          <Menu className="w-8 h-8 text-[#1a1a1a]" />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col p-12"
          >
            <button onClick={() => setMenuOpen(false)} className="self-end mb-12">
              <X className="w-10 h-10 text-[#c5a059]" />
            </button>
            <div className="flex flex-col gap-8">
              <Link href="#services" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white hover:text-[#c5a059]">Services</Link>
              <Link href="/laser-therapy" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white hover:text-[#c5a059]">Laser Therapy</Link>
              <Link href="/shop" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white hover:text-[#c5a059]">Shop</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white hover:text-[#c5a059]">About</Link>
              <Link href="/blog" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white hover:text-[#c5a059]">Blog</Link>
              <Link href="/book" onClick={() => setMenuOpen(false)} className="btn-primary mt-8 text-center">Book Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center bg-[#0a0a0a] overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80')] bg-cover bg-center"
          />
          <div className="container mx-auto relative z-10 px-6">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-[#c5a059] text-sm uppercase tracking-[0.5em] mb-6 font-bold">Elite Hair Restoration Specialist</h2>
                <h1 className="text-white text-6xl md:text-9xl font-bold mb-10 leading-[0.9] tracking-tighter">
                  Mastery in <br/><span className="italic font-serif font-light text-[#c5a059]">Every Strand.</span>
                </h1>
                <p className="text-white/60 text-lg md:text-2xl max-w-2xl mb-12 leading-relaxed font-normal">
                  Executive restoration for the modern professional. Custom molded systems, clinical laser therapy, and premium artistry.
                </p>
                <div className="flex flex-col sm:flex-row gap-8">
                  <Link href="/book" className="btn-primary bg-[#c5a059] text-[#0a0a0a] hover:bg-white border-none">Book Consultation</Link>
                  <Link href="#services" className="btn-outline border-white/20 text-white hover:bg-white hover:text-[#0a0a0a]">Explore Services</Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Private Studio Section */}
        <section className="section-padding bg-white overflow-hidden">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2"
              >
                <h2 className="text-[#c5a059] text-sm uppercase tracking-[0.4em] mb-6 font-bold">Total Discretion</h2>
                <h2 className="text-5xl md:text-7xl mb-8 leading-[1.1] font-bold tracking-tighter">Private & <br/><span className="italic font-serif font-light text-[#c5a059]">Confidential.</span></h2>
                <p className="text-xl text-gray-500 mb-10 leading-relaxed font-normal">
                  Brian operates out of his own private salon in the Greater St. Louis Area. We understand that discretion is paramount—our studio is a sanctuary for those who value privacy while receiving elite-level care.
                </p>
                <div className="bg-[#fdfdfb] p-10 border border-gray-100 card-shadow">
                  <div className="flex items-start gap-6">
                    <div className="p-4 bg-[#0a0a0a] text-[#c5a059]">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0a0a0a] mb-2 uppercase tracking-widest">Private Studio</p>
                      <p className="text-xl font-serif text-gray-800">Private studio in the Greater St. Louis Area<br/>Serving the St. Louis metro</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 rounded-lg border border-gray-100 card-shadow bg-[#fdfdfb] px-8 py-6">
                  <p className="text-[11px] text-gray-400 font-sans">St. Louis &bull; St. Charles &bull; Chesterfield &bull; Florissant</p>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2 relative"
              >
                <div className="aspect-[4/5] bg-gray-100 relative overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale contrast-125"></div>
                  <div className="absolute inset-0 bg-[#0a0a0a]/20"></div>
                </div>
                <div className="absolute -bottom-10 -left-10 bg-[#c5a059] p-12 hidden md:block">
                  <p className="text-white text-4xl font-serif italic">15+</p>
                  <p className="text-white/80 text-[10px] uppercase tracking-widest font-bold">Years of Mastery</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* The Big 4 Services */}
        <section id="services" className="section-padding bg-[#fdfdfb]">
          <div className="container mx-auto">
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16"
            >
              {services.map((s, i) => (
                <motion.div key={i} variants={item} className="group">
                  <div className="w-16 h-16 bg-[#0a0a0a] text-[#c5a059] flex items-center justify-center mb-8 group-hover:bg-[#c5a059] group-hover:text-[#0a0a0a] transition-all duration-500">
                    {s.icon}
                  </div>
                  <h3 className="text-3xl mb-6 font-bold tracking-tight">{s.title}</h3>
                  <p className="text-gray-500 leading-relaxed mb-8 font-normal">{s.desc}</p>
                  <Link href={s.link} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c5a059] hover:text-[#0a0a0a] transition-colors">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Laser Focus Section */}
        <section className="bg-[#0a0a0a] text-white overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 p-12 md:p-32 flex flex-col justify-center"
            >
              <h2 className="text-[#c5a059] text-sm uppercase tracking-[0.5em] mb-8 font-bold">Clinical Technology</h2>
              <h2 className="text-6xl md:text-8xl mb-10 leading-[0.9] font-bold tracking-tighter">Laser Hair <br/><span className="italic font-serif font-light text-[#c5a059]">Therapy.</span></h2>
              <p className="text-white/60 text-xl mb-12 leading-relaxed font-normal">
                The non-invasive gold standard. We utilize clinical-grade LLLT to stimulate follicle revitalization and maximize post-transplant density.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                {['ATP Stimulation', 'Scalp Microcirculation', 'Follicle Reversal', 'Post-Op Essential'].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-[#c5a059] rounded-full"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-white/80">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/laser-therapy" className="btn-primary bg-[#c5a059] text-[#0a0a0a] self-start border-none">View Clinical Protocol</Link>
            </motion.div>
            <div className="lg:w-1/2 bg-[url('/images/laser-therapy.jpg')] bg-cover bg-center min-h-[600px] grayscale opacity-50"></div>
          </div>
        </section>

        {/* Surprise Service: Repairs */}
        <section className="section-padding bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row items-center gap-24">
              <div className="md:w-1/2">
                <div className="relative">
                  <div className="aspect-[4/5] bg-gray-100 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80" className="w-full h-full object-cover grayscale" alt="Hair Repair" />
                  </div>
                  <div className="absolute -top-10 -right-10 bg-[#0a0a0a] p-12 text-center">
                    <p className="text-[#c5a059] text-5xl font-serif italic">$50</p>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Per Hour</p>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2">
                <h2 className="text-[#c5a059] text-sm uppercase tracking-[0.4em] mb-6 font-bold">Specialized Artistry</h2>
                <h2 className="text-5xl md:text-7xl mb-8 leading-[1.1] font-bold tracking-tighter">Hair Ventilation <br/>& Repairs.</h2>
                <p className="text-xl text-gray-500 mb-10 leading-relaxed font-normal">
                  A unique, master-level service for system repairs and ventilation. We fill in bald spots and restore your system's original density with surgical precision.
                </p>
                <Link href="/book" className="btn-outline">Schedule Repair Session</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Product Suite */}
        <section id="products" className="section-padding bg-[#fdfdfb]">
          <div className="container mx-auto">
            <div className="text-center mb-24">
              <h2 className="text-sm uppercase tracking-[0.5em] text-[#c5a059] mb-6 font-bold">Professional Supply</h2>
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">The Product Suite.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {products.map((p, i) => (
                <div key={i} className="bg-white p-12 border border-gray-100 hover:border-[#c5a059] transition-all duration-500 group">
                  <h4 className="text-2xl mb-4 font-bold group-hover:text-[#c5a059] transition-colors">{p.name}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-normal">{p.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-24 p-16 bg-[#0a0a0a] text-white text-center relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl md:text-4xl font-serif italic text-[#c5a059] mb-6">"We cut and style ANY hair system."</h3>
                <p className="text-white/40 text-sm uppercase tracking-[0.3em] font-bold">Regardless of where it was purchased.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section-padding bg-[#0a0a0a] text-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-20">
              <h2 className="text-sm uppercase tracking-[0.5em] text-[#c5a059] mb-6 font-bold">Client Stories</h2>
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">Trusted in <span className="italic font-serif font-light text-[#c5a059]">St. Louis.</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { quote: 'After my transplant, Brian rebuilt my hairline to the point where no one believes I had surgery. The laser protocol accelerated everything.', name: 'J.M.', detail: 'Transplant client — Clayton, MO' },
                { quote: 'I was skeptical for 10 years. One session with a custom system and I walked out looking like myself at 25. Life-changing discretion.', name: 'R.T.', detail: 'Hair system client — St. Charles, MO' },
                { quote: 'Brian cuts and styles my unit from another vendor better than anyone. The repairs have saved me thousands in replacements.', name: 'D.W.', detail: 'System repair client — Chesterfield, MO' },
              ].map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="border border-white/10 p-10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 mb-8 text-[#c5a059]">
                      {[...Array(5)].map((_, s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="font-serif text-xl leading-relaxed text-white/80">"{t.quote}"</p>
                  </div>
                  <div className="mt-10">
                    <p className="text-[#c5a059] text-sm font-bold tracking-widest uppercase">{t.name}</p>
                    <p className="text-white/40 text-[11px] uppercase tracking-widest mt-2">{t.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Blog Posts */}
        <section className="section-padding bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-sm uppercase tracking-[0.5em] text-[#c5a059] mb-6 font-bold">Latest Research</h2>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">From the <span className="italic font-serif font-light text-[#c5a059]">Blog.</span></h2>
              </div>
              <Link href="/blog" className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c5a059] hover:text-[#0a0a0a] transition-colors pb-2">
                View All Articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredPosts.map((post, i) => (
                <PostCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding bg-[#fdfdfb]">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-20">
              <h2 className="text-sm uppercase tracking-[0.5em] text-[#c5a059] mb-6 font-bold">Answers</h2>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">Common <span className="italic font-serif font-light text-[#c5a059]">Questions.</span></h2>
            </div>
            <div className="border border-gray-100 bg-white card-shadow divide-y divide-gray-50">
              {faqs.map((f, i) => (
                <div key={i}>
                  <button
                    onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}
                    className="w-full flex items-center justify-between gap-6 px-8 md:px-12 py-6 text-left hover:bg-[#fdfdfb] transition-colors"
                  >
                    <span className="font-serif text-xl md:text-2xl text-[#1a1a1a]">{f.question}</span>
                    <span className={`text-[#c5a059] text-2xl font-light transition-transform duration-300 ${faqOpen === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {faqOpen === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-8 md:px-12 pb-8 text-gray-500 leading-relaxed font-normal">{f.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/contact" className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c5a059] hover:text-[#0a0a0a] transition-colors">
                Still have questions? Contact us
              </Link>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-16 bg-white border-y border-gray-100">
          <div className="container mx-auto flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale">
            <CreditCard className="w-8 h-8" />
            {['VISA', 'MASTERCARD', 'DISCOVER', 'AMEX', 'CARECREDIT'].map((p, i) => (
              <span key={i} className="text-[11px] font-black tracking-[0.4em]">{p}</span>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] text-white py-32 px-6">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-24">
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold mb-10 tracking-tighter uppercase">BRIAN IVIE <span className="font-light text-[#c5a059]">HAIR &amp; EXTENSIONS</span></h2>
            <p className="text-white/40 max-w-xl text-xl font-normal leading-relaxed mb-12">
              Executive hair restoration and extension services in St. Louis. Providing custom solutions and clinical technology for professional results.
            </p>
            <div className="flex gap-10">
              <Link href="/book" className="text-xs font-bold uppercase tracking-[0.3em] text-[#c5a059] hover:text-white transition-colors">Book Session</Link>
              <Link href="/shop" className="text-xs font-bold uppercase tracking-[0.3em] text-[#c5a059] hover:text-white transition-colors">Shop</Link>
              <Link href="/blog" className="text-xs font-bold uppercase tracking-[0.3em] text-[#c5a059] hover:text-white transition-colors">Blog</Link>
              <Link href="/contact" className="text-xs font-bold uppercase tracking-[0.3em] text-[#c5a059] hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="text-[#c5a059] text-xs uppercase tracking-[0.4em] mb-10 font-bold">Contact</h4>
            <p className="text-white/60 text-xl font-normal leading-loose">
              Salon Lofts Heritage Place<br/>
              12511 Olive Blvd, Creve Coeur, MO 63141<br/>
              <a href="tel:3147768990" className="text-white mt-10 block font-bold text-3xl hover:text-[#c5a059] transition-colors">(314) 776-8990</a>
            </p>
          </div>
        </div>
        <div className="container mx-auto mt-32 pt-12 border-t border-white/5 text-center">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-bold">© {new Date().getFullYear()} Personal Image Solution. All rights reserved.</p>
        </div>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-[#0a0a0a]/95 backdrop-blur border-t border-white/10">
        <div className="flex items-stretch">
          <a href="tel:3147768990" className="flex items-center justify-center gap-2 flex-1 py-4 text-[#c5a059] text-[11px] font-bold uppercase tracking-[0.2em]">
            <Phone className="w-4 h-4" /> Call
          </a>
          <div className="w-px bg-white/10"></div>
          <Link href="/book" className="flex items-center justify-center flex-1 py-4 bg-[#c5a059] text-[#0a0a0a] text-[11px] font-bold uppercase tracking-[0.2em]">
            Book Session
          </Link>
        </div>
      </div>
    </div>
  )
}
