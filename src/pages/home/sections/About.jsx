import Icon from '@/components/icons/Icon'
import { about } from '@/data/home'

export default function About() {
  const { images } = about

  return (
    <section aria-labelledby="about-title" className="mt-[130px] mb-[50px] bg-white px-[15px]">
      <div className="container-boxed flex items-center max-lg:flex-col-reverse max-lg:gap-[50px]">
        {/* Images */}
        <div className="flex w-[60%] items-center max-lg:w-full max-md:flex-col max-md:gap-[25px]">
          <div className="flex w-[46%] flex-col gap-[15px] self-start max-md:w-full max-lg:self-center">
            <img
              src={images.top.src}
              alt={images.top.alt}
              width="768"
              height="580"
              loading="lazy"
              className="w-full rounded-[45%_5%_5%_45%]"
            />
            <img
              src={images.bottom.src}
              alt={images.bottom.alt}
              width="400"
              height="266"
              loading="lazy"
              className="ml-10 w-[calc(100%-40px)] rounded-[5%_5%_45%_45%] object-cover max-md:ml-0 max-md:w-full"
            />
          </div>
          <div className="w-[54%] pl-[14px] max-md:w-full max-md:pl-0">
            <img
              src={images.main.src}
              alt={images.main.alt}
              width="1920"
              height="1080"
              loading="lazy"
              className="h-[500px] w-full rounded-[5%_45%_45%_5%] object-cover"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="ml-5 flex w-[40%] flex-col items-center text-center max-lg:ml-0 max-lg:w-full">
          <p className="mb-5 font-heading text-kicker font-bold text-primary">{about.kicker}</p>
          <h2 id="about-title" className="mb-5 text-subtitle font-bold text-ink">
            {about.title}
          </h2>
          <p className="mb-5 font-body text-16 leading-[1.5] text-ink">{about.description}</p>

          <div className="mb-[19px] grid w-full grid-cols-2 max-lg:pr-[200px] max-md:grid-cols-1 max-md:gap-[13px] max-md:pr-0">
            {about.services.map((column, i) => (
              <ul key={i} className="mr-[10px] flex flex-col gap-[13px] max-md:mr-0">
                {column.map((service) => (
                  <li key={service} className="flex items-center gap-[10px] text-left">
                    <Icon name="CheckCircle" className="size-5 shrink-0 text-accent" />
                    <span className="font-heading text-item font-bold text-accent">{service}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div className="mb-[30px] ml-5 w-[calc(100%-20px)] rounded-[0_0_50%_50%] border-t-[5px] border-primary bg-accent px-[30px] pt-[9px] pb-5 max-lg:mx-0 max-lg:w-full max-md:mt-[30px]">
            <p className="font-heading text-badge font-bold text-white">{about.badge}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
