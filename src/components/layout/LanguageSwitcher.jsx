import { languages } from '@/data/site'

/** Row of flags linking to each language version of the site. */
export default function LanguageSwitcher({ className = '' }) {
  return (
    <ul className={`flex items-center gap-[21px] lg:gap-0 ${className}`} aria-label="Idiomas">
      {languages.map((lang) => (
        <li key={lang.code} className="w-[26px] lg:w-[30px] lg:px-1">
          <a href={lang.href} hrefLang={lang.code} title={lang.label} className="block transition-opacity hover:opacity-80">
            <img src={lang.flag} alt={lang.label} width="22" height="15" className="w-full" loading="lazy" />
          </a>
        </li>
      ))}
    </ul>
  )
}
