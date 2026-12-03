import { useEffect, useRef } from 'react'

/**
 * Loads one of Aquakita's CRM embed scripts (crm.proyectopublicitario.com) inside this
 * box. The script inserts its iframe next to itself (document.currentScript), so it is
 * appended here on the client; `floating` widgets go to <body> instead.
 */
export default function CrmEmbed({ src, title, floating = false, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const host = floating ? document.body : ref.current
    if (!host) return
    const script = document.createElement('script')
    script.src = src
    script.async = true
    host.appendChild(script)

    return () => {
      script.remove()
      // Remove whatever the script inserted (iframe or floating widget root).
      if (!floating) host.replaceChildren()
      else document.querySelectorAll('[id^="aqw-root-"]').forEach((el) => el.remove())
    }
  }, [src, floating])

  if (floating) return null
  return <div ref={ref} aria-label={title} className={`min-h-[560px] w-full ${className}`} />
}
