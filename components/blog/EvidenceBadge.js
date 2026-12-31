const levels = {
  strong: { label: 'Strong Evidence', className: 'evidence-strong' },
  moderate: { label: 'Moderate Evidence', className: 'evidence-moderate' },
  limited: { label: 'Limited Evidence', className: 'evidence-limited' },
  emerging: { label: 'Emerging Research', className: 'evidence-emerging' },
}

export default function EvidenceBadge({ level = 'moderate' }) {
  const style = levels[level] || levels.moderate

  return (
    <span className={`evidence-badge ${style.className}`}>
      {style.label}
    </span>
  )
}
