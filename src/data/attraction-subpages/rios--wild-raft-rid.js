// /rios/wild-raft-rid/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/attraction-subpages/rios--wild-raft-rid/*.webp', { eager: true, import: 'default' })

export default {
  name: "Ríos Wild Raft Ride",
  parent: {"name": "Ríos Lentos y Rápidos", "path": "/rios/"},
  seo: { title: "Ríos Wild Raft Ride | Aventura Extrema para Parques Acuáticos 🌊 AQUAKITA", description: "Descubre la emoción del Wild Raft Ride, un río de aguas rápidas diseñado para adrenalina y diversión en parques acuáticos. ¡Haz que tu parque sea inolvidable!", image: '/og/rios--wild-raft-rid.webp' },
  hero: { title: "Ríos Wild Raft Ride: la aventura más extrema para tu parque acuático", text: null, image: { src: f['/src/assets/images/attraction-subpages/rios--wild-raft-rid/hero.webp'], width: 600, height: 400 } },
  intro: { icon: { src: f['/src/assets/images/attraction-subpages/rios--wild-raft-rid/icon.webp'], width: 150, height: 150 }, image: { src: f['/src/assets/images/attraction-subpages/rios--wild-raft-rid/intro.webp'], width: 600, height: 400 }, video: null, html: "<p>En <strong>AQUAKITA</strong>, llevamos la diversión al siguiente nivel con nuestros <strong>Ríos Wild Raft Ride</strong>, una atracción acuática diseñada para los amantes de la adrenalina. Con aguas turbulentas, giros inesperados y descensos emocionantes, esta atracción simula la experiencia de un <strong>río de rápidos</strong>, proporcionando una aventura inigualable en cualquier parque acuático.</p><p>¿Tu parque está listo para la siguiente gran experiencia acuática?</p>" },
  blocks: [
    { type: 'gallery', title: "¿Qué hace especial a nuestro Wild Raft Ride?", html: "<p>Los <strong>ríos de rápidos artificiales</strong> han ganado popularidad en parques acuáticos de todo el mundo porque ofrecen <strong>emociones únicas y diversión en grupo</strong>.</p>", images: [{ src: f['/src/assets/images/attraction-subpages/rios--wild-raft-rid/g1-01.webp'], width: 600, height: 400 }, { src: f['/src/assets/images/attraction-subpages/rios--wild-raft-rid/g1-02.webp'], width: 600, height: 400 }, { src: f['/src/assets/images/attraction-subpages/rios--wild-raft-rid/g1-03.webp'], width: 600, height: 400 }].map((image, i) => ({ ...image, alt: "¿Qué hace especial a nuestro Wild Raft Ride?" + ` – imagen ${i + 1}` })) },
  ],
  cta: { title: "¡Wild Raft Ride, la atracción que cambiará tu parque para siempre!", description: "Por eso, ofrecemos opciones de personalización y tematización para que tu Wild Raft Ride sea único", image: { src: f['/src/assets/images/attraction-subpages/rios--wild-raft-rid/cta.webp'], width: 1920, height: 1080 }, video: {"id": "SlRgM1ohId4", "start": 0, "end": 35} },
}
