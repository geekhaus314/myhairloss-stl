import { useState } from 'react'

export default function AnswerList({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || '')

  return (
    <div className="answers">
      {items.map((item) => {
        const open = openId === item.id
        return (
          <div key={item.id} className="answer">
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`answer-${item.id}`}
                onClick={() => setOpenId(open ? '' : item.id)}
              >
                {item.question}
              </button>
            </h3>
            <div id={`answer-${item.id}`} hidden={!open}>
              <p>{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
