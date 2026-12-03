import { useCallback, useMemo, useState } from 'react'
import Seo from '@/components/seo/Seo'
import CrmEmbed from '@/components/landing/CrmEmbed'
import { FORM_ANCHOR, LandingContext } from '@/components/landing/LandingContext'
import LandingHero from '@/components/landing/LandingHero'
import {
  AboutBlock,
  BannerBlock,
  CardsBlock,
  ChecklistBlock,
  FaqBlock,
  FormCardBlock,
  HtmlBlock,
  LandingNav,
  LogosBlock,
  ProjectsBlock,
  ServicesBlock,
  SolutionsBlock,
  SplitBlock,
  StatsBlock,
  TextBlock,
} from '@/components/landing/LandingSections'
import { SITE_URL } from '@/data/site'
import { organizationSchema } from '@/lib/structuredData'

const BLOCKS = {
  hero: LandingHero,
  stats: StatsBlock,
  split: SplitBlock,
  cards: CardsBlock,
  checklist: ChecklistBlock,
  banner: BannerBlock,
  form: FormCardBlock,
  faq: FaqBlock,
  about: AboutBlock,
  solutions: SolutionsBlock,
  logos: LogosBlock,
  projects: ProjectsBlock,
  services: ServicesBlock,
  text: TextBlock,
  html: HtmlBlock,
}

const stripTags = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/**
 * One template for the 26 campaign landing pages (/landing-page/<slug>/). The page
 * data (src/data/landings/<slug>.js) is a list of blocks rendered in order.
 */
export default function LandingPage({ path, page }) {
  const { seo, nav, widgets = [], blocks } = page
  const [product, setProduct] = useState()

  const quote = useCallback((name) => {
    setProduct(`Me interesa cotizar: ${name}`)
    document.getElementById(FORM_ANCHOR)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])
  const context = useMemo(() => ({ product, quote, source: `${SITE_URL}${path}` }), [product, quote, path])

  const faq = blocks.find((block) => block.type === 'faq')

  return (
    <LandingContext value={context}>
      <Seo
        title={seo.title}
        description={seo.description}
        path={path}
        image={seo.image}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_URL}${path}#webpage`,
            url: `${SITE_URL}${path}`,
            name: seo.title,
            description: seo.description,
            inLanguage: 'es',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
          },
          ...(faq
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: faq.items.map((item) => ({
                    '@type': 'Question',
                    name: item.q,
                    acceptedAnswer: { '@type': 'Answer', text: stripTags(item.a) },
                  })),
                },
              ]
            : []),
          organizationSchema,
        ]}
      />

      {nav && <LandingNav links={nav} />}

      {blocks.map(({ type, ...props }, i) => {
        const Block = BLOCKS[type]
        return Block ? <Block key={`${type}-${i}`} {...props} /> : null
      })}

      {widgets.map((src) => (
        <CrmEmbed key={src} src={src} floating />
      ))}
    </LandingContext>
  )
}
