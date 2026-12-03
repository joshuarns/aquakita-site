// /landing-page/productos-automotrices/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/productos-automotrices-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/tablero-carro.webp'
import i3 from '@/assets/images/landings/cofres-camiones.webp'
import i4 from '@/assets/images/landings/productos-automotrices-04.webp'
import i5 from '@/assets/images/landings/productos-automotrices-03.webp'
import i6 from '@/assets/images/landings/productos-automotrices-02.webp'
import i7 from '@/assets/images/landings/productos-automotrices-01.webp'
import i8 from '@/assets/images/landings/productos-automotrices-05.webp'
import i9 from '@/assets/images/landings/fabricante-de-juegos-mecanicos-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Productos automotrices - Aquakita",
    description: "Calidad, resistencia y precisión para tu vehículo En AQUAKITA , fabricamos productos de fibra de vidrio especializados para la industria automotriz…",
    image: "/og/landing-productos-automotrices.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1000, 621)
      ],
      logo: img(i1, 300, 236),
      title: "Productos de Fibra de Vidrio para el Sector Automotriz",
      html: "<p>Calidad, resistencia y precisión para tu vehículo</p>",
      buttons: [
        {
          label: "CONTÁCTANOS"
        },
        {
          label: "¿TIENES ALGUNA DUDA?"
        }
      ]
    },
    {
      type: "split",
      layout: "stacked",
      title: "productos de fibra de vidrio especializados para la industria automotriz",
      html: "<p>En <b>AQUAKITA</b>, fabricamos productos de fibra de vidrio especializados para la industria automotriz, ofreciendo alta durabilidad, acabados precisos y resistencia a impactos. Ideales para repuestos, accesorios y componentes personalizados que mejoran el rendimiento y estética de cualquier vehículo.</p>",
      image: img(i2, 480, 640),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Aplicaciones más comunes",
      cards: [
        {
          title: "Carrocerías y paneles personalizados",
          image: img(i3, 740, 642)
        },
        {
          title: "Parachoques, spoilers y alerones deportivos",
          image: img(i4, 330, 250)
        },
        {
          title: "Partes para vehículos recreativos y especializados",
          image: img(i5, 330, 250)
        },
        {
          title: "Accesorios aerodinámicos y funcionales",
          image: img(i6, 330, 250)
        },
        {
          title: "Proyectos especiales a medida para talleres",
          image: img(i7, 330, 250)
        },
        {
          title: "Repuestos para interiores y exteriores",
          image: img(i2, 480, 640)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Ventajas de nuestros productos de fibra de vidrio automotriz",
      items: [
        "Ligereza que mejora el rendimiento y eficiencia",
        "Alta resistencia a impactos y desgaste",
        "Acabados finos y adaptados a diseños específicos",
        "Materiales resistentes a la corrosión y condiciones climáticas",
        "Personalización según necesidades y modelos",
        "Ideal para carrocerías, accesorios y componentes técnicos"
      ],
      image: img(i8, 1080, 810),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i9, 1619, 524),
      title: "🏆 Innovación y calidad para la industria automotriz",
      text: "Con nuestros productos de fibra de vidrio, tu vehículo obtiene la combinación perfecta de resistencia, estilo y funcionalidad. Confía en tecnología avanzada y experiencia industrial para resultados duraderos.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Solicita tu cotización personalizada",
      html: "Cuéntanos tu proyecto y materiales necesarios para brindarte la mejor solución."
    }
  ]
}
