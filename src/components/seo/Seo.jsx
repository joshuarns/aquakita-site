import { useEffect } from 'react'
import { SITE_URL } from '@/data/site'
import { languageAlternates } from '@/lib/structuredData'
import { getSeoOverride } from '@/lib/seoOverrides'

const absolute = (url) => (url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`)

/**
 * Per-page SEO tags. React 19 hoists <title>, <meta> and <link> into <head>, so each
 * page declares its own metadata. `jsonLd` accepts one or more schema.org objects.
 *
 * The props are the page's defaults; anything edited in the admin panel (seo.json,
 * see src/lib/seoOverrides.js) takes precedence.
 */
export default function Seo({ title, description, path = '/', image = '/og-image.webp', jsonLd = [], alternates = false }) {
  const override = getSeoOverride(path) ?? {}

  const seoTitle = override.title || title
  const seoDescription = override.description || description
  const canonical = override.canonical ? absolute(override.canonical) : `${SITE_URL}${path}`
  const ogTitle = override.ogTitle || seoTitle
  const ogDescription = override.ogDescription || seoDescription
  const imageUrl = absolute(override.ogImage || image)
  const robots = [override.noindex && 'noindex', override.nofollow && 'nofollow'].filter(Boolean).join(', ')

  // Lets the admin panel read the defaults declared in code (it renders pages in an iframe).
  useEffect(() => {
    window.__AQ_SEO__ = { path, defaults: { title, description, canonical: `${SITE_URL}${path}`, image: absolute(image) } }
  }, [path, title, description, image])

  return (
    <>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      {robots && <meta name="robots" content={robots} />}
      <link rel="canonical" href={canonical} />

      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:title" content={ogTitle} />
      <meta name="twitter:description" content={ogDescription} />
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
