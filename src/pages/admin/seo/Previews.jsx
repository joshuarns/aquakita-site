import { useState } from 'react'
import { SITE_URL } from '@/data/site'
import { DESCRIPTION_MAX, TITLE_MAX_PX, titleWidth } from './analysis'
import { Segmented } from './ui'

/** Cuts the title where Google would (≈600px at 20px Arial). */
function truncateTitle(title) {
  if (titleWidth(title) <= TITLE_MAX_PX) return title
  let cut = title
  while (cut && titleWidth(`${cut}…`) > TITLE_MAX_PX) cut = cut.slice(0, -1)
  return `${cut.trimEnd()}…`
}

const truncate = (text, max) => (text.length > max ? `${text.slice(0, max).trimEnd()} …` : text)

const breadcrumb = (url) => {
  try {
    const { hostname, pathname } = new URL(url)
    return [`https://${hostname}`, ...pathname.split('/').filter(Boolean)].join(' › ')
  } catch {
    return url
  }
}

export function GooglePreview({ title, description, url }) {
  const [device, setDevice] = useState('desktop')
  const mobile = device === 'mobile'

  return (
    <section aria-label="Vista previa en Google">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-16 font-semibold text-ink">Vista previa en Google</h3>
        <Segmented
          label="Dispositivo"
          value={device}
          onChange={setDevice}
          options={[
            { value: 'desktop', label: 'Escritorio' },
            { value: 'mobile', label: 'Móvil' },
          ]}
        />
      </div>
      <div className="rounded-xl bg-canvas p-4 sm:p-6">
        <div className={`rounded-lg bg-white p-5 font-[Arial,sans-serif] ring-1 ring-line ${mobile ? 'max-w-[400px]' : 'max-w-[640px]'}`}>
          <div className="mb-2 flex items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f1f3f4]">
              <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" className="size-5" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-16 text-[#202124]">Aquakita</span>
              <span className="block truncate text-16 text-[#4d5156]">{breadcrumb(url)}</span>
            </span>
          </div>
          <p className="mb-1 text-24 leading-[1.3] text-[#1a0dab]">{truncateTitle(title) || 'Sin título'}</p>
          <p className="text-16 leading-[1.5] text-[#4d5156]">{truncate(description, DESCRIPTION_MAX) || 'Sin meta descripción: Google mostrará un fragmento del texto de la página.'}</p>
        </div>
      </div>
    </section>
  )
}

export function SocialPreview({ title, description, image }) {
  const host = new URL(SITE_URL).hostname.toUpperCase()

  return (
    <section aria-label="Vista previa al compartir">
      <h3 className="mb-3 text-16 font-semibold text-ink">Así se verá al compartir</h3>
      <div className="rounded-xl bg-canvas p-4 sm:p-6">
        <div className="max-w-[520px] overflow-hidden rounded-lg bg-white ring-1 ring-line">
          <div className="aspect-[1.91/1] bg-line">{image && <img src={image} alt="" className="size-full object-cover" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />}</div>
          <div className="border-t border-line bg-[#f2f3f5] px-4 py-3 font-[Helvetica,Arial,sans-serif]">
            <p className="text-16 text-[#606770]">{host}</p>
            <p className="line-clamp-2 text-16 font-semibold text-[#1d2129]">{title}</p>
            <p className="line-clamp-1 text-16 text-[#606770]">{description}</p>
          </div>
        </div>
        <p className="mt-3 text-16 text-muted">Facebook, WhatsApp y LinkedIn usan esta tarjeta.</p>
      </div>
    </section>
  )
}
