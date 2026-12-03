import { Outlet, ScrollRestoration } from 'react-router'
import FloatingContact from '@/components/layout/FloatingContact'
import WhatsAppChat from '@/components/layout/WhatsAppChat'

/**
 * Layout of the campaign landing pages (/landing-page/…): like on WordPress they have
 * no site header or footer, only the page itself plus the quick-contact buttons.
 */
export default function LandingLayout() {
  return (
    <>
      <main id="contenido">
        <Outlet />
      </main>
      <FloatingContact />
      <WhatsAppChat />
      <ScrollRestoration />
    </>
  )
}
