import Link from 'next/link'
import EvidenceBadge from './EvidenceBadge'

export default function PostCard({ post }) {
  return (
    <article style={{ padding: '1.5rem 0', borderTop: '1px solid var(--color-line)' }}>
      <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
          {post.category && (
            <span className="evidence-badge">{post.category}</span>
          )}
          {post.evidence && <EvidenceBadge level={post.evidence} />}
        </div>
        <h3 style={{ marginTop: 0 }}>{post.title}</h3>
        <p className="lede">{post.description}</p>
        <p className="data" style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.875rem' }}>
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          {post.readingTime ? ` · ${post.readingTime}` : ''}
        </p>
      </Link>
    </article>
  )
}
