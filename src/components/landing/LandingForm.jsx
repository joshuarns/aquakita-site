import ContactForm from '@/components/forms/ContactForm'
import CrmEmbed from '@/components/landing/CrmEmbed'
import { useLanding } from '@/components/landing/LandingContext'

/**
 * Lead form of a landing page: either our own form (→ /api/contact.php) with the
 * page's placeholders, or the CRM form the page embedded on WordPress.
 */
export default function LandingForm({ form = {} }) {
  const { product, source } = useLanding()

  if (form.crm) return <CrmEmbed src={form.crm} title="Formulario de contacto" />

  return (
    <ContactForm
      variant="landing"
      placeholders={form.placeholders}
      hide={form.hide}
      submitLabel={form.submit}
      source={source}
      product={product}
    />
  )
}
