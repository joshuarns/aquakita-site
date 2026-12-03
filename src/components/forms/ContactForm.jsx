import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { sendContactForm } from '@/lib/contact'

const fields = [
  { name: 'nombre', placeholder: 'Nombre Completo', autoComplete: 'name', required: true },
  { name: 'empresa', placeholder: 'Empresa', autoComplete: 'organization' },
  { name: 'email', placeholder: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'telefono', placeholder: 'Teléfono', type: 'tel', autoComplete: 'tel' },
  { name: 'pais', placeholder: 'Pais', autoComplete: 'country-name' },
  { name: 'ciudad', placeholder: 'Ciudad', autoComplete: 'address-level2' },
]

const PRODUCT_PLACEHOLDER = '¿En que Producto Estás Interesado?'

const VARIANTS = {
  // Home / inner pages
  default: {
    input: 'rounded-[10px]',
    gap: 'gap-[27px]',
    submit: 'mt-[35px] rounded-[20px] bg-accent hover:bg-primary',
  },
  // Landing pages: pill inputs, tighter rhythm
  landing: {
    input: 'rounded-[30px]',
    gap: 'gap-3',
    submit: 'mt-6 rounded-[30px] bg-accent hover:bg-secondary hover:text-accent',
  },
}

const inputBase =
  'block w-full bg-mist p-[15px] font-body text-16 leading-[1.5] text-black placeholder:text-16 placeholder:text-black focus:outline-2 focus:outline-primary'

/**
 * Lead form ("¿Estás listo para invertir…?") using React 19 form actions.
 *
 * - placeholders: per-field overrides ({ nombre: 'Nombre completo*', producto: '…' })
 * - hide:         field names to leave out (e.g. ['ciudad'])
 * - submitLabel:  button text
 * - source:       sent as `origen` so the lead says which page it came from
 * - product:      pre-fills the "¿En qué producto…?" box (e.g. a card's "Cotizar")
 */
export default function ContactForm({ variant = 'default', placeholders = {}, hide = [], submitLabel = 'Enviar Mensaje', source, product }) {
  const [state, formAction] = useActionState(sendContactForm, { status: 'idle' })
  const values = state.values ?? {}
  const v = VARIANTS[variant]
  const inputClasses = `${inputBase} ${v.input}`
  const productPlaceholder = placeholders.producto ?? PRODUCT_PLACEHOLDER

  return (
    <form action={formAction} className="w-full" noValidate={false}>
      {/* Honeypot: real users never fill this field */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          No llenar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {source && <input type="hidden" name="origen" value={source} />}

      <div className={`flex flex-col ${v.gap}`}>
        {fields
          .filter(({ name }) => !hide.includes(name))
          .map(({ name, placeholder, type = 'text', ...rest }) => (
          <label key={name} className="block">
            <span className="sr-only">{placeholders[name] ?? placeholder}</span>
            <input
              type={type}
              name={name}
              placeholder={placeholders[name] ?? placeholder}
              defaultValue={values[name] ?? ''}
              className={`${inputClasses} h-[50px]`}
              {...rest}
            />
          </label>
        ))}
        <label className="block">
          <span className="sr-only">{productPlaceholder}</span>
          <textarea
            // Re-mount when a "Cotizar" button picks a product so the new text shows up
            key={product ?? ''}
            name="producto"
            placeholder={productPlaceholder}
            defaultValue={values.producto ?? product ?? ''}
            className={`${inputClasses} h-[176px] resize-y`}
          />
        </label>
      </div>

      {state.status !== 'idle' && (
        <p
          role={state.status === 'error' ? 'alert' : 'status'}
          className={`mt-5 rounded-[10px] px-4 py-3 text-16 ${
            state.status === 'success' ? 'bg-[#e7f7ee] text-[#17663a]' : 'bg-[#fdecec] text-[#a12020]'
          }`}
        >
          {state.message}
        </p>
      )}

      <SubmitButton label={submitLabel} className={v.submit} />
    </form>
  )
}

function SubmitButton({ label, className }) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex h-14 items-center px-6 font-heading text-24 leading-[1.2] font-semibold text-white transition-colors duration-300 disabled:cursor-wait disabled:opacity-70 ${className}`}
    >
      {pending ? 'Enviando…' : label}
    </button>
  )
}
