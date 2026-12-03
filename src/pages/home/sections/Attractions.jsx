import { Link } from 'react-router'
import IconDivider from '@/components/ui/IconDivider'
import Reveal from '@/components/ui/Reveal'
import WaveShape from '@/components/ui/WaveShape'
import { attractions, attractionsIntro } from '@/data/home'
import palmsBottom from '@/assets/images/backgrounds/attractions-bottom.png'
import leafLeft from '@/assets/images/backgrounds/attractions-left.png'
import leafRight from '@/assets/images/backgrounds/attractions-right.png'

export default function Attractions() {
  return (
    <section
      aria-labelledby="attractions-title"
      className="relative mt-[100px] bg-accent bg-bottom bg-no-repeat px-[15px] pt-[50px] pb-[120px]"
      style={{ backgroundImage: `url(${palmsBottom})` }}
    >
      <WaveShape position="top" height="h-[80px] max-md:h-[50px]" />

      <div className="container-boxed relative pt-20">
        {/* Decorative leaves on the top corners */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-no-repeat"
          style={{ backgroundImage: `url(${leafRight})`, backgroundPosition: 'top right' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-no-repeat opacity-80"
          style={{ backgroundImage: `url(${leafLeft})`, backgroundPosition: 'top left' }}
        />

        <div className="relative flex flex-col items-center gap-5 text-center">
          <IconDivider icon="Explore" />
          <h2 id="attractions-title" className="title-section text-white">
            {attractionsIntro.title}
          </h2>
          <p className="lead mb-[35px] text-white">{attractionsIntro.description}</p>
        </div>

        <ul className="relative mt-10 grid grid-cols-3 gap-y-10 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-[30px]">
          {attractions.map((item) => (
            <Reveal key={item.title} as="li" className="mr-[30px] max-lg:mr-[10px] max-lg:ml-[10px] max-md:mx-0">
              <AttractionCard {...item} />
            </Reveal>
          ))}
        </ul>
      </div>

      <WaveShape position="bottom" height="h-[80px] max-md:h-[50px]" />
    </section>
  )
}

function AttractionCard({ title, icon, image, alt, to, tone }) {
  return (
    <article className="relative h-full rounded-[30px] bg-white p-[10px]">
      <div className="relative isolate px-[15px] pt-[15px] pb-[25px] text-center">
        {/* Same icon, large and faded, in the bottom-right corner */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-size-[38%_auto] bg-right-bottom bg-no-repeat opacity-10"
          style={{ backgroundImage: `url(${icon})` }}
        />
        <img src={icon} alt="" width="105" height="105" loading="lazy" decoding="async" className="mx-auto mb-[10px] w-[35%]" />
        <h3
          className={`text-card font-bold tracking-[1.1px] ${
            tone === 'accent' ? 'text-accent' : 'text-primary'
          }`}
        >
          {title}
        </h3>
      </div>

      <Link
        to={to}
        aria-label={`Conoce ${title}`}
        className="group relative flex min-h-[280px] items-end justify-center overflow-hidden rounded-[30px] p-[10px]"
      >
        <img
          src={image}
          alt={alt}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
        />
        <span className="relative rounded-[30px] border-2 border-white bg-primary px-5 py-3 font-heading text-16 leading-[1.1] font-bold text-white transition-all duration-1000 group-hover:scale-110 group-hover:bg-secondary">
          CONÓCELOS
        </span>
      </Link>
    </article>
  )
}
