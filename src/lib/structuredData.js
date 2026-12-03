import { SITE_URL, company, languages, offices } from '@/data/site'

/** schema.org Organization for Aquakita (company data lives in src/data/site.js). */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: company.legalName,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  email: company.email,
  telephone: company.phone.href.replace('tel:', ''),
  description:
    'Empresa internacional de diseño, ingeniería, fabricación y construcción de parques acuáticos con más de 38 años de experiencia.',
  address: offices.map((office) => ({
    '@type': 'PostalAddress',
    streetAddress: office.address.join(' '),
    addressCountry: office.countryCode,
  })),
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: company.email,
      telephone: company.phone.href.replace('tel:', ''),
      availableLanguage: ['es', 'en', 'pt', 'ko', 'ar', 'fr'],
    },
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: company.legalName,
  inLanguage: 'es',
  publisher: { '@id': `${SITE_URL}/#organization` },
}

/** hreflang alternates for the language versions of a page. */
export const languageAlternates = languages.map((lang) => ({
  hrefLang: lang.code === 'pt' ? 'pt-BR' : lang.code,
  href: lang.href.startsWith('http') ? lang.href : `${SITE_URL}${lang.href}`,
}))

/** schema.org Service offered by Aquakita (one per service page). */
export const serviceSchema = ({ name, description, path }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}${path}#service`,
  name,
  description,
  url: `${SITE_URL}${path}`,
  serviceType: name,
  areaServed: 'Worldwide',
  provider: { '@id': `${SITE_URL}/#organization` },
})

/** schema.org BreadcrumbList starting at the home page. */
export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${SITE_URL}${items.at(-1).path}#breadcrumb`,
  itemListElement: [{ name: 'Inicio', path: '/' }, ...items].map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
})
