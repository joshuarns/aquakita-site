import { useEffect, useRef } from 'react'

const TIMEOUT = 20000

const text = (el) => el.textContent.replace(/\s+/g, ' ').trim()

/** Reads what the analysis needs from the rendered page inside the iframe. */
function snapshot(doc, origin) {
  const main = doc.querySelector('main') ?? doc.body
  const clone = main.cloneNode(true)
  clone.querySelectorAll('script, style, noscript, template, [aria-hidden="true"]').forEach((el) => el.remove())
  const body = text(clone)

  const paragraphs = [...main.querySelectorAll('p')].map(text).filter((p) => p.length > 40)
  const links = [...main.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((href) => href && !href.startsWith('#') && !/^(mailto|tel|javascript):/i.test(href))
  const isInternal = (href) => {
    try {
      return new URL(href, origin).origin === origin || new URL(href, origin).hostname.endsWith('aquakita.com')
    } catch {
      return false
    }
  }

  return {
    text: body,
    h1: [...main.querySelectorAll('h1')].map(text),
    subheadings: [...main.querySelectorAll('h2, h3')].map(text).filter(Boolean),
    intro: paragraphs[0] ?? body.split(' ').slice(0, 150).join(' '),
    images: [...main.querySelectorAll('img')].map((img) => ({ src: img.currentSrc || img.src, alt: img.getAttribute('alt') })),
    internalLinks: links.filter(isInternal).length,
    externalLinks: links.filter((href) => !isInternal(href)).length,
  }
}

/**
 * Renders a page of the site in a hidden iframe and reports its defaults (declared in
 * code with <Seo />) and a snapshot of its content once React has finished rendering it.
 */
export default function PageProbe({ path, onReady, onError }) {
  const ref = useRef(null)
  const callbacks = useRef({ onReady, onError })
  useEffect(() => {
    callbacks.current = { onReady, onError }
  })

  useEffect(() => {
    const iframe = ref.current
    let timer
    const started = Date.now()

    const poll = () => {
      try {
        const win = iframe.contentWindow
        const info = win?.__AQ_SEO__
        const main = win?.document.querySelector('main')
        if (info?.path === path && main && text(main).length > 20) {
          // give lazy sections a moment to settle
          timer = setTimeout(() => callbacks.current.onReady({ defaults: info.defaults, content: snapshot(win.document, win.location.origin) }), 400)
          return
        }
      } catch (error) {
        callbacks.current.onError(error)
        return
      }
      if (Date.now() - started > TIMEOUT) callbacks.current.onError(new Error('La página tardó demasiado en cargar.'))
      else timer = setTimeout(poll, 250)
    }

    iframe.src = `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`
    timer = setTimeout(poll, 300)
    return () => clearTimeout(timer)
  }, [path])

  return <iframe ref={ref} title="Vista de análisis" aria-hidden="true" tabIndex={-1} className="pointer-events-none fixed top-0 -left-[5000px] h-[900px] w-[1280px] opacity-0" />
}
