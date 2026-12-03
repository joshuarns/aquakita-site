import { useEffect, useId, useState } from 'react'
import Icon from '@/components/icons/Icon'
import { whatsappUrl } from '@/data/site'

/**
 * Floating WhatsApp chat (replaces the "Joinchat" WordPress plugin): a green button
 * with an unread badge that opens a small chat card with a welcome message.
 */
export default function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(false)
  const [visible, setVisible] = useState(false)
  const titleId = useId()

  // The plugin shows the button after a 1s delay.
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const toggle = () => {
    setOpen((v) => !v)
    setSeen(true)
  }

  return (
    <div
      className={`fixed bottom-5 left-5 z-[9000] font-body transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {/* Chat card */}
      <section
        aria-labelledby={titleId}
        aria-hidden={!open}
        className={`absolute bottom-[calc(100%+14px)] left-0 w-[min(360px,calc(100vw-40px))] origin-bottom-left overflow-hidden rounded-[18px] bg-white shadow-[0_2px_6px_rgb(0_0_0/0.25),0_8px_30px_rgb(0_0_0/0.15)] transition-all duration-300 ${
          open ? 'visible scale-100 opacity-100' : 'invisible scale-90 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between bg-[#25d366] px-5 py-4 text-white">
          <span id={titleId} className="flex items-center gap-2 text-16 font-semibold">
            <Icon name="Whatsapp" className="size-6" /> WhatsApp
          </span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="grid size-7 place-items-center rounded-full bg-black/10 hover:bg-black/20">
            <Icon name="Xmark" className="size-3.5" />
          </button>
        </div>

        <div className="bg-[#efeae2] p-5">
          <p className="relative rounded-[0_18px_18px_18px] bg-white px-4 py-3 text-16 leading-[1.45] text-[#303030] shadow-sm">
            Hola 👋
            <br />
            <br />
            ¿Necesitas información sobre Aquakita?
            <br />
            <br />
            Podemos asesorarte en el desarrollo de tu proyecto. Haz clic en el botón “Abrir chat” para comunicarte con un asesor.
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 ml-auto flex w-max items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-16 font-semibold text-white shadow hover:bg-[#1fb855]"
          >
            Abrir chat <Icon name="Whatsapp" className="size-5" />
          </a>
        </div>
      </section>

      {/* Launcher */}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? 'Cerrar chat' : 'Abrir chat'}
        className="relative grid size-[60px] place-items-center rounded-full bg-[#25d366] text-white shadow-[0_1px_6px_rgb(0_0_0/0.06),0_2px_32px_rgb(0_0_0/0.16)] transition-transform hover:scale-105"
      >
        <Icon name={open ? 'Xmark' : 'Whatsapp'} className={open ? 'size-6' : 'size-[34px]'} />
        {!seen && (
          <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-[#ff4031] text-16 font-bold text-white ring-2 ring-white">
            1
          </span>
        )}
      </button>
    </div>
  )
}
