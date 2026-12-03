// Content of the attraction pages, extracted from the original WordPress pages (texts unchanged;
// all-caps titles converted to normal case). Images: src/assets/images/attraction-pages/<slug>/.

const files = import.meta.glob('/src/assets/images/attraction-pages/*/*.{webp,png}', { eager: true, import: 'default' })

/** Image sizes (px) for width/height attributes and the masonry layout. */
const dims = {"toboganes/hero":[1920,1280],"toboganes/icon":[150,150],"toboganes/intro":[800,600],"toboganes/tipo-01":[800,600],"toboganes/tipo-02":[800,600],"toboganes/tipo-03":[800,600],"toboganes/tipo-04":[800,600],"toboganes/tipo-05":[800,600],"toboganes/tipo-06":[800,600],"toboganes/tipo-07":[800,600],"toboganes/tipo-08":[800,600],"toboganes/tipo-09":[600,400],"toboganes/tipo-10":[600,600],"toboganes/tipo-11":[704,400],"toboganes/tipo-12":[600,400],"toboganes/tipo-13":[600,400],"toboganes/tipo-14":[600,400],"toboganes/tipo-15":[889,600],"toboganes/beneficios":[800,600],"albercas/hero":[1920,1280],"albercas/icon":[150,150],"albercas/intro":[800,600],"albercas/tipo-01":[800,600],"albercas/tipo-02":[800,600],"albercas/beneficios":[800,600],"rios/hero":[1920,1280],"rios/icon":[150,150],"rios/intro":[800,600],"rios/tipo-01":[800,600],"rios/tipo-02":[800,600],"rios/tipo-03":[800,600],"rios/tipo-04":[800,600],"rios/beneficios":[800,600],"interactivos/hero":[1920,1280],"interactivos/icon":[150,150],"interactivos/intro":[800,600],"interactivos/tipo-01":[800,600],"interactivos/tipo-02":[1063,600],"interactivos/tipo-03":[800,600],"interactivos/tipo-04":[772,402],"interactivos/tipo-05":[800,600],"interactivos/beneficios":[800,600],"areas-infantiles-acuaticas/hero":[1920,1280],"areas-infantiles-acuaticas/icon":[150,150],"areas-infantiles-acuaticas/intro":[800,600],"areas-infantiles-acuaticas/tipo-01":[800,600],"areas-infantiles-acuaticas/tipo-02":[800,600],"areas-infantiles-acuaticas/tipo-03":[800,600],"areas-infantiles-acuaticas/beneficios":[800,600],"esructuras-tematicas-y-decorativas/hero":[1920,1280],"esructuras-tematicas-y-decorativas/icon":[150,150],"esructuras-tematicas-y-decorativas/intro":[800,600],"esructuras-tematicas-y-decorativas/tipo-01":[800,600],"esructuras-tematicas-y-decorativas/tipo-02":[800,600],"esructuras-tematicas-y-decorativas/beneficios":[800,600],"toboganes-en-seco/hero":[1600,898],"toboganes-en-seco/icon":[150,150],"toboganes-en-seco/intro":[1200,896],"toboganes-en-seco/galeria-1-01":[720,960],"toboganes-en-seco/galeria-1-02":[1200,896],"toboganes-en-seco/galeria-1-03":[1065,1065],"toboganes-en-seco/galeria-1-04":[1080,1080],"toboganes-en-seco/galeria-1-05":[1400,932],"toboganes-en-seco/galeria-2-01":[698,856],"toboganes-en-seco/galeria-2-02":[719,866],"toboganes-en-seco/galeria-2-03":[719,1280],"toboganes-en-seco/galeria-2-04":[1216,900],"toboganes-en-seco/galeria-3-01":[960,1280],"toboganes-en-seco/galeria-3-02":[1032,581],"toboganes-en-seco/galeria-3-03":[960,1280],"toboganes-en-seco/galeria-3-04":[901,600],"toboganes-en-seco/galeria-3-05":[800,600],"toboganes-en-seco/galeria-4-01":[1400,933],"toboganes-en-seco/galeria-4-02":[1000,1500],"toboganes-en-seco/galeria-4-03":[1000,1500],"toboganes-en-seco/galeria-4-04":[1400,933],"toboganes-en-seco/galeria-4-05":[1000,1500],"toboganes-en-seco/galeria-4-06":[1108,1478],"toboganes-en-seco/galeria-5-01":[600,800],"toboganes-en-seco/galeria-5-02":[600,800],"albercas-de-surf/hero":[1900,600],"albercas-de-surf/icon":[150,150],"albercas-de-surf/intro":[800,600],"albercas-de-surf/galeria-1-01":[400,400],"albercas-de-surf/galeria-1-02":[600,400],"albercas-de-surf/galeria-1-03":[600,400],"albercas-de-surf/galeria-1-04":[400,400],"albercas-de-surf/galeria-1-05":[800,600],"albercas-de-surf/galeria-1-06":[800,600],"albercas-de-surf/galeria-1-07":[800,600],"albercas-de-surf/galeria-1-08":[800,600],"super-line/hero":[1280,852],"super-line/icon":[150,150],"super-line/intro":[1280,852],"super-line/galeria-1-01":[1280,852],"super-line/galeria-1-02":[1280,852],"super-line/galeria-1-03":[1280,852]}

const img = (key) => ({ src: files[`/src/assets/images/attraction-pages/${key}.webp`], width: dims[key][0], height: dims[key][1] })

export const attractionPages = {
  '/toboganes/': {
    name: "Toboganes Acuáticos",
    parent: null,
    seo: { title: "TOBOGANES - Aquakita", description: "Explora nuestra variedad de toboganes acuáticos, diseñados para parques, hoteles y centros recreativos. Con Aquakita, garantizamos calidad, seguridad y diversión.", image: '/og/toboganes.webp' },
    hero: { title: "Toboganes Acuáticos de Alta Calidad para Parques y Resorts", text: "Explora nuestra variedad de toboganes acuáticos, diseñados para parques, hoteles y centros recreativos. Con Aquakita, garantizamos calidad, seguridad y diversión.", image: img('toboganes/hero') },
    intro: { icon: img('toboganes/icon'), image: img('toboganes/intro'), html: "En <b>Aquakita</b>, fabricamos <b>toboganes acuáticos</b> innovadores, seguros y personalizados para parques acuáticos, resorts y proyectos recreativos. Con más de 30 años de experiencia, ofrecemos la mejor solucion para su parque acuático, garantizando una gran deiversión y la mayor seguridad para todos los usuarios." },
    blocks: [
      {
        type: 'types',
        title: "Tipos de Toboganes Acuáticos",
        cards: [
          { title: "Toboganes Familiares", description: "Diseñamos toboganes seguros y divertidos para disfrutar momentos únicos en familia.", to: "/toboganes/familiares/", image: img('toboganes/tipo-01') },
          { title: "Toboganes Torbellinos", description: "Giros intensos y caídas únicas en diseños de toboganes innovadores que garantizan pura emoción.", to: "/toboganes/torbellinos/", image: img('toboganes/tipo-02') },
          { title: "Toboganes de Competencia", description: "Fabricamos toboganes con carriles paralelos para carreras acuáticas llenas de adrenalina.", to: "/toboganes/competencia/", image: img('toboganes/tipo-03') },
          { title: "Toboganes Extremos", description: "Pendientes radicales y giros desafiantes que ofrecen experiencias inolvidables a los más valientes.", to: "/toboganes/extremos/", image: img('toboganes/tipo-04') },
          { title: "Toboganes de Velocidad", description: "Diseños que permiten descensos vertiginosos, llevando la adrenalina al máximo nivel.", to: "/toboganes/velocidad/", image: img('toboganes/tipo-05') },
          { title: "Toboganes de Lancha", description: "Curvas y caídas impactantes, ideales para lanchas inflables y momentos de pura diversión.", to: "/toboganes/lancha/", image: img('toboganes/tipo-06') },
          { title: "Toboganes de Cuerpo", description: "Estructuras ergonómicas para deslizarse sin flotadores, asegurando fluidez y seguridad.", to: "/toboganes/cuerpo/", image: img('toboganes/tipo-07') },
          { title: "Toboganes Infantiles", description: "Diseños seguros y coloridos con alturas ideales para garantizar la mejor diversión para los niños.", to: "/toboganes/infantiles/", image: img('toboganes/tipo-08') },
          { title: "Tobogan Vortex", description: "Estructuras ergonómicas para deslizarse sin flotadores, asegurando fluidez y seguridad.", to: "/toboganes/tobogan-vortex/", image: img('toboganes/tipo-09') },
          { title: "Tobogan Aquawave", description: "Diseños seguros y coloridos con alturas ideales para garantizar la mejor diversión para los niños.", to: "/toboganes/tobogan-aquawave/", image: img('toboganes/tipo-10') },
          { title: "Tobogan Esfera", description: "Diseños seguros y coloridos con alturas ideales para garantizar la mejor diversión para los niños.", to: "/toboganes/tobogan-esfera/", image: img('toboganes/tipo-11') },
          { title: "Tobogán Aquacoaster", description: "Diseños que permiten descensos vertiginosos, llevando la adrenalina al máximo nivel.", to: "/toboganes/tobogan-aquacoaster/", image: img('toboganes/tipo-12') },
          { title: "Tobogán Minivortex", description: "Pendientes radicales y giros desafiantes que ofrecen experiencias inolvidables a los más valientes.", to: "/toboganes/tobogan-minivortex/", image: img('toboganes/tipo-13') },
          { title: "Tobogán Loop", description: "Curvas y caídas impactantes, ideales para lanchas inflables y momentos de pura diversión.", to: "/toboganes/tobogan-loop/", image: img('toboganes/tipo-14') },
          { title: "Toboganes Residenciales", description: "Diseños seguros y coloridos con alturas ideales para garantizar la mejor diversión para los niños.", to: "/toboganes/toboganes-residenciales/", image: img('toboganes/tipo-15') }
        ],
      },
      { type: 'benefits', title: "¿Por qué Elegir Aquakita?", image: img('toboganes/beneficios'), items: ["Materiales de alta resistencia y durabilidad", "Certificación de seguridad y cumplimiento de normativas", "Diseños personalizados según el espacio y la necesidad", "Instalación y mantenimiento garantizados."] },
    ],
    cta: { title: "¿Listo para agregar emoción a tu parque acuático?", description: "Contáctanos hoy para una cotización personalizada." },
  },
  '/albercas/': {
    name: "Albercas de Olas",
    parent: null,
    seo: { title: "ALBERCAS - Aquakita", description: "Perfectas para parques acuáticos, hoteles y resorts que buscan atraer más clientes con atracciones innovadoras.", image: '/og/albercas.webp' },
    hero: { title: "Albercas de Olas para Parques Acuáticos", text: "Perfectas para parques acuáticos, hoteles y resorts que buscan atraer más clientes con atracciones innovadoras.", image: img('albercas/hero') },
    intro: { icon: img('albercas/icon'), image: img('albercas/intro'), html: "En <b>Aquakita</b>, diseñamos y fabricamos <b>albercas de olas</b> de última generación, adaptadas a cualquier parque acuático o resort. Con tecnología avanzada, creamos experiencias acuáticas emocionantes y seguras para todas las edades. Desde olas suaves hasta simulaciones de surf extremo, ¡ofrecemos la solución perfecta para tu parque!" },
    blocks: [
      {
        type: 'types',
        title: "Tipos de Albercas",
        cards: [
          { title: "Albercas de Olas", description: "Construcción de albercas de olas con tecnología avanzada, generando olas realistas y diversión asegurada.", to: "/albercas/albercas-de-olas/", image: img('albercas/tipo-01') },
          { title: "Albercas de Olas Dobles", description: "Albercas de olas dobles para mayor capacidad y entretenimiento continuo, ideales para parques acuáticos.", to: "/albercas/albercas-de-olas-dobles/", image: img('albercas/tipo-02') }
        ],
      },
      { type: 'benefits', title: "Características Principales de Nuestras Albercas", image: img('albercas/beneficios'), items: ["Olas personalizables con diferentes alturas e intensidades.", "Sistemas de generación de olas eficientes.", "Opciones de diseño modular para adaptarse a cualquier espacio.", "Materiales resistentes y duraderos para un mantenimiento mínimo.", "Seguridad garantizada con diseño de profundidad progresiva."] },
    ],
    cta: { title: "¿Quieres ofrecer una experiencia única en tu parque acuático?", description: "Contáctanos y cotiza tu alberca de olas o surf personalizada hoy mismo." },
  },
  '/rios/': {
    name: "Ríos Lentos y Rápidos",
    parent: null,
    seo: { title: "RÍOS - Aquakita", description: "Descubre nuestros ríos acuáticos: lentos para relajación, rápidos para adrenalina y con olas para mayor diversión. Diseñados para parques acuáticos, resorts y hoteles.", image: '/og/rios.webp' },
    hero: { title: "Ríos Lentos, Rápidos y con Olas para Parques Acuáticos", text: "Descubre nuestros ríos acuáticos: lentos para relajación, rápidos para adrenalina y con olas para mayor diversión. Diseñados para parques acuáticos, resorts y hoteles.", image: img('rios/hero') },
    intro: { icon: img('rios/icon'), image: img('rios/intro'), html: "<p>En <strong>Aquakita</strong>, diseñamos y fabricamos <b>ríos acuáticos</b> que transforman la experiencia de cualquier parque acuático. Desde relajantes ríos lentos hasta emocionantes ríos rápidos y con olas, nuestras soluciones combinan innovación, seguridad y diversión para garantizar una experiencia inolvidable para los visitantes.</p>" },
    blocks: [
      {
        type: 'types',
        title: "Tipos de Ríos",
        cards: [
          { title: "Ríos Lentos", description: "Ideales para resorts y parques que buscan relajación, belleza escénica y alto atractivo familiar.", to: "/rios/lentos/", image: img('rios/tipo-01') },
          { title: "Río Salvaje", description: "Perfectos para emocionar visitantes con curvas intensas, turbulencia controlada y adrenalina sin límites.", to: "/rios/rios-salvaje/", image: img('rios/tipo-02') },
          { title: "Ríos con Olas", description: "Convierte cualquier espacio en una experiencia única con olas suaves, ritmo y diversión garantizada.", to: "/rios/olas/", image: img('rios/tipo-03') },
          { title: "Río Rápido Para Parques Temáticos", description: "Diseñados para impactar con velocidad, giros emocionantes y una experiencia acuática inolvidable.", to: "/rios/rio-rapido-para-parques-tematicos/", image: img('rios/tipo-04') }
        ],
      },
      { type: 'benefits', title: "Beneficios de los Ríos Acuáticos de Aquakita", image: img('rios/beneficios'), items: ["Diseño personalizado según el espacio y temática del parque.", "Sistemas de filtración y bombeo de última generación.", "Seguridad optimizada con zonas de entrada y salida estratégicas.", "Materiales de alta calidad y resistencia al desgaste.", "Experiencia y tecnología en la creación de atracciones acuáticas."] },
    ],
    cta: { title: "¿Quieres construir un Río Acuático para atraer el turismo a tu resort?", description: "Contáctanos y cotiza tu río acuático personalizado hoy." },
  },
  '/interactivos/': {
    name: "Juegos Interactivos Acuáticos",
    parent: null,
    seo: { title: "INTERACTIVOS - Aquakita", description: "Descubre nuestros toboganes interactivos con efectos de luz, sonido y competencia. Innovación, diversión y seguridad para parques acuáticos y resorts.", image: '/og/interactivos.webp' },
    hero: { title: "Toboganes Interactivos para Parques Acuáticos y Resorts", text: "Descubre nuestros toboganes interactivos con efectos de luz, sonido y competencia. Innovación, diversión y seguridad para parques acuáticos y resorts.", image: img('interactivos/hero') },
    intro: { icon: img('interactivos/icon'), image: img('interactivos/intro'), html: "<p>En <b>Aquakita</b>, transformamos la diversión acuática con toboganes interactivos que te sumergen en una experiencia única. Gracias a tecnología de última generación, cada descenso puede incluir luces, sonidos y hasta puntuación en tiempo real. Ideales para parques, hoteles y centros recreativos, nuestros toboganes combinan adrenalina, competencia y total seguridad.</p>" },
    blocks: [
      {
        type: 'types',
        title: "Tipos de Toboganes Interactivos",
        cards: [
          { title: "Treehouses", description: "Estructuras temáticas con toboganes y juegos diseñados para diversión en un entorno natural.", to: "/interactivos/treehouses/", image: img('interactivos/tipo-01') },
          { title: "Interactivos Grandes", description: "Juegos acuáticos innovadores con chorros, toboganes y efectos para experiencias únicas.", to: "/interactivos/interactivos-grandes/", image: img('interactivos/tipo-02') },
          { title: "Interactivos Medianos / Kids", description: "Atracciones seguras y coloridas con agua y toboganes diseñadas para los más pequeños.", to: "/interactivos/interactivos-medianos-kids/", image: img('interactivos/tipo-03') },
          { title: "Interactivos Chicos / Teens", description: "Diseños con más emoción y desafíos acuáticos ideales para niños mayores y adolescentes.", to: "/interactivos/interactivos-chicos-teens/", image: img('interactivos/tipo-04') },
          { title: "Nuevos Modelos de Interactivos", description: "Innovación en juegos acuáticos con diseños modernos y experiencias interactivas sin igual.", to: "/interactivos/nuevos-modelos/", image: img('interactivos/tipo-05') }
        ],
      },
      { type: 'benefits', title: "Beneficios de los Toboganes Interactivos de Aquakita", image: img('interactivos/beneficios'), items: ["Experiencia única y personalizada", "Aumento del tiempo de estancia y repetición en el parque acuático.", "Alta seguridad y resistencia en materiales de fabricación.", "Opciones de personalización para adaptarse a cualquier temática de parque."] },
    ],
    cta: { title: "¿Listo para revolucionar la experiencia en tu parque acuático?", description: "Contáctanos y cotiza tu tobogán interactivo hoy mismo." },
  },
  '/areas-infantiles-acuaticas/': {
    name: "Áreas Infantiles Acuáticas",
    parent: null,
    seo: { title: "ÁREAS INFANTILES ACUÁTICAS - Aquakita", description: "Descubre nuestras áreas infantiles acuáticas, aquejets y figuras interactivas para parques acuáticos, hoteles y resorts. Seguridad, personalización y diversión.", image: '/og/areas-infantiles-acuaticas.webp' },
    hero: { title: "Áreas Infantiles Acuáticas Personalizadas.", text: "Descubre nuestras áreas infantiles acuáticas, aquejets y figuras interactivas para parques acuáticos, hoteles y resorts. Seguridad, personalización y diversión.", image: img('areas-infantiles-acuaticas/hero') },
    intro: { icon: img('areas-infantiles-acuaticas/icon'), image: img('areas-infantiles-acuaticas/intro'), html: "<p>En <strong>Aquakita</strong>, diseñamos y fabricamos <strong>áreas infantiles acuáticas</strong> seguras, coloridas y llenas de diversión para parques acuáticos, hoteles y resorts. Nuestros productos incluyen desde estructuras interactivas hasta resbaladeros temáticos y aquajets, ofreciendo experiencias únicas para los más pequeños. ¡Transforma tu parque acuático con nuestra innovación y calidad!</p>" },
    blocks: [
      {
        type: 'types',
        title: "Tipos de Áreas Infantiles Acuáticas",
        cards: [
          { title: "Aquajets", description: "Chorros de agua diseñados para juegos interactivos, brindando diversión refrescante y segura.", to: "/areas-infantiles-acuaticas/aquajets-sprays-y-aquajets-figuras/", image: img('areas-infantiles-acuaticas/tipo-01') },
          { title: "Figuras Resbaladeros", description: "Diseños creativos y coloridos que combinan juego, agua y deslizamientos suaves.", to: "/areas-infantiles-acuaticas/figuras-resbaladeros/", image: img('areas-infantiles-acuaticas/tipo-02') },
          { title: "Lily Pads", description: "Chorros de agua diseñados para juegos interactivos, brindando diversión refrescante y segura.", to: "/areas-infantiles-acuaticas/lily-pads/", image: img('areas-infantiles-acuaticas/tipo-03') }
        ],
      },
      { type: 'benefits', title: "Beneficios de las Áreas Infantiles de Aquakita", image: img('areas-infantiles-acuaticas/beneficios'), items: ["Seguridad garantizada con materiales certificados.", "Opciones de personalización para cualquier tipo de parque acuático", "Atractivo visual y temático para atraer más visitantes.", "Diseño resistente al desgaste y fácil mantenimiento.", "Experiencia sensorial con agua, luces y efectos interactivos."] },
    ],
    cta: { title: "¿Quieres crear un espacio acuático infantil inolvidable?", description: "Contáctanos y cotiza tu área infantil personalizada hoy." },
  },
  '/esructuras-tematicas-y-decorativas/': {
    name: "Estructuras Temáticas y Decorativas",
    parent: null,
    seo: { title: "ESRUCTURAS TEMÁTICAS Y DECORATIVAS - Aquakita", description: "Descubre nuestras estructuras temáticas y decorativas para parques acuáticos: treehouses y figuras personalizadas para crear ambientes únicos y atractivos.", image: '/og/esructuras-tematicas-y-decorativas.webp' },
    hero: { title: "Estructuras Temáticas y Decorativas para Parques Acuáticos", text: "Descubre nuestras estructuras temáticas y decorativas para parques acuáticos: treehouses y figuras personalizadas para crear ambientes únicos y atractivos.", image: img('esructuras-tematicas-y-decorativas/hero') },
    intro: { icon: img('esructuras-tematicas-y-decorativas/icon'), image: img('esructuras-tematicas-y-decorativas/intro'), html: "<p>En <b>Aquakita </b>transformamos <b>parques acuáticos</b> y espacios recreativos con estructuras temáticas y decorativas de alto impacto visual. Nuestras figuras y estructuras crean ambientes inmersivos y mágicos, diseñados para atraer visitantes y ofrecer experiencias inolvidables. Con personalización total, materiales de alta resistencia y diseños únicos, garantizamos una atracción visual impresionante en cualquier parque o resort.</p>" },
    blocks: [
      {
        type: 'types',
        title: "Tipos de Estructuras Temáticas y Decorativas",
        cards: [
          { title: "Estructuras Temáticas", description: "Diseños temáticos personalizados con juegos y toboganes acuáticos para crear experiencias únicas.", to: "/esructuras-tematicas-y-decorativas/estructuras-tematicas/", image: img('esructuras-tematicas-y-decorativas/tipo-01') },
          { title: "Figuras Temáticas", description: "Elementos decorativos y funcionales que agregan magia y diversión a cualquier espacio.", to: "/esructuras-tematicas-y-decorativas/figuras-tematicas/", image: img('esructuras-tematicas-y-decorativas/tipo-02') }
        ],
      },
      { type: 'benefits', title: "Beneficios de las Estructuras Temáticas de Aquakita", image: img('esructuras-tematicas-y-decorativas/beneficios'), items: ["Experiencia inmersiva y diferenciada en parques acuáticos y resorts.", "Diseños personalizados según la temática del parque.", "Materiales de alta calidad y resistencia al agua y la intemperie.", "Atracción visual para aumentar el engagement y la experiencia del visitante."] },
    ],
    cta: { title: "¿Quieres transformar tu parque acuático con estructuras temáticas únicas?", description: "Contáctanos y cotiza tu proyecto hoy mismo." },
  },
  '/toboganes/toboganes-en-seco/': {
    name: "Toboganes en Seco",
    parent: {"name": "Toboganes Acuáticos", "path": "/toboganes/"},
    seo: { title: "Toboganes en Seco | Diversión Segura y Emocionante 🏁🏆", description: "Toboganes en seco para salones de fiestas, centros comerciales, ferias y más. Diseños personalizados con seguridad y diversión garantizada.", image: '/og/toboganes-en-seco.webp' },
    hero: { title: "Toboganes en Seco: Diversión Sin Límites Para Cualquier Espacio", text: null, image: img('toboganes-en-seco/hero') },
    intro: { icon: img('toboganes-en-seco/icon'), image: img('toboganes-en-seco/intro'), html: "<p>Además de nuestras atracciones acuáticas, ofrecemos una línea completa de <strong>toboganes en seco</strong> diseñados para brindar adrenalina y entretenimiento en una variedad de entornos.</p><p>Desde <strong>salones de fiestas infantiles hasta parques de diversiones, centros comerciales y ferias itinerantes</strong>, nuestros toboganes garantizan momentos inolvidables para niños, adolescentes y adultos.</p>" },
    blocks: [
      { type: 'gallery', title: "Toboganes para Salones de Fiestas, Centros Comerciales y Parques de Diversiones", html: "<p>Nuestros toboganes son la opción perfecta para agregar <strong>una experiencia de juego única y segura</strong> en salones de fiestas y centros comerciales.</p>", images: [img('toboganes-en-seco/galeria-1-01'), img('toboganes-en-seco/galeria-1-02'), img('toboganes-en-seco/galeria-1-03'), img('toboganes-en-seco/galeria-1-04'), img('toboganes-en-seco/galeria-1-05')].map((image, i) => ({ ...image, alt: `Toboganes para Salones de Fiestas, Centros Comerciales y Parques de Diversiones – imagen ${i + 1}` })) },
      { type: 'gallery', title: "Toboganes Itinerantes para Ferias y Exposiciones", html: "<p>Las ferias y exposiciones requieren <strong>atracciones impactantes y transportables</strong>. Nuestros toboganes itinerantes están diseñados para <strong>montaje y desmontaje rápido</strong> sin sacrificar seguridad ni emoción.</p>", images: [img('toboganes-en-seco/galeria-2-01'), img('toboganes-en-seco/galeria-2-02'), img('toboganes-en-seco/galeria-2-03'), img('toboganes-en-seco/galeria-2-04')].map((image, i) => ({ ...image, alt: `Toboganes Itinerantes para Ferias y Exposiciones – imagen ${i + 1}` })) },
      { type: 'gallery', title: "Toboganes de Salida de Emergencia para Guarderías y Áreas Médicas", html: "<p>En espacios donde la <strong>seguridad infantil es primordial</strong>, ofrecemos <strong>toboganes de evacuación rápida</strong> diseñados para facilitar una <strong>salida segura en caso de emergencia</strong>.</p>", images: [img('toboganes-en-seco/galeria-3-01'), img('toboganes-en-seco/galeria-3-02'), img('toboganes-en-seco/galeria-3-03'), img('toboganes-en-seco/galeria-3-04'), img('toboganes-en-seco/galeria-3-05')].map((image, i) => ({ ...image, alt: `Toboganes de Salida de Emergencia para Guarderías y Áreas Médicas – imagen ${i + 1}` })) },
      { type: 'gallery', title: "Toboganes Especiales a la Medida", html: "<p>Si buscas <strong>un tobogán único y personalizado</strong>, en <strong>AQUAKITA</strong> podemos diseñar e instalar <strong>toboganes a la medida</strong>, adaptados a cualquier espacio, concepto o necesidad.</p>", images: [img('toboganes-en-seco/galeria-4-01'), img('toboganes-en-seco/galeria-4-02'), img('toboganes-en-seco/galeria-4-03'), img('toboganes-en-seco/galeria-4-04'), img('toboganes-en-seco/galeria-4-05'), img('toboganes-en-seco/galeria-4-06')].map((image, i) => ({ ...image, alt: `Toboganes Especiales a la Medida – imagen ${i + 1}` })) },
      { type: 'gallery', title: "Toboganes para clubes nocturnos", html: "<p>En <b>Aquakita </b>diseñamos y <b>fabricamos toboganes secos para clubes nocturnos y/o eventos especiales en discotecas</b>, ideales para lugares con segundo piso, rooftops o espacios creativos que buscan ofrecer algo fuera de lo común.</p>", images: [img('toboganes-en-seco/galeria-5-01'), img('toboganes-en-seco/galeria-5-02')].map((image, i) => ({ ...image, alt: `Toboganes para clubes nocturnos – imagen ${i + 1}` })) },
    ],
    cta: { title: "¡Haz que tu negocio destaque con un tobogán en seco que todos amarán!", description: "¡Toboganes en seco de AQUAKITA, la mejor opción para entretener y sorprender a todos!" },
  },
  '/albercas/albercas-de-surf/': {
    name: "Albercas de Surf",
    parent: {"name": "Albercas de Olas", "path": "/albercas/"},
    seo: { title: "Albercas de Surf 🏄 AQUAKITA", description: "Albercas de Surf 🏄 Una atracción rentable para tu parque acuático ✅ Ofrece una experiencia y momentos inolvidables con el Aquasurf 👌", image: '/og/albercas-de-surf.webp' },
    hero: { title: "Convierte tu parque en un destino obligado para los amantes del surf", text: null, image: img('albercas-de-surf/hero') },
    intro: { icon: img('albercas-de-surf/icon'), image: img('albercas-de-surf/intro'), html: "<p>Diseñadas para <strong>simular el movimiento y la fuerza de una ola real</strong>, estas albercas permiten a los visitantes de cualquier nivel de experiencia disfrutar de la sensación única de deslizarse sobre el agua. Ya seas un principiante que busca aprender o un experto en busca de nuevas emociones, <strong>nuestra tecnología de olas artificiales te garantiza una experiencia inigualable</strong>.</p>" },
    blocks: [
      { type: 'gallery', title: "Albercas de Surf", html: "<p>Sin dudarlo, esta es una de las atracciones más rentables gracias a su factor de atracción de visitantes. El Aquasurf viene en dos diferentes tamaños para hacerlo muy conveniente según el presupuesto del cliente y tamaño de su complejo.</p>", images: [img('albercas-de-surf/galeria-1-01'), img('albercas-de-surf/galeria-1-02'), img('albercas-de-surf/galeria-1-03'), img('albercas-de-surf/galeria-1-04'), img('albercas-de-surf/galeria-1-05'), img('albercas-de-surf/galeria-1-06'), img('albercas-de-surf/galeria-1-07'), img('albercas-de-surf/galeria-1-08')].map((image, i) => ({ ...image, alt: `Albercas de Surf – imagen ${i + 1}` })) },
      { type: 'features', kicker: "Características", title: "Sensación / Capacidad", items: [
        { icon: files['/src/assets/images/attraction-pages/albercas-de-surf/feature-alta-velocidad.png'], label: "Alta velocidad" },
        { icon: files['/src/assets/images/attraction-pages/albercas-de-surf/feature-tabla.png'], label: "Tabla" },
        { icon: files['/src/assets/images/attraction-pages/albercas-de-surf/feature-6.png'], label: "Edad" },
      ] },
    ],
    cta: { title: "Con nuestras Albercas de Surf, ahora es posible vivir la adrenalina de este deporte en un entorno seguro y controlado", description: "Las Albercas de Surf no solo son una atracción espectacular, sino también una inversión estratégica que incrementará la rentabilidad de tu parque acuático" },
  },
  '/toboganes/super-line/': {
    name: "Super Line",
    parent: {"name": "Toboganes Acuáticos", "path": "/toboganes/"},
    seo: { title: "Super Line | AQUAKITA", description: "Descubre Super Line, el tobogán multilínea diseñado para competencias emocionantes. Carriles personalizables para parques.", image: '/og/super-line.webp' },
    hero: { title: "Super Line: ¡La Carrera Más Emocionante del Parque!", text: null, image: img('super-line/hero') },
    intro: { icon: img('super-line/icon'), image: img('super-line/intro'), html: "<p>Con <b>Super Line</b> de <b>Aquakita</b>, cada descenso es una carrera llena de adrenalina y diversión. Nuestros toboganes multilínea están diseñados para que amigos y familiares compitan lado a lado, deslizándose a toda velocidad en tapetes especiales.</p>" },
    blocks: [
      { type: 'gallery', title: "Super Line", html: "<p>Con la posibilidad de configurar un número ilimitado de carriles, <b>Super Line</b> se adapta perfectamente a las necesidades de tu parque, ofreciendo una experiencia visual impactante y una capacidad de rotación excepcional.</p>", images: [img('super-line/galeria-1-01'), img('super-line/galeria-1-02'), img('super-line/galeria-1-03')].map((image, i) => ({ ...image, alt: `Super Line – imagen ${i + 1}` })) },
    ],
    cta: { title: "¡Haz que tu negocio destaque con un tobogán en seco que todos amarán!", description: "¡Toboganes en seco de AQUAKITA, la mejor opción para entretener y sorprender a todos!" },
  },
}
