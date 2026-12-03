import SlideIcon from '@/components/icons/SlideIcon'
import Prose from '@/components/services/Prose'
import IconDivider from '@/components/ui/IconDivider'
import MasonryGallery from '@/components/ui/MasonryGallery'

/**
 * Content block with divider, H2, rich text and an optional masonry gallery
 * (used by /accesorios/ and the attraction pages).
 */
export default function CategoryGallery({ id, title, children, html, images }) {
  return (
    <section aria-labelledby={id} className="mb-[110px] px-[15px] max-md:mb-[72px]">
      <div className="container-boxed">
        <div className="flex flex-col gap-5">
          <IconDivider icon={<SlideIcon />} align="start" className="text-[#231f20]" />
          <h2 id={id} className="title-section text-primary">
            {title}
          </h2>
          {/* `html` comes from our own content files (trusted, build-time), never from users */}
          <Prose className="text-ink">{html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : children}</Prose>
        </div>
        {images?.length > 0 && <MasonryGallery images={images} className="mt-[42px] px-[25px] pt-[10px] max-lg:px-0" />}
      </div>
    </section>
  )
}
