import { useEffect, useRef, useState } from 'react'
import useIsClient from '@/hooks/useIsClient'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router'
import Icon from '@/components/icons/Icon'
import LanguageSwitcher from './LanguageSwitcher'
import { company, navigation, whatsappUrl } from '@/data/site'
import logo from '@/assets/images/brand/logo-header.png'

/**
 * Off-canvas navigation for tablet & mobile. Slides in from the right, locks page
 * scroll, closes with Esc / backdrop / any link, and returns focus to the trigger.
 * Rendered in a portal so it sits above the floating contact widgets.
 */
export default function MobileDrawer({ open, onClose, returnFocusRef }) {
  const closeRef = useRef(null)
  const { pathname } = useLocation()
  const isClient = useIsClient()

  // Sync with the outside world while open: scroll lock, Esc key, focus.
  useEffect(() => {
    if (!open) return
    const trigger = returnFocusRef?.current
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)

    return () => {
      document.documentElement.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      trigger?.focus()
    }
  }, [open, onClose, returnFocusRef])

  // The portal needs `document`, which doesn't exist while prerendering.
  if (!isClient) return null

  return createPortal(
    <div className={`fixed inset-0 z-[10000] lg:hidden ${open ? '' : 'pointer-events-none'}`} inert={!open}>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 bg-night/60 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Panel */}
      <aside
        id="mobile-menu"
        aria-label="Menú principal"
        className={`absolute inset-y-0 right-0 flex w-[min(86vw,380px)] flex-col bg-white shadow-[-12px_0_40px_rgb(0_7_26/0.25)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between bg-accent px-5 py-4">
          <Link to="/" onClick={onClose} aria-label="Aquakita — Inicio" className="block w-[86px]">
            <img src={logo} alt="Aquakita" width="300" height="236" className="w-full" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <Icon name="Xmark" className="size-[18px]" />
          </button>
        </div>

        <nav aria-label="Principal" className="flex-1 overflow-y-auto overscroll-contain px-5 py-3">
          <ul>
            {navigation.map((item) => (
              <li key={item.label} className="border-b border-[#87878726] last:border-b-0">
                {item.children ? (
                  <DrawerGroup item={item} pathname={pathname} onNavigate={onClose} />
                ) : (
                  <NavLink to={item.to} end onClick={onClose} className={topLink}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-[#87878726] bg-mist/50 px-5 pt-5 pb-6">
          <Link to="/contacto/" onClick={onClose} className="btn btn-primary mb-5 w-full font-body text-16 font-bold hover:text-accent">
            Contacto
          </Link>
          <ul className="mb-5 space-y-3 font-heading text-16 font-semibold text-ink">
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-ink hover:text-primary">
                <Icon name="EnvelopeOutline" className="size-5 shrink-0 text-secondary" /> {company.email}
              </a>
            </li>
            <li>
              <a href={company.phone.href} className="flex items-center gap-3 text-ink hover:text-primary">
                <Icon name="PhoneOutline" className="size-5 shrink-0 text-secondary" /> {company.phone.label}
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink hover:text-primary">
                <Icon name="WhatsappOutline" className="size-5 shrink-0 text-secondary" /> {company.whatsapp.label}
              </a>
            </li>
          </ul>
          <LanguageSwitcher className="justify-start gap-4" />
        </div>
      </aside>
    </div>,
    document.body,
  )
}

/** Collapsible group (NOSOTROS, SERVICIOS, ATRACCIONES). Opens by default if it holds the active page. */
function DrawerGroup({ item, pathname, onNavigate }) {
  const holdsActive = item.children.some((child) => pathname.startsWith(child.to))
  const [expanded, setExpanded] = useState(holdsActive)
  const panelId = `drawer-${item.label.toLowerCase()}`

  return (
    <>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={panelId}
        className={`flex w-full items-center justify-between py-4 text-left font-heading text-16 leading-[1.2] font-semibold transition-colors hover:text-primary ${
          holdsActive ? 'text-primary' : 'text-ink'
        }`}
      >
        {item.label}
        <Icon name="CaretDown" className={`h-[14px] w-[9px] shrink-0 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
      </button>

      {/* grid-rows trick animates height without measuring */}
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-300 ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <ul className="overflow-hidden" inert={!expanded}>
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink to={child.to} onClick={onNavigate} className={subLink}>
                {child.label}
              </NavLink>
            </li>
          ))}
          <li aria-hidden="true" className="h-2" />
        </ul>
      </div>
    </>
  )
}

const topLink = ({ isActive }) =>
  `block py-4 font-heading text-16 leading-[1.2] font-semibold transition-colors hover:text-primary ${
    isActive ? 'text-primary' : 'text-ink'
  }`

const subLink = ({ isActive }) =>
  `block rounded-lg border-l-[3px] py-2.5 pr-3 pl-4 font-heading text-16 leading-[1.3] font-semibold transition-colors ${
    isActive ? 'border-primary bg-primary/10 text-primary' : 'border-transparent text-ink/80 hover:bg-mist hover:text-primary'
  }`
