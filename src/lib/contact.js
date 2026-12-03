/**
 * Sends the contact form to the PHP mailer that ships with the build
 * (public/api/contact.php → /api/contact.php on cPanel).
 * Returns the state consumed by `useActionState` in <ContactForm>.
 */
export const CONTACT_ENDPOINT = `${import.meta.env.BASE_URL}api/contact.php`

export async function sendContactForm(_previousState, formData) {
  const values = Object.fromEntries(formData)

  if (!values.nombre?.trim() || !values.email?.trim()) {
    return { status: 'error', message: 'Por favor escribe tu nombre y tu email.', values }
  }

  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    })
    const data = await response.json().catch(() => ({}))

    if (!response.ok || !data.ok) {
      return {
        status: 'error',
        message: data.message || 'No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.',
        values,
      }
    }

    return { status: 'success', message: '¡Gracias por tu mensaje! Un asesor se pondrá en contacto contigo muy pronto.' }
  } catch {
    return {
      status: 'error',
      message: 'No pudimos enviar tu mensaje. Revisa tu conexión o escríbenos por WhatsApp.',
      values,
    }
  }
}
