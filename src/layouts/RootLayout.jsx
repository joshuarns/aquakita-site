import { Outlet, ScrollRestoration } from 'react-router'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingContact from '@/components/layout/FloatingContact'
import WhatsAppChat from '@/components/layout/WhatsAppChat'

export default function RootLayout() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-accent"
      >
        Saltar al contenido
      </a>
      <div className="relative">
        <Header />
        <main id="contenido">
          <Outlet />
        </main>
      </div>
      <Footer />
      <FloatingContact />
      <WhatsAppChat />
      <ScrollRestoration />
    </>
  )
}
