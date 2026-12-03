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

const inputClasses =
  'block w-full rounded-[10px] bg-mist p-[15px] font-body text-16 leading-[1.5] text-black placeholder:text-16 placeholder:text-black focus:outline-2 focus:outline-primary'

/** Lead form ("¿Estás listo para invertir…?") using React 19 form actions. */
export default function ContactForm() {
  const [state, formAction] = useActionState(sendContactForm, { status: 'idle' })
  const values = state.values ?? {}

  return (
    <form action={formAction} className="w-full" noValidate={false}>
      {/* Honeypot: real users never fill this field */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          No llenar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-[27px]">
        {fields.map(({ name, placeholder, type = 'text', ...rest }) => (
          <label key={name} className="block">
            <span className="sr-only">{placeholder}</span>
            <input
              type={type}
              name={name}
              placeholder={placeholder}
              defaultValue={values[name] ?? ''}
              className={`${inputClasses} h-[50px]`}
              {...rest}
            />
          </label>
        ))}
        <label className="block">
          <span className="sr-only">¿En que Producto Estás Interesado?</span>
          <textarea
            name="producto"
            placeholder="¿En que Producto Estás Interesado?"
            defaultValue={values.producto ?? ''}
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

      <SubmitButton />
    </form>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-[35px] inline-flex h-14 items-center rounded-[20px] bg-accent px-6 font-heading text-24 leading-[1.2] font-semibold text-white transition-colors duration-300 hover:bg-primary disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? 'Enviando…' : 'Enviar Mensaje'}
    </button>
  )
}
