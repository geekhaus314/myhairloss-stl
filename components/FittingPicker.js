import { useMemo, useState } from 'react'
import Link from 'next/link'
import BulbRail from './BulbRail'
import HeadDiagram from './HeadDiagram'
import { NOTICE_OPTIONS, SERVICES } from '../lib/site'

export default function FittingPicker() {
  const [selectedId, setSelectedId] = useState(NOTICE_OPTIONS[0].id)
  const selectedIndex = NOTICE_OPTIONS.findIndex((option) => option.id === selectedId)
  const selected = NOTICE_OPTIONS[selectedIndex] || NOTICE_OPTIONS[0]

  const matched = useMemo(
    () => SERVICES.filter((service) => selected.serviceIds.includes(service.id)),
    [selected]
  )

  const bookHref = `/book?service=${encodeURIComponent(selected.bookService)}`

  return (
    <div className="fitting">
      <BulbRail litCount={selectedIndex + 1} total={NOTICE_OPTIONS.length} />

      <div className="fitting-grid">
        <fieldset className="fitting-choices">
          <legend>What are you noticing</legend>
          {NOTICE_OPTIONS.map((option) => (
            <label key={option.id} className={option.id === selected.id ? 'choice-row is-on' : 'choice-row'}>
              <input
                type="radio"
                name="notice"
                value={option.id}
                checked={option.id === selected.id}
                onChange={() => setSelectedId(option.id)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>

        <div className="fitting-stage">
          <HeadDiagram region={selected.region} />
          <div className="fitting-result" aria-live="polite">
            <h3>{selected.label}</h3>
            <p>{selected.visit}</p>
            <ul>
              {matched.map((service) => (
                <li key={service.id}>
                  <Link href={service.href}>{service.title}</Link>
                  <span>{service.desc}</span>
                </li>
              ))}
            </ul>
            <Link href={bookHref} className="btn btn-primary">Book a private consultation</Link>
          </div>
        </div>
      </div>

      <noscript>
        <ul className="fitting-noscript">
          {NOTICE_OPTIONS.map((option) => (
            <li key={option.id}>
              <a href={`/book?service=${encodeURIComponent(option.bookService)}`}>{option.label}</a>
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  )
}
