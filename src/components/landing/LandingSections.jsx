import { useId } from 'react'
import Icon from '@/components/icons/Icon'
import BlobImage from '@/components/ui/BlobImage'
import IconDivider from '@/components/ui/IconDivider'
import LogoCarousel from '@/components/ui/LogoCarousel'
import WaveShape from '@/components/ui/WaveShape'
import ServiceSection from '@/components/services/ServiceSection'
import LandingButton from '@/components/landing/LandingButton'
import LandingForm from '@/components/landing/LandingForm'
import { FORM_ANCHOR } from '@/components/landing/LandingContext'
import blob from '@/assets/images/masks/blob.svg'
import shape1 from '@/assets/images/masks/landing-shape-1.svg'
import shape4 from '@/assets/images/masks/landing-shape-4.svg'
import brandLogo from '@/assets/images/brand/logo.png'

/**
 * Content blocks of the campaign landing pages (/landing-page/…). Each one mirrors an
 * Elementor section of the original pages; the page data lives in src/data/landings/.
 */

const MASKS = { 'shape-1': shape1, 'shape-4': shape4, 'shape-8': blob }

/** Rich text from WordPress (paragraphs, bold, lists). */
function Html({ html, className = '' }) {
  return (
    <div
      className={`font-heading text-body text-ink [&_b]:font-bold [&_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p:last-child]:mb-0 [&_p]:mb-[15px] [&_strong]:font-bold [&_ul]:mb-[15px] [&_ul]:list-disc [&_ul]:pl-6 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

function Photo({ image, alt, mask, className = '' }) {
  if (!image) return null
  if (mask) return <BlobImage src={image.src} alt={alt} width={image.width} height={image.height} mask={MASKS[mask] ?? blob} className={className} />
  return (
    <img
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
      className={`block h-auto w-full rounded-[30px] object-cover ${className}`}
    />
  )
}

/** Icon from the Elementor page (inline Font Awesome / custom SVG). */
export function SvgIcon({ icon, className = 'size-16' }) {
  if (!icon) return <Icon name="ShieldCheck" className={className} />
  return (
    <svg viewBox={icon.viewBox} fill="currentColor" className={className} aria-hidden="true" focusable="false">
      {icon.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

function CheckList({ items }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 font-heading text-16 leading-[1.5] text-ink">
          <Icon name="Check" className="mt-0.5 size-6 shrink-0 text-primary" />
          <span className="[&_b]:font-bold [&_strong]:font-bold" dangerouslySetInnerHTML={{ __html: item }} />
        </li>
      ))}
    </ul>
  )
}

function SectionTitle({ id, children, className = 'text-primary' }) {
  return (
    <h2 id={id} className={`title-section text-center ${className}`}>
      {children}
    </h2>
  )
}

/* ------------------------------------------------------------------ blocks */

/** White card with 4 figures (+2500 installations…) under the hero. */
export function StatsBlock({ id, items, overlap = false }) {
  return (
    <section id={id} aria-label="Aquakita en cifras" className={`relative z-10 px-[15px] ${overlap ? '-mt-16 max-lg:-mt-24' : 'mt-[75px] max-md:mt-10'}`}>
      <ul className="container-boxed grid grid-cols-4 gap-8 rounded-[30px] bg-white px-[50px] py-10 shadow-[0_10px_25px_-10px_rgb(0_0_0/0.25)] max-lg:grid-cols-2 max-md:grid-cols-1 max-md:px-6">
        {items.map((item) => (
          <li key={item.value} className="flex items-start gap-3 text-primary">
            <SvgIcon icon={item.icon} className="size-16 shrink-0" />
            <p className="flex flex-col gap-2 font-heading font-bold">
              <span className="text-24 leading-[1.1]">{item.value}</span>
              {item.label && <span className="text-16 leading-[1.1]">{item.label}</span>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * Text + masked photo. `layout`:
 * - 'stacked': title on top, then text (60%) and photo (40%)
 * - 'columns': title + text in one column, photo in the other (`reverse` swaps them)
 */
export function SplitBlock({ id, title, html, subtitle, list, image, mask, alt, layout = 'columns', reverse = false }) {
  const titleId = useId()
  const text = (
    <div className="flex flex-col gap-5">
      {layout === 'columns' && title && <SectionTitle id={titleId}>{title}</SectionTitle>}
      {html && <Html html={html} className="text-center" />}
      {subtitle && <h3 className="text-center font-heading text-24 leading-[1.2] font-bold text-primary">{subtitle}</h3>}
      {list && <CheckList items={list} />}
    </div>
  )

  return (
    <section id={id} aria-labelledby={title ? titleId : undefined} className={`px-[15px] ${layout === 'stacked' ? 'mt-[130px] mb-[50px] max-md:mt-20' : 'my-[60px]'}`}>
      <div className="container-boxed">
        {layout === 'stacked' && title && <SectionTitle id={titleId}>{title}</SectionTitle>}
        <div className={`flex items-center gap-[30px] max-lg:flex-col ${layout === 'stacked' ? 'mt-10' : ''} ${reverse ? 'flex-row-reverse' : ''}`}>
          <div className={`p-[10px] max-lg:w-full ${image ? (layout === 'stacked' ? 'w-[60%]' : 'w-1/2') : 'w-full'}`}>{text}</div>
          {image && (
            <div className={`p-[10px] max-lg:w-full max-lg:max-w-[560px] ${layout === 'stacked' ? 'w-[40%]' : 'w-1/2'}`}>
              <Photo image={image} alt={alt ?? title} mask={mask} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/** Blue section with product cards ("Tipos de…"); cards may carry a "Cotizar" button. */
export function CardsBlock({ id, title, cards }) {
  const titleId = useId()
  const cols = cards.length === 2 ? 'grid-cols-2' : cards.length === 4 ? 'grid-cols-4' : 'grid-cols-3'

  return (
    <ServiceSection tone="dark" id={id} aria-labelledby={titleId}>
      <div className="flex flex-col items-center gap-5 text-center">
        <IconDivider icon="Explore" />
        <SectionTitle id={titleId} className="text-white">
          {title}
        </SectionTitle>
      </div>
      <ul className={`mt-10 grid gap-[30px] ${cols} max-lg:grid-cols-2 max-md:grid-cols-1`}>
        {cards.map((card) => (
          <li key={card.title} className="flex flex-col rounded-[30px] bg-white p-[10px]">
            <article className="flex flex-1 flex-col overflow-hidden rounded-[30px] text-ink">
              <div className="aspect-[330/250] overflow-hidden">
                <img
                  src={card.image.src}
                  alt={card.title}
                  width={card.image.width}
                  height={card.image.height}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-[1500ms] hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col items-center gap-4 bg-mist px-[10px] py-4 text-center">
                <h3 className="font-heading text-24 leading-[1.1] font-bold text-primary">{card.title}</h3>
                {card.text && <p className="font-heading text-16 leading-[1.3] font-semibold text-[#292929]">{card.text}</p>}
                {card.button && <LandingButton label={card.button} product={card.title} variant="primary" className="mt-auto" />}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </ServiceSection>
  )
}

/** "Características…" / "¿Por qué elegir…?" — masked photo + check list. */
export function ChecklistBlock({ id, title, html, items, image, mask, alt, layout = 'stacked' }) {
  const titleId = useId()
  const stacked = layout === 'stacked'

  return (
    <section id={id} aria-labelledby={titleId} className={`px-[15px] ${stacked ? 'pt-[23px] pb-[25px]' : 'my-[50px]'}`}>
      <div className="container-boxed">
        {stacked && (
          <div className="flex flex-col items-center gap-5 text-center">
            <IconDivider icon="Explore" className="text-primary" />
            <SectionTitle id={titleId}>{title}</SectionTitle>
          </div>
        )}
        <div className={`flex items-center gap-[30px] max-lg:flex-col ${stacked ? 'mt-10' : ''}`}>
          <div className={`p-[10px] max-lg:w-full max-lg:max-w-[640px] ${stacked ? 'w-[60%]' : 'w-1/2'}`}>
            <Photo image={image} alt={alt ?? title} mask={mask} />
          </div>
          <div className={`flex flex-col gap-5 p-[10px] max-lg:w-full max-lg:max-w-[640px] ${stacked ? 'w-[40%]' : 'w-1/2'}`}>
            {!stacked && <SectionTitle id={titleId}>{title}</SectionTitle>}
            {html && <Html html={html} className="text-center" />}
            <CheckList items={items} />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Full-width photo band with a big claim (and optionally a button). */
export function BannerBlock({ id, image, title, text, button, overlay = 'gradient' }) {
  const titleId = useId()
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="relative isolate bg-accent bg-cover bg-center px-[15px] pt-[95px] pb-[140px] max-md:pt-[70px] max-md:pb-[100px]"
      style={{ backgroundImage: `url(${image.src})` }}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 ${overlay === 'gradient' ? 'bg-linear-to-b from-black/25 to-accent' : 'bg-accent opacity-[0.51]'}`}
      />
      <WaveShape position="top" height="h-[80px] max-md:h-[50px]" />
      <div className="container-boxed flex min-h-[437px] items-center max-md:min-h-[320px]">
        <div className="flex w-full flex-col items-center gap-5 px-10 text-center max-md:px-0">
          <h2 id={titleId} className="font-heading text-display font-extrabold text-white text-shadow-hero">
            {title}
          </h2>
          {text && <p className="font-heading text-24 leading-[1.2] font-bold text-white max-md:text-16">{text}</p>}
          <IconDivider icon="Explore" />
          {button && <LandingButton label={button} variant="secondary" />}
        </div>
      </div>
      <WaveShape position="bottom" height="h-[70px] max-md:h-[50px]" />
    </section>
  )
}

/** Closing lead form card (logo + pitch on the right). Every CTA of the page scrolls here. */
export function FormCardBlock({ logo, title, subtitle, html, form = {} }) {
  const titleId = useId()
  return (
    <section id={FORM_ANCHOR} aria-labelledby={titleId} className="scroll-mt-10 bg-white px-[15px] pb-[100px]">
      <div className="container-boxed relative z-10 -mt-[120px] flex items-center gap-[60px] rounded-[30px] bg-white p-[50px] shadow-panel max-lg:flex-col-reverse max-lg:gap-10 max-md:-mt-[60px] max-md:px-5 max-md:py-10">
        <div className="w-1/2 max-lg:w-full">
          <LandingForm form={form} />
        </div>
        <div className="flex w-1/2 flex-col items-center gap-5 text-center max-lg:w-full">
          <img src={logo?.src ?? brandLogo} alt="" width={logo?.width ?? 181} height={logo?.height ?? 150} loading="lazy" className="h-[150px] w-auto" />
          <IconDivider icon="Explore" className="text-[#51a4d6]" />
          <h2 id={titleId} className="font-heading text-24 leading-[1.2] font-bold text-primary">
            {title}
          </h2>
          {subtitle && <p className="font-heading text-24 leading-[1.2] font-bold text-primary">{subtitle}</p>}
          {html && <Html html={html} className="font-bold" />}
        </div>
      </div>
    </section>
  )
}

/** Frequently asked questions (native <details>, also published as FAQPage JSON-LD). */
export function FaqBlock({ id, title, items }) {
  const titleId = useId()
  return (
    <section id={id} aria-labelledby={titleId} className="mb-20 px-[10px]">
      <div className="container-boxed">
        <SectionTitle id={titleId}>{title}</SectionTitle>
        <div className="mt-5 flex flex-col gap-[10px]">
          {items.map((item, i) => (
            <details key={item.q} open={i === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-[5px] bg-[#0082b8] px-5 py-[15px] font-body text-16 leading-[1.4] text-white transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden">
                <Icon name="CaretDown" className="size-4 shrink-0 -rotate-90 transition-transform group-open:rotate-0" />
                {item.q}
              </summary>
              <Html html={item.a} className="px-[11px] py-4 font-medium" />
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** "Sobre Aquakita": photo collage (or video) + text and the "+37 años" badge. */
export function AboutBlock({ id, images, video, kicker, title, text, badge }) {
  const titleId = useId()
  const [a, b, c] = images
  return (
    <section id={id} aria-labelledby={titleId} className="mt-[130px] mb-[50px] px-[15px] max-md:mt-20">
      <div className="container-boxed flex items-center gap-10 max-lg:flex-col">
        <div className="grid w-[60%] grid-cols-[315fr_354fr] gap-[15px] max-lg:w-full">
          <div className="flex flex-col justify-center gap-[15px]">
            {a && <img src={a.src} alt="" width={a.width} height={a.height} loading="lazy" className="aspect-[315/238] w-full rounded-[45%_5%_5%_45%] object-cover" />}
            {b && <img src={b.src} alt="" width={b.width} height={b.height} loading="lazy" className="aspect-[315/183] w-full rounded-[5%_5%_45%_45%] object-cover" />}
          </div>
          {video ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video}`}
              title={title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="aspect-[354/500] w-full rounded-[5%_45%_45%_5%]"
            />
          ) : (
            c && <img src={c.src} alt="" width={c.width} height={c.height} loading="lazy" className="aspect-[354/500] w-full rounded-[5%_45%_45%_5%] object-cover" />
          )}
        </div>
        <div className="flex w-[40%] flex-col items-center gap-5 text-center max-lg:w-full">
          <h2 id={titleId} className="font-heading text-32 leading-[1.1] font-bold text-primary">
            {kicker}
          </h2>
          <h3 className="font-heading text-24 leading-[1.1] font-bold text-ink">{title}</h3>
          <p className="font-body text-16 leading-[1.5] text-ink">{text}</p>
          {badge && (
            <p className="w-full rounded-[0_0_50%_50%] bg-accent px-[30px] pt-[9px] pb-5 font-heading text-24 leading-[1.1] font-bold text-white">{badge}</p>
          )}
        </div>
      </div>
    </section>
  )
}

/** "Nuestras soluciones…": blue section with icon + text + photo cards and a "Cotizar" button. */
export function SolutionsBlock({ id, title, subtitle, items }) {
  const titleId = useId()
  return (
    <ServiceSection tone="dark" id={id} aria-labelledby={titleId}>
      <div className="flex flex-col items-center gap-5 text-center">
        <h2 id={titleId} className="font-heading text-32 leading-[1.1] font-bold text-white">
          {title}
        </h2>
        {subtitle && <p className="font-heading text-24 leading-[1.2] font-bold text-white max-md:text-16">{subtitle}</p>}
      </div>
      <ul className="mt-10 grid grid-cols-3 gap-[30px] max-lg:grid-cols-2 max-md:grid-cols-1">
        {items.map((item) => (
          <li key={item.title} className="flex flex-col gap-5 rounded-[30px] bg-white p-[25px] pb-[10px]">
            {item.icon && <img src={item.icon.src} alt="" width={item.icon.width} height={item.icon.height} loading="lazy" className="mx-auto h-[95px] w-auto object-contain" />}
            <h3 className="text-center font-heading text-24 leading-[1.1] font-bold text-primary">{item.title}</h3>
            {item.text && <Html html={item.text} className="leading-[1.6]" />}
            <div className="relative mt-auto -mx-[15px] overflow-hidden rounded-[30px]">
              <img src={item.image.src} alt={item.title} width={item.image.width} height={item.image.height} loading="lazy" className="aspect-[330/280] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-5 flex justify-center">
                <LandingButton label={item.button ?? 'Cotizar'} product={item.title} variant="primary" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </ServiceSection>
  )
}

/** "Proyectos globales…": white card with client logos carousel. */
export function LogosBlock({ id, image, title, subtitle, logos }) {
  const titleId = useId()
  return (
    <section id={id} aria-labelledby={titleId} className="bg-white bg-cover bg-center px-[15px] pt-[75px] pb-[100px]" style={image ? { backgroundImage: `url(${image.src})` } : undefined}>
      <div className="container-boxed flex flex-col items-center gap-5 rounded-[25px] bg-white px-5 pt-[30px] pb-5 text-center">
        <img src={brandLogo} alt="" width="181" height="150" loading="lazy" className="h-[150px] w-auto" />
        <h2 id={titleId} className="font-heading text-32 leading-[1.1] font-bold text-primary">
          {title}
        </h2>
        {subtitle && <p className="font-heading text-24 leading-[1.1] font-bold text-ink max-md:text-16">{subtitle}</p>}
        <div className="w-full max-w-[855px]">
          <LogoCarousel items={logos.map((item) => ({ name: item.name, logo: item.logo.src }))} label="Clientes de Aquakita" />
        </div>
      </div>
    </section>
  )
}

/** "Proyectos recientes": title + button and three photos over a blue band. */
export function ProjectsBlock({ id, title, subtitle, button, images }) {
  const titleId = useId()
  return (
    <section id={id} aria-labelledby={titleId} className="relative isolate px-[15px] pb-[150px] max-md:pb-20">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[301px] bg-accent">
        <WaveShape position="top" height="h-[80px] max-md:h-[50px]" />
        <WaveShape position="bottom" height="h-[80px] max-md:h-[50px]" />
      </div>
      <div className="container-boxed">
        <div className="flex items-center justify-between gap-8 max-md:flex-col max-md:text-center">
          <div className="flex flex-col gap-5">
            <h2 id={titleId} className="font-heading text-32 leading-[1.1] font-bold text-primary">
              {title}
            </h2>
            {subtitle && <p className="font-heading text-24 leading-[1.1] font-bold text-ink max-md:text-16">{subtitle}</p>}
          </div>
          {button && <LandingButton label={button} variant="accent" />}
        </div>
        <ul className="mt-5 grid grid-cols-3 gap-5 max-md:grid-cols-1">
          {images.map((image, i) => (
            <li key={image.src} className="p-[10px]">
              <img src={image.src} alt={`${title} – proyecto ${i + 1}`} width={image.width} height={image.height} loading="lazy" className="aspect-[360/470] w-full rounded-[30px] object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Title + intro + grid of short items (Diseño: "Conoce nuestros servicios"). */
export function ServicesBlock({ id, title, text, items }) {
  const titleId = useId()
  return (
    <section id={id} aria-labelledby={titleId} className="my-[60px] scroll-mt-24 px-[15px]">
      <div className="container-boxed flex flex-col items-center gap-5 text-center">
        <h2 id={titleId} className="font-heading text-32 leading-[1.1] font-bold text-primary">
          {title}
        </h2>
        {text && <p className="max-w-[900px] font-body text-16 leading-[1.6] text-ink">{text}</p>}
        <ul className="mt-5 grid w-full grid-cols-3 gap-[30px] max-lg:grid-cols-2 max-md:grid-cols-1">
          {items.map((item) => (
            <li key={item.title} className="flex flex-col gap-3 rounded-[30px] bg-mist p-6">
              <h3 className="font-heading text-24 leading-[1.1] font-bold text-primary">{item.title}</h3>
              <p className="font-body text-16 leading-[1.5] text-ink">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Plain text section (heading, subheading, paragraphs) with an optional custom HTML part and button. */
export function TextBlock({ id, title, subtitle, html, embed, button }) {
  const titleId = useId()
  return (
    <section id={id} aria-labelledby={titleId} className="my-[60px] scroll-mt-24 px-[15px]">
      <div className="container-boxed flex flex-col items-center gap-5 text-center">
        <h2 id={titleId} className="font-heading text-32 leading-[1.1] font-bold text-primary">
          {title}
        </h2>
        {subtitle && <p className="font-heading text-24 leading-[1.2] font-bold text-ink max-md:text-16">{subtitle}</p>}
        {html && <Html html={html} className="max-w-[1000px]" />}
        {embed && <HtmlEmbed html={embed} />}
        {button && <LandingButton label={button} variant="accent" />}
      </div>
    </section>
  )
}

/** Custom HTML/CSS section built by hand in WordPress (kept as-is). */
export function HtmlBlock({ id, html }) {
  return (
    <section id={id} className="my-[60px] scroll-mt-24 px-[15px]">
      <div className="container-boxed">
        <HtmlEmbed html={html} />
      </div>
    </section>
  )
}

function HtmlEmbed({ html }) {
  return <div className="w-full text-left" dangerouslySetInnerHTML={{ __html: html }} />
}

/** Sticky in-page navigation (Diseño de parques acuáticos). */
export function LandingNav({ links }) {
  return (
    <nav aria-label="Secciones" className="sticky top-0 z-50 bg-white/95 px-[15px] shadow-[0_2px_10px_rgb(0_0_0/0.08)] backdrop-blur">
      <ul className="container-boxed flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-3 max-lg:flex-nowrap max-lg:justify-start max-lg:overflow-x-auto">
        {links.map((link) => (
          <li key={link.href} className="shrink-0">
            <a href={link.href} className="font-heading text-16 leading-[1.2] font-semibold text-accent transition-colors hover:text-primary">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
