import { useId, useRef, useState } from 'react'

/**
 * Accessible tabs (WAI-ARIA tabs pattern): arrow keys / Home / End move between tabs.
 * Every panel is rendered (inactive ones are `hidden`) so all content is in the
 * prerendered HTML for search engines.
 *
 * tabs: [{ id, label, content }]
 */
export default function Tabs({ tabs, label, className = '' }) {
  const [active, setActive] = useState(0)
  const baseId = useId()
  const refs = useRef([])

  const focusTab = (index) => {
    const next = (index + tabs.length) % tabs.length
    setActive(next)
    refs.current[next]?.focus()
  }

  const onKeyDown = (e) => {
    const keys = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 }
    if (e.key in keys) {
      e.preventDefault()
      focusTab(keys[e.key])
    }
  }

  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex justify-center max-md:flex-col max-md:items-stretch" onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel-${tab.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`px-[35px] py-[15px] font-heading text-16 leading-[1.2] font-semibold text-white transition-colors duration-300 ${
              i === active ? 'bg-accent' : 'bg-black hover:bg-accent/80'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={i !== active}
          tabIndex={0}
        >
          {tab.content}
        </div>
      ))}
    </div>
  )
}
