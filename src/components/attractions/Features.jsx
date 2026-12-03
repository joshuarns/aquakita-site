/** "Características" — row of bordered cards with an icon and a label. */
export default function Features({ id = 'caracteristicas', kicker, title, items }) {
  return (
    <section aria-labelledby={id} className="mb-[110px] px-[15px] max-md:mb-[72px]">
      <div className="container-boxed">
        <p className="mb-5 font-heading text-16 leading-[1.2] font-bold text-ink">{kicker}</p>
        <h2 id={id} className="title-section text-primary">
          {title}
        </h2>
        <ul className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-[30px] max-md:grid-cols-2 max-md:gap-4">
          {items.map((item) => (
            <li key={item.label} className="flex flex-col items-center gap-4 rounded-[30px] border border-gray-ui/70 px-6 py-8 text-center">
              {item.icon && <img src={item.icon} alt="" width="119" height="115" loading="lazy" className="h-[88px] w-auto" />}
              <span className="font-body text-16 text-black">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
