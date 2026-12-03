import Icon from '@/components/icons/Icon'
import { company, whatsappUrl } from '@/data/site'
import wechatQr from '@/assets/images/misc/wechat-qr.png'

const buttons = [
  { id: 'call', label: 'Call Us', icon: 'Phone', color: 'text-[#00c16e]', href: company.phone.href },
  { id: 'email', label: 'Email Us', icon: 'Envelope', color: 'text-[#0099e5]', href: `mailto:${company.email}` },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'Whatsapp', color: 'text-[#25d366]', href: whatsappUrl(), external: true },
]

// Mobile (< 768px): icon-only 40×40 buttons; the label stays for screen readers.
const buttonClasses =
  'flex min-w-[50px] flex-col items-center justify-center border-b border-[#f0f0f0] bg-white px-[7px] py-2 transition-colors duration-300 hover:bg-[#f7f7f7] max-md:size-10 max-md:min-w-0 max-md:p-2'

const labelClasses = 'mt-0.5 text-16 whitespace-nowrap max-md:sr-only'

/** Vertical stack of quick-contact buttons pinned to the right edge (labels hidden on mobile). */
export default function FloatingContact() {
  return (
    <aside
      aria-label="Contacto rápido"
      className="fixed top-1/2 right-[10px] z-[9999] flex -translate-y-1/2 flex-col rounded-[3px] font-body shadow-[0_0_0_1px_rgb(0_0_0/0.08)]"
    >
      {buttons.map((btn) => (
        <a
          key={btn.id}
          href={btn.href}
          className={`${buttonClasses} first:rounded-t-[3px] text-primary`}
          {...(btn.external && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          <Icon name={btn.icon} className={`size-6 ${btn.color}`} />
          <span className={labelClasses}>{btn.label}</span>
        </a>
      ))}

      {/* WeChat shows its QR code on hover / focus */}
      <button type="button" aria-label="WeChat: ver código QR" className={`${buttonClasses} group relative cursor-pointer rounded-b-[3px] border-b-0 text-[#666]`}>
        <Icon name="Weixin" className="size-6 text-[#7bb32e]" />
        <span className={labelClasses}>WeChat</span>
        <span className="invisible absolute top-1/2 right-[calc(100%+10px)] block -translate-y-1/2 rounded-lg bg-white p-[5px] opacity-0 shadow-[0_2px_5px_rgb(0_0_0/0.1)] transition-opacity duration-300 group-hover:visible group-hover:opacity-100 group-focus:visible group-focus:opacity-100 after:absolute after:top-1/2 after:-right-3 after:-translate-y-1/2 after:border-6 after:border-transparent after:border-l-white">
          <img src={wechatQr} alt="Código QR de WeChat" width="100" height="100" loading="lazy" className="max-w-[100px]" />
        </span>
      </button>
    </aside>
  )
}
