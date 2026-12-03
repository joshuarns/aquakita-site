import Icon from '@/components/icons/Icon'
import IconDivider from '@/components/ui/IconDivider'
import BlobImage from '@/components/ui/BlobImage'

/** "¿Por qué elegir…?" / "Beneficios…" — masked photo + check list. */
export default function Benefits({ id = 'beneficios', title, image, imageAlt, items }) {
  return (
    <section aria-labelledby={id} className="px-[15px] pt-[23px] pb-[25px]">
      <div className="container-boxed">
        <div className="flex flex-col items-center gap-5 text-center">
          <IconDivider icon="Explore" className="text-primary" />
          <h2 id={id} className="title-section text-primary">
            {title}
          </h2>
        </div>
        <div className="mt-10 flex items-center max-lg:flex-col max-lg:gap-8">
          {image && (
            <div className="w-[60%] p-[10px] max-lg:w-full max-lg:max-w-[640px]">
              <BlobImage src={image.src} alt={imageAlt} width={image.width} height={image.height} />
            </div>
          )}
          <ul className="flex w-[40%] flex-col gap-4 p-[10px] max-lg:w-full max-lg:max-w-[640px]">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3 font-heading text-16 leading-[1.5] text-ink">
                <Icon name="Check" className="mt-0.5 size-6 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
