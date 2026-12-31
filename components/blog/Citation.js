export default function Citation({ url, title, number }) {
  return (
    <sup style={{ marginLeft: '0.15rem' }}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={title}
        style={{ color: 'var(--color-pine)', fontWeight: 600, fontSize: '0.75rem' }}
      >
        [{number}]
      </a>
    </sup>
  )
}

export function SourceList({ sources }) {
  if (!sources || sources.length === 0) return null

  return (
    <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-line)' }}>
      <h3>Sources</h3>
      <ol>
        {sources.map((source, i) => (
          <li key={source.url || i}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.title}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
