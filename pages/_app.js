import Script from 'next/script'
import Head from 'next/head'
import localFont from 'next/font/local'
import '../styles/globals.css'

const bodoni = localFont({
  src: '../fonts/bodoni-moda-latin.woff2',
  weight: '400 900',
  variable: '--font-bodoni',
  display: 'optional',
  adjustFontFallback: 'Times New Roman',
})

const schibsted = localFont({
  src: '../fonts/schibsted-grotesk-latin.woff2',
  weight: '400 900',
  variable: '--font-schibsted',
  display: 'optional',
  adjustFontFallback: 'Arial',
})

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function App({ Component, pageProps }) {
  return (
    <div className={`${bodoni.variable} ${schibsted.variable}`}>
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#7A1F2B" />
        <meta name="robots" content="index, follow" />
      </Head>

      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9108798014217982"
        strategy="afterInteractive"
      />

      {GA_ID && (
        <>
          <Script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive" dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `,
          }} />
        </>
      )}

      <Component {...pageProps} />
    </div>
  )
}
