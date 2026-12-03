import { useCallback, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import Icon from '@/components/icons/Icon'
import LanguageSwitcher from './LanguageSwitcher'
import MobileDrawer from './MobileDrawer'
import { company, navigation, whatsappUrl } from '@/data/site'
import logoHeader from '@/assets/images/brand/logo-header.png'

/**
 * Site header. It sits on top of the first section of every page (transparent with a
 * dark gradient on desktop), so it is absolutely positioned inside <RootLayout>.
 */
export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <DesktopHeader />
      <MobileHeader />
    </header>
  )
}

/* -------------------------------------------------------------------------- */
/* Desktop (≥ 1025px; menu items 16px apart, 24px from 1280px)                                                          */
/* -------------------------------------------------------------------------- */

const contactItems = [
  { icon: 'EnvelopeOutline', title: 'Escríbenos:', value: company.email, href: `mailto:${company.email}` },
  { icon: 'PhoneOutline', title: 'Llámanos:', value: company.phone.label, href: company.phone.href },
  { icon: 'WhatsappOutline', title: 'WhatsApp', value: company.whatsapp.label, href: whatsappUrl(), external: true },
]

function DesktopHeader() {
  return (
    <div className="hidden bg-linear-to-b from-night to-transparent px-[15px] lg:block">
      <div className="container-boxed flex">
        <Link to="/" className="block w-[15%] shrink-0" aria-label="Aquakita — Inicio">
          <img src={logoHeader} alt="Aquakita" width="300" height="236" className="w-full" fetchPriority="high" />
        </Link>

        <div className="mt-[15px] ml-5 flex-1">
          {/* Top row: contact details + languages */}
          <div className="flex items-center border-b-2 border-dotted border-white/17 pb-[15px]">
            <ul className="flex min-w-0 flex-1">
              {contactItems.map((item, i) => (
                <li
                  key={item.title}
                  className={
                    i === 0
                      ? 'border-r-2 border-dotted border-white/17 pr-4 xl:pr-[19px]'
                      : i === 1
                        ? 'border-r-2 border-dotted border-white/17 px-4 xl:px-5'
                        : 'pl-4 xl:pl-5'
                  }
                >
                  <ContactItem {...item} />
                </li>
              ))}
            </ul>
            <LanguageSwitcher className="shrink-0 justify-end pl-4" />
          </div>

          {/* Bottom row: navigation + CTA */}
          <div className="flex items-center pt-4">
            <nav aria-label="Principal" className="min-w-0 flex-1">
              <DesktopMenu />
            </nav>
            <div className="flex shrink-0 justify-end pl-4">
              <Link
                to="/contacto/"
                className="btn bg-primary font-body text-16 font-bold text-white hover:bg-secondary hover:text-accent"
              >
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ContactItem({ icon, title, value, href, external }) {
  return (
    <a
      href={href}
      className="group flex items-center gap-2 xl:gap-[18px]"
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      <Icon name={icon} className="size-[25px] shrink-0 text-secondary" />
      <span className="flex flex-col">
        <span className="mb-[5px] font-body text-16 leading-[1.2] font-bold text-secondary">{title}</span>
        <span className="font-heading text-16 leading-[1.2] font-semibold whitespace-nowrap text-white transition-colors group-hover:text-secondary">
          {value}
        </span>
      </span>
    </a>
  )
}

const itemClasses = ({ isActive }) =>
  `font-heading text-16 leading-[1.2] font-semibold transition-colors duration-300 hover:text-secondary ${
    isActive ? 'text-secondary' : 'text-white'
  }`

function DesktopMenu() {
  return (
    <ul className="flex items-center gap-4 xl:gap-6">
      {navigation.map((item) =>
        item.children ? (
          <li key={item.label} className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="flex cursor-pointer items-center font-heading text-16 leading-[1.2] font-semibold text-white transition-colors duration-300 group-hover:text-secondary group-focus-within:text-secondary"
            >
              {item.label}
              <Icon name="CaretDown" className="ml-2 h-[14px] w-[9px]" />
            </button>

            {/* Dropdown (Elementor nav-menu dropdown styles) */}
            <ul className="invisible absolute top-full left-0 z-10 mt-[15px] min-w-[12em] bg-white whitespace-nowrap opacity-0 shadow-[0_8px_20px_rgb(0_0_0/0.08)] transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 before:absolute before:inset-x-0 before:-top-[15px] before:h-[15px]">
              {item.children.map((child) => (
                <li key={child.to} className="border-b border-[#87878726] last:border-b-0">
                  <NavLink
                    to={child.to}
                    className={({ isActive }) =>
                      `block px-[18px] py-3 font-heading text-16 leading-[1.2] font-semibold transition-colors duration-300 hover:bg-primary hover:text-white ${
                        isActive ? 'bg-primary text-white' : 'text-ink'
                      }`
                    }
                  >
                    {child.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </li>
        ) : (
          <li key={item.label}>
            <NavLink to={item.to} end className={itemClasses}>
              {item.label}
            </NavLink>
          </li>
        ),
      )}
    </ul>
  )
}

/* -------------------------------------------------------------------------- */
/* Tablet & mobile (≤ 1024px)                                                  */
/* -------------------------------------------------------------------------- */

function MobileHeader() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const close = useCallback(() => setOpen(false), [])

  return (
    <div className="relative lg:hidden">
      <div className="flex justify-end px-[15px] pt-[15px] pb-[5px] md:pt-5">
        <LanguageSwitcher />
      </div>

      <div className="flex items-center justify-between px-[15px] pt-[30px] md:pt-[10px]">
        <Link to="/" aria-label="Aquakita — Inicio" className="block w-[120px] md:w-[40%] md:max-w-[300px]">
          <img src={logoHeader} alt="Aquakita" width="300" height="236" className="w-full" />
        </Link>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Abrir menú"
          className="mr-[10px] grid size-[33px] place-items-center rounded-[5px] bg-primary text-white transition-colors hover:bg-primary/90"
        >
          <Icon name="Bars" className="size-[22px]" />
        </button>
      </div>

      <MobileDrawer open={open} onClose={close} returnFocusRef={triggerRef} />
    </div>
  )
}
