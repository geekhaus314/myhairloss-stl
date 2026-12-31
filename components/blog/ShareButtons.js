import { useState } from 'react'

const SITE_URL = 'https://myhairloss.com'

export default function ShareButtons({ title, slug }) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')
  const url = `${SITE_URL}/blog/${slug}`
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const copyLink = async () => {
    setCopyError('')
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Could not copy link', error)
      setCopyError('Could not copy the link.')
    }
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
      <span style={{ color: 'var(--color-muted)', fontSize: '0.875rem' }}>Share</span>
      <a
        className="btn btn-ghost"
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Twitter
      </a>
      <a
        className="btn btn-ghost"
        href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Reddit
      </a>
      <button type="button" className="btn btn-ghost" onClick={copyLink}>
        {copied ? 'Copied' : 'Copy link'}
      </button>
      {copyError && <span className="field-error" role="alert">{copyError}</span>}
    </div>
  )
}
