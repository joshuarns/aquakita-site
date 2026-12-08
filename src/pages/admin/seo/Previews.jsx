import { useState } from 'react'
import { SITE_URL } from '@/data/site'
import { DESCRIPTION_MAX, TITLE_MAX_PX, titleWidth } from './analysis'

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
  const [mobile, setMobile] = useState(false)

  return (
    <div>
      <div className="mb-3 flex gap-2" role="radiogroup" aria-label="Tipo de vista previa">
        {[
          [false, 'Escritorio'],
          [true, 'Móvil'],
        ].map(([value, label]) => (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={mobile === value}
            onClick={() => setMobile(value)}
            className={`rounded-full border px-4 py-1 text-16 transition ${mobile === value ? 'border-accent bg-accent text-white' : 'border-gray-ui bg-white text-ink hover:border-accent'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={`rounded-xl border border-gray-ui bg-white p-5 font-[Arial,sans-serif] ${mobile ? 'max-w-[400px] shadow-card' : 'max-w-[680px]'}`}>
        <div className="mb-1 flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-full border border-mist bg-white">
            <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" className="size-5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-16 text-[#202124]">Aquakita</span>
            <span className="block truncate text-16 text-[#4d5156]">{breadcrumb(url)}</span>
          </span>
        </div>
        <p className="mb-1 text-24 leading-[1.3] text-[#1a0dab] hover:underline">{truncateTitle(title) || 'Título de la página'}</p>
        <p className="text-16 leading-[1.5] text-[#4d5156]">{truncate(description, DESCRIPTION_MAX) || 'Agrega una meta descripción para controlar el texto que muestra Google.'}</p>
      </div>
    </div>
  )
}

export function SocialPreview({ title, description, image }) {
  const host = new URL(SITE_URL).hostname.toUpperCase()

  return (
    <div className="max-w-[524px] overflow-hidden rounded-lg border border-gray-ui bg-white">
      <div className="aspect-[1.91/1] bg-mist">{image && <img src={image} alt="" className="size-full object-cover" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />}</div>
      <div className="border-t border-gray-ui bg-[#f2f3f5] px-4 py-3 font-[Helvetica,Arial,sans-serif]">
        <p className="text-16 text-[#606770]">{host}</p>
        <p className="line-clamp-2 text-16 font-semibold text-[#1d2129]">{title}</p>
        <p className="line-clamp-1 text-16 text-[#606770]">{description}</p>
      </div>
    </div>
  )
}
