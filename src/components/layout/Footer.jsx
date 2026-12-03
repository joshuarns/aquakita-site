import { Link } from 'react-router'
import Icon from '@/components/icons/Icon'
import WaveShape from '@/components/ui/WaveShape'
import { company, offices } from '@/data/site'
import logo from '@/assets/images/brand/logo.png'
import footerTexture from '@/assets/images/backgrounds/footer-bg.jpg'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative isolate bg-accent px-[15px] pt-[52px] text-white max-md:pt-[100px]">
      {/* Very subtle photo texture (4% opacity) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat opacity-[0.04]"
        style={{ backgroundImage: `url(${footerTexture})` }}
      />
      <WaveShape position="top" height="h-[70px] max-md:h-[40px]" />

      <div className="container-boxed relative z-[2]">
        <Link to="/" aria-label="Aquakita — Inicio" className="mx-auto mb-[30px] block w-[181px]">
          <img src={logo} alt="Logotipo de Aquakita" width="181" height="150" loading="lazy" className="w-full" />
        </Link>

        <h2 id="footer-offices" className="sr-only">Oficinas de Aquakita en el mundo</h2>
        <ul aria-labelledby="footer-offices" className="grid grid-cols-1 gap-y-[50px] pb-[60px] max-md:pb-[50px] md:grid-cols-2 lg:grid-cols-5">
          {offices.map((office) => (
            <li key={office.country} className="flex flex-col items-center text-center lg:pr-10">
              <Icon name="MapMarker" className="size-[50px] text-[#8edeff]" />
              <h3 className="mb-3 font-heading text-country font-bold text-primary">{office.country}</h3>
              <p className="font-heading text-16 leading-[1.1] font-semibold text-white">
                {office.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="block text-white hover:text-secondary">
                    {phone}
                  </a>
                ))}
              </p>
              <address className="mt-5 font-heading text-16 leading-[1.7] text-white not-italic [text-shadow:0_0_10px_rgb(0_0_0/0.3)]">
                {office.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-boxed relative z-[2] flex flex-col items-center justify-between gap-3 border-t-2 border-dotted border-white/13 py-5 md:flex-row">
        <p className="text-center font-heading text-16 leading-[1.1] text-white">
          Copyright © <span suppressHydrationWarning>{YEAR}</span> <strong>{company.name}</strong>. Derechos Reservados | Desarrollado por{' '}
          <a href={company.developer.url} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-secondary">
            {company.developer.name}
          </a>
        </p>
        <Link to={company.privacyUrl} className="font-body text-16 leading-[1.2] font-bold text-white hover:text-primary">
          Aviso de Privacidad
        </Link>
      </div>
    </footer>
  )
}
