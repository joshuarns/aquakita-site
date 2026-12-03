import ContactForm from '@/components/forms/ContactForm'
import IconDivider from '@/components/ui/IconDivider'
import { contactIntro } from '@/data/home'
import logo from '@/assets/images/brand/logo.png'

export default function ContactSection() {
  return (
    <section id="contacto" aria-labelledby="contact-title" className="scroll-mt-10 bg-white px-[15px] pb-[100px]">
      <div className="container-boxed relative z-10 -mt-[120px] flex items-center rounded-[30px] bg-white p-[50px] pb-[77px] shadow-panel max-lg:flex-col-reverse max-md:px-5 max-md:py-10 max-md:pb-10">
        <div className="w-1/2 max-lg:mt-[50px] max-lg:w-full">
          <ContactForm />
        </div>

        <div className="ml-[60px] flex w-[calc(50%-60px)] flex-col items-center gap-5 text-center max-lg:ml-0 max-lg:w-full">
          <img src={logo} alt="" width="181" height="150" loading="lazy" className="w-[181px]" />
          <IconDivider icon="Explore" className="text-[#51a4d6]" />
          <h2 id="contact-title" className="text-subtitle font-bold text-primary lg:leading-[1.2]">
            {contactIntro.title}
          </h2>
          <p className="lead text-ink">{contactIntro.description}</p>
        </div>
      </div>
    </section>
  )
}
