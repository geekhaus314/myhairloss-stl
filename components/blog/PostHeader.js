import Link from 'next/link'
import EvidenceBadge from './EvidenceBadge'
import ShareButtons from './ShareButtons'

export default function PostHeader({ post }) {
  return (
    <header style={{ marginBottom: '2rem' }}>
      <nav aria-label="Breadcrumb" style={{ marginBottom: '1.25rem', color: 'var(--color-muted)', fontSize: '0.875rem' }}>
        <Link href="/">Home</Link>
        <span> / </span>
        <Link href="/blog">Blog</Link>
        {post.category && (
          <>
            <span> / </span>
            <span>{post.category}</span>
          </>
        )}
      </nav>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {post.category && <span className="evidence-badge">{post.category}</span>}
        {post.evidence && <EvidenceBadge level={post.evidence} />}
        {post.medicalReviewed && (
          <span className="evidence-badge evidence-strong">Medically Reviewed</span>
        )}
      </div>

      <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', marginBottom: '1rem' }}>{post.title}</h1>
      <p className="lede">{post.description}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', paddingBottom: '1.25rem', borderBottom: '1px solid var(--color-line)' }}>
        <div>
          <Link href="/about" style={{ fontWeight: 600, textDecoration: 'none' }}>Brian Ivie</Link>
          <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.875rem' }}>Hair Restoration Specialist</p>
        </div>
        <time dateTime={post.date} style={{ color: 'var(--color-muted)', fontSize: '0.875rem' }}>
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        <span style={{ color: 'var(--color-muted)', fontSize: '0.875rem' }}>{post.readingTime}</span>
        <ShareButtons title={post.title} slug={post.slug} />
      </div>
    </header>
  )
}
