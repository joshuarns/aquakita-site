import { SITE_URL } from '@/data/site'
import { languageAlternates } from '@/lib/structuredData'

/**
 * Per-page SEO tags. React 19 hoists <title>, <meta> and <link> into <head>, so each
 * page declares its own metadata. `jsonLd` accepts one or more schema.org objects.
 */
export default function Seo({ title, description, path = '/', image = '/og-image.webp', jsonLd = [], alternates = false }) {
  const url = `${SITE_URL}${path}`
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {alternates &&
        [...languageAlternates, { hrefLang: 'x-default', href: `${SITE_URL}/` }].map((alt) => (
          <link key={alt.hrefLang} rel="alternate" hrefLang={alt.hrefLang} href={alt.href} />
        ))}

      {[jsonLd].flat().map((schema) => (
        <script key={schema['@id'] ?? schema['@type']} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </>
  )
}
