import Icon from '@/components/icons/Icon'
import Reveal from '@/components/ui/Reveal'
import { stats } from '@/data/home'

export default function Stats() {
  return (
    <Reveal as="section" aria-label="Aquakita en cifras" className="relative z-10 px-[15px]">
      <ul className="container-boxed grid grid-cols-4 rounded-[30px] bg-white pt-10 pr-[30px] pb-[11px] pl-[50px] shadow-card max-lg:grid-cols-2 max-lg:gap-[30px] max-lg:p-10 max-md:grid-cols-1 max-md:p-[30px]">
        {stats.map((stat, i) => (
          <li key={stat.value} className="pr-[30px] max-lg:pr-0">
            <div
              className={`mb-[10px] flex pr-5 max-lg:justify-start max-lg:pr-0 max-md:flex-col max-md:items-center max-md:text-center ${
                i < stats.length - 1 ? 'border-r-2 border-dotted border-[#729f2857] max-lg:border-r-0' : ''
              } ${i === 0 ? 'pr-[19px]' : ''}`}
            >
              <div className={`${i === 0 ? 'w-[32%]' : 'w-[30%]'} shrink-0 max-lg:w-auto max-lg:pr-5 max-md:pr-0`}>
                <Icon name={stat.icon} className="h-[65px] w-auto text-primary" />
              </div>
              <div className="flex-1 max-lg:min-w-0 max-md:mt-[10px]">
                <p className="mb-[10px] font-heading text-stat font-bold text-primary">
                  {stat.value}
                </p>
                <p className="font-heading text-item font-bold text-primary">{stat.label}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
