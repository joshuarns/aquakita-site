import { useState } from 'react'
import ButtonLink from '@/components/ui/ButtonLink'
import Lightbox from '@/components/ui/Lightbox'
import LogoCarousel from '@/components/ui/LogoCarousel'
import { clients, clientsIntro, recentProjects, recentProjectsIntro } from '@/data/home'
import logo from '@/assets/images/brand/logo.png'
import worldBackground from '@/assets/images/backgrounds/projects-bg.jpg'

export default function Projects() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section
      aria-labelledby="clients-title"
      className="bg-white bg-center bg-no-repeat px-[15px] pt-[75px] pb-[100px]"
      style={{ backgroundImage: `url(${worldBackground})` }}
    >
      <div className="container-boxed flex flex-col items-center rounded-[25px] pt-[30px] pb-5 text-center max-md:px-5 max-md:py-10">
        <img src={logo} alt="Logotipo de Aquakita" width="181" height="150" loading="lazy" className="mb-5 w-[181px]" />

        <h2 id="clients-title" className="title-section mb-5 text-primary">
          {clientsIntro.title}
        </h2>
        <p className="lead mb-[35px] text-ink">{clientsIntro.description}</p>

        <div className="w-3/4 max-md:w-full">
          <LogoCarousel items={clients} label="Clientes de Aquakita" />
        </div>

        <h2 className="title-section mt-[50px] mb-5 text-primary">{recentProjectsIntro.title}</h2>
        <p className="lead mb-[15px] text-ink">{recentProjectsIntro.description}</p>

        <ul className="my-10 grid w-full grid-cols-3 gap-5 max-md:grid-cols-1">
          {recentProjects.map((project, i) => (
            <li key={project.name}>
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Ver ${project.name}`}
                className="group relative block aspect-[367/478] w-full cursor-zoom-in overflow-hidden rounded-[30px]"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width="460"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-[800ms] group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-black/0 transition-colors duration-[800ms] group-hover:bg-black/50" />
              </button>
            </li>
          ))}
        </ul>

        <ButtonLink to={recentProjectsIntro.cta.to} className="mt-5">
          {recentProjectsIntro.cta.label}
        </ButtonLink>
      </div>

      <Lightbox images={recentProjects} index={lightbox} onChange={setLightbox} />
    </section>
  )
}
