import Script from 'next/script'
import Head from 'next/head'
import '../styles/globals.css'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

// Set to false and redeploy to restore the full site
const MAINTENANCE_MODE = true

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Global meta */}
        <meta name="theme-color" content="#0a0a0a" />
        <meta name="robots" content={MAINTENANCE_MODE ? 'noindex, nofollow' : 'index, follow'} />
        {MAINTENANCE_MODE && (
          <>
            <title>Under Reconstruction — Coming Soon | MYHAIRLOSS.COM</title>
            <meta name="description" content="MYHAIRLOSS.COM is currently under reconstruction. We will be back soon with an improved experience." />
          </>
        )}
      </Head>

      {/* Google AdSense */}
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9108798014217982"
        strategy="afterInteractive"
      />

      {/* Google Analytics 4 (enabled when NEXT_PUBLIC_GA_ID is set) */}
      {GA_ID && (
        <>
          <Script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive" dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `
          }} />
        </>
      )}

      {/* Underlying site still renders (so removing the gate later is a one-line change) */}
      <div style={MAINTENANCE_MODE ? { pointerEvents: 'none', userSelect: 'none' } : undefined}>
        <Component {...pageProps} />
      </div>

      {/* Full-screen gate — no close button, no escape path */}
      {MAINTENANCE_MODE && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: '#0a0a0a',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '2rem',
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          }}
        >
          <div style={{ maxWidth: '32rem' }}>
            <p
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: '#c5a059',
                marginBottom: '1.5rem',
                fontWeight: 600,
              }}
            >
              MYHAIRLOSS.COM
            </p>

            <h1
              style={{
                fontSize: 'clamp(1.75rem, 5vw, 2.75rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                marginBottom: '1.25rem',
              }}
            >
              Under Reconstruction
            </h1>

            <p
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.6,
                color: 'rgba(255,255,255,0.55)',
                fontWeight: 300,
                marginBottom: '2.5rem',
              }}
            >
              We are rebuilding the site for a better experience.
              <br />
              Please check back soon — we will be back shortly.
            </p>

            <div
              style={{
                width: '3rem',
                height: '1px',
                background: '#c5a059',
                margin: '0 auto 2rem',
              }}
            />

            <p
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)',
              }}
            >
              Coming Soon
            </p>
          </div>
        </div>
      )}
    </>
  )
}
