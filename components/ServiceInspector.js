import { useId, useState } from 'react'
import Link from 'next/link'

export default function ServiceInspector({ services, headingId }) {
  const reactId = useId()
  const [activeId, setActiveId] = useState(services[0]?.id || '')
  const active = services.find((service) => service.id === activeId) || services[0]

  const move = (direction) => {
    const index = services.findIndex((service) => service.id === active.id)
    const next = (index + direction + services.length) % services.length
    setActiveId(services[next].id)
    const tab = document.getElementById(`${reactId}-tab-${services[next].id}`)
    tab?.focus()
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      move(1)
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      move(-1)
    }
    if (event.key === 'Home') {
      event.preventDefault()
      setActiveId(services[0].id)
      document.getElementById(`${reactId}-tab-${services[0].id}`)?.focus()
    }
    if (event.key === 'End') {
      event.preventDefault()
      const last = services[services.length - 1]
      setActiveId(last.id)
      document.getElementById(`${reactId}-tab-${last.id}`)?.focus()
    }
  }

  if (!active) return null

  return (
    <div className="inspector">
      <div
        className="inspector-tabs"
        role="tablist"
        aria-labelledby={headingId}
        onKeyDown={onKeyDown}
      >
        {services.map((service, index) => {
          const selected = service.id === active.id
          return (
            <button
              key={service.id}
              id={`${reactId}-tab-${service.id}`}
              type="button"
              role="tab"
              className="inspector-tab"
              aria-selected={selected}
              aria-controls={`${reactId}-panel-${service.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(service.id)}
            >
              <span className="data">{String(index + 1).padStart(2, '0')}</span>
              <span>{service.title}</span>
            </button>
          )
        })}
      </div>

      <div
        id={`${reactId}-panel-${active.id}`}
        className="inspector-panel"
        role="tabpanel"
        aria-labelledby={`${reactId}-tab-${active.id}`}
        tabIndex={0}
      >
        <p className="inspector-kicker">{active.subtitle}</p>
        <h3>{active.title}</h3>
        <p className="lede">{active.desc}</p>
        {active.features && (
          <ul className="feature-list">
            {active.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}
        <div className="inspector-actions">
          <Link href={`/services#${active.id}`} className="btn btn-ghost">
            Service details
          </Link>
          <Link href="/book" className="btn btn-primary">
            Book Consultation
          </Link>
        </div>
      </div>
    </div>
  )
}
