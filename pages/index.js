import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Menu, X, Phone } from 'lucide-react'
import { generateLocalBusinessSchema, SITE_URL, DEFAULT_OG_IMAGE } from '../lib/seo'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="bg-[#fdfdfb]">
      <Head>
        <title>Brian Ivie Hair & Extensions | Hair Restoration St. Louis</title>
        <meta name="description" content="Premier hair restoration in St. Louis. Custom hair systems, laser therapy, extensions." />
        <link rel="canonical" href={SITE_URL} />
        <meta name="geo.region" content="US-MO" />
        <meta name="geo.placename" content="Richmond Heights, MO" />
        <meta name="geo.position" content="38.6350;-90.3473" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema()) }} />
      </Head>

      <div className="bg-[#0a0a0a] text-[#c5a059] py-3 text-center">
        <Link href="/" className="text-lg md:text-2xl font-black tracking-[0.4em] uppercase">MYHAIRLOSS.COM</Link>
      </div>

      <header className="glass-nav px-6 py-8 flex justify-between items-center">
        <Link href="/" className="flex flex-col">
          <span className="text-xs font-serif italic text-[#c5a059] tracking-widest uppercase">Executive Hair Restoration</span>
          <h1 className="text-xl md:text-3xl font-bold tracking-tighter text-[#1a1a1a] leading-none">
            BRIAN IVIE <span className="font-light text-[#c5a059]">HAIR & EXTENSIONS</span>
          </h1>
        </Link>
        <nav className="hidden lg:flex items-center gap-10">
          <Link href="/services" className="nav-link">Services</Link>
          <Link href="/laser-therapy" className="nav-link">Laser Therapy</Link>
          <Link href="/shop" className="nav-link">Shop</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/blog" className="nav-link">Blog</Link>
          <Link href="/book" className="btn-primary">Book Session</Link>
        </nav>
        <button onClick={() => setMenuOpen(true)} className="lg:hidden"><Menu className="w-8 h-8" /></button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col p-12">
            <button onClick={() => setMenuOpen(false)} className="self-end mb-12"><X className="w-10 h-10 text-[#c5a059]" /></button>
            <div className="flex flex-col gap-8">
              <Link href="/services" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white">Services</Link>
              <Link href="/laser-therapy" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white">Laser Therapy</Link>
              <Link href="/shop" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white">Shop</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white">About</Link>
              <Link href="/blog" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-white">Blog</Link>
              <Link href="/book" onClick={() => setMenuOpen(false)} className="btn-primary mt-8 text-center">Book Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section className="relative h-[70vh] flex items-center bg-[#0a0a0a]">
          <div className="container mx-auto relative z-10 px-6">
            <h2 className="text-[#c5a059] text-sm uppercase tracking-[0.5em] mb-6 font-bold">Elite Hair Restoration Specialist</h2>
            <h1 className="text-white text-5xl md:text-8xl font-bold mb-10 leading-[0.9] tracking-tighter">
              Mastery in <br/><span className="italic font-serif font-light text-[#c5a059]">Every Strand.</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mb-12">
              Executive restoration for the modern professional. Custom molded systems, clinical laser therapy, and premium artistry.
            </p>
            <div className="flex flex-col sm:flex-row gap-8">
              <Link href="/book" className="btn-primary bg-[#c5a059] text-[#0a0a0a]">Book Consultation</Link>
              <Link href="/services" className="btn-outline border-white/20 text-white">Explore Services</Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-[#c5a059] text-sm uppercase tracking-[0.4em] mb-6 font-bold">Total Discretion</h2>
            <h2 className="text-4xl md:text-6xl mb-8 font-bold tracking-tighter">Private & Confidential.</h2>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed">
              Brian operates out of his own private salon suite at 1194 St Louis Galleria St, Suite 39 at the St. Louis Galleria. Discretion is paramount—our studio is a sanctuary for elite-level care.
            </p>
            <div className="bg-[#fdfdfb] p-10 border border-gray-100">
              <p className="text-xs font-bold text-[#0a0a0a] mb-2 uppercase tracking-widest">Private Studio</p>
              <p className="text-xl font-serif text-gray-800">1194 St Louis Galleria St, Suite 39<br/>St. Louis, MO 63117</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 px-6 bg-[#0a0a0a]">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-6 tracking-tighter uppercase text-white">BRIAN IVIE <span className="font-light text-[#c5a059]">HAIR & EXTENSIONS</span></h2>
            <p className="text-white/40 max-w-xl text-lg mb-8">Executive hair restoration and extension services in St. Louis.</p>
            <div className="flex gap-8">
              <Link href="/book" className="text-xs font-bold uppercase tracking-[0.3em] text-[#c5a059]">Book Session</Link>
              <Link href="/contact" className="text-xs font-bold uppercase tracking-[0.3em] text-[#c5a059]">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="text-[#c5a059] text-xs uppercase tracking-[0.4em] mb-6 font-bold">Private Studio</h4>
            <p className="text-white/60 text-lg leading-loose">
              1194 St Louis Galleria St, Suite 39<br />
              St. Louis, MO 63117<br />
              <a href="tel:8782334247" className="text-white mt-4 block font-bold text-2xl hover:text-[#c5a059]">(878) ADD-HAIR</a>
            </p>
          </div>
        </div>
        <div className="container mx-auto mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-bold">&copy; {new Date().getFullYear()} Personal Image Solution. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
