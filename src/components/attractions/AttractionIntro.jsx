import Prose from '@/components/services/Prose'
import BlobImage from '@/components/ui/BlobImage'

/** Icon + intro text on the left; organic-masked photo or a YouTube video on the right. */
export default function AttractionIntro({ icon, html, image, imageAlt, video, videoTitle }) {
  return (
    <section aria-label="Introducción" className="mt-[130px] mb-[50px] px-[15px] max-md:mt-[90px]">
      <div className="container-boxed flex items-center max-lg:flex-col-reverse max-lg:gap-8">
        <div className={`flex ${video ? 'w-[60%]' : 'w-[40%]'} flex-col items-center gap-5 p-[15px] text-center max-lg:w-full max-lg:max-w-[640px]`}>
          {icon && <img src={icon.src} alt="" width="150" height="150" loading="lazy" className="size-[150px] object-contain" />}
          {/* trusted build-time content */}
          <Prose className="text-ink">
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </Prose>
        </div>
        {video ? (
          <div className="w-[40%] p-[15px] max-lg:w-full max-lg:max-w-[640px]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video}?rel=0`}
              title={`Video: ${videoTitle}`}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="aspect-[433/460] w-full rounded-[30px] border-0"
            />
          </div>
        ) : (
          image && (
            <div className="w-[60%] p-[15px] max-lg:w-full max-lg:max-w-[640px]">
              <BlobImage src={image.src} alt={imageAlt} width={image.width} height={image.height} priority />
            </div>
          )
        )}
      </div>
    </section>
  )
}
