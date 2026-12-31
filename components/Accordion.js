import { useId, useState } from 'react'

export default function Accordion({ items, labelledBy }) {
  const reactId = useId()
  const [openId, setOpenId] = useState(items[0]?.id || items[0]?.title || '')

  return (
    <div className="accordion" aria-labelledby={labelledBy}>
      {items.map((item, index) => {
        const id = item.id || item.title
        const open = openId === id
        const panelId = `${reactId}-panel-${index}`
        const buttonId = `${reactId}-button-${index}`
        return (
          <div key={id} className={`accordion-item${open ? ' is-open' : ''}`}>
            <h3 className="accordion-heading">
              <button
                id={buttonId}
                type="button"
                className="accordion-trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? '' : id)}
              >
                <span className="data">{String(index + 1).padStart(2, '0')}</span>
                <span>{item.title}</span>
              </button>
            </h3>
            <div
              id={panelId}
              className="accordion-panel"
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
            >
              {item.desc && <p className="lede">{item.desc}</p>}
              {item.features && (
                <ul className="feature-list">
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}
              {item.children}
            </div>
          </div>
        )
      })}
    </div>
  )
}
