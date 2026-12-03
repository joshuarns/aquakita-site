import { preload } from 'react-dom'
import Seo from '@/components/seo/Seo'
import { organizationSchema, websiteSchema } from '@/lib/structuredData'
import heroPoster from '@/assets/images/hero/hero-bg.webp'
import Hero from './sections/Hero'
import Stats from './sections/Stats'
import About from './sections/About'
import Attractions from './sections/Attractions'
import Projects from './sections/Projects'
import Turnkey from './sections/Turnkey'
import ContactSection from '@/components/sections/ContactSection'

export default function HomePage() {
  // The hero background is the LCP element: fetch it right away.
  preload(heroPoster, { as: 'image', fetchPriority: 'high' })

  return (
    <>
      <Seo
        title="Aquakita | Fabricante Internacional de Parques Acuáticos"
        description="Diseño y fabricación de parques acuáticos con presencia internacional. Socio oficial de IAAPA y WWA, con 37+ años de experiencia y 2,500+ instalaciones en 4 continentes."
        path="/"
        jsonLd={[organizationSchema, websiteSchema]}
        alternates
      />

      <Hero />
      <Stats />
      <About />
      <Attractions />
      <Projects />
      <Turnkey />
      <ContactSection />
    </>
  )
}
