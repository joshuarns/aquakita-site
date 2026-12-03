import { Link } from 'react-router'
import IconDivider from '@/components/ui/IconDivider'
import Reveal from '@/components/ui/Reveal'
import ServiceSection from '@/components/services/ServiceSection'

/** "Tipos de …" — blue section with a 3-column grid of linked cards. */
export default function TypeCards({ id = 'tipos', title, cards }) {
  return (
    <ServiceSection tone="dark" aria-labelledby={id}>
      <div className="flex flex-col items-center gap-5 text-center">
        <IconDivider icon="Explore" />
        <h2 id={id} className="title-section text-white">
          {title}
        </h2>
      </div>
      <ul className="mt-10 grid grid-cols-3 gap-y-10 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-8">
        {cards.map((card) => (
          <Reveal key={card.to} as="li" className="mr-[30px] max-lg:mx-[10px] max-md:mx-0">
            <TypeCard {...card} />
          </Reveal>
        ))}
      </ul>
    </ServiceSection>
  )
}

function TypeCard({ title, description, to, image }) {
  return (
    <article className="flex h-full flex-col rounded-[30px] bg-white p-[10px]">
      <Link to={to} className="group flex flex-1 flex-col overflow-hidden rounded-[30px] text-ink">
        <div className="relative aspect-[330/250] overflow-hidden">
          <img
            src={image.src}
            alt={title}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
          />
        </div>
        <div className="flex flex-1 flex-col items-center gap-4 bg-mist px-[10px] py-4 text-center">
          <h3 className="text-card font-bold text-primary">{title}</h3>
          <p className="font-heading text-16 leading-[1.3] font-semibold text-[#292929]">{description}</p>
          <span className="mt-auto rounded-[30px] border-2 border-primary bg-primary px-5 py-[10px] font-heading text-16 leading-[1.2] font-semibold text-white transition-colors duration-300 group-hover:border-secondary group-hover:bg-secondary">
            VER MÁS
          </span>
        </div>
      </Link>
    </article>
  )
}
