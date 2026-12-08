# Aquakita — sitio web (React)

Réplica en React del sitio [aquakita.com](https://aquakita.com/) (antes WordPress + Elementor),
lista para publicarse como sitio estático en **cPanel**.

## Stack

| Área | Tecnología |
| --- | --- |
| UI | React 19 (document metadata, `useActionState`, `useFormStatus`) |
| Router | React Router 8 (data router, rutas con `lazy` / code-splitting) |
| Estilos | Tailwind CSS 4 (tokens en `@theme`, sin archivo de config) |
| Build | Vite 8 |
| Lint | oxlint |
| Fuentes | Montserrat + Inter auto-hospedadas (`@fontsource-variable`) |
| Formulario | Endpoint PHP 8.1+ (`public/api/contact.php`) que corre en el mismo cPanel |

## Scripts

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build + prerenderizado → /dist listo para subir
npm run build:spa # solo el build del cliente (sin prerender)
npm run preview   # sirve /dist localmente
npm run lint
npm run inventory # inventario de páginas → reports/paginas.json (después de build)
```

## Estructura

```
src/
├── main.jsx                  # arranque en el navegador (hidrata si la página viene prerenderizada)
├── entry-server.jsx          # render en build time para el prerenderizado
├── app/routes.jsx            # rutas (cada página es un chunk lazy; `handle.prerender` = generar HTML)
├── layouts/RootLayout.jsx    # header + footer + widgets flotantes
├── pages/
│   ├── home/
│   │   ├── HomePage.jsx      # SEO de la página + orden de secciones
│   │   └── sections/         # Hero, Stats, About, Attractions, Projects, Turnkey, Contact
│   ├── NotFoundPage.jsx      # páginas aún no migradas
│   └── RouteError.jsx
├── components/
│   ├── layout/               # Header, Footer, LanguageSwitcher, FloatingContact, WhatsAppChat
│   ├── ui/                   # WaveShape, IconDivider, ButtonLink, Reveal, LogoCarousel, Lightbox, YouTubeBackground
│   ├── forms/ContactForm.jsx
│   ├── seo/Seo.jsx           # title, description, canonical, Open Graph, hreflang, JSON-LD
│   └── icons/                # Icon + registro de SVGs (sin icon-fonts)
├── data/                     # contenido: site.js (navegación, oficinas, contacto) y home.js
├── hooks/  lib/
├── styles/index.css          # Tailwind + tokens de marca (colores, tipografías, breakpoints)
└── assets/images/            # todas las imágenes descargadas del sitio original
scripts/prerender.mjs         # genera el HTML de cada página, spa.html y sitemap.xml
scripts/inventory.mjs         # inventario de páginas (tipo, título SEO, archivo fuente) para el dashboard
public/
├── .htaccess                 # HTTPS, páginas prerenderizadas, fallback SPA, caché y compresión
├── api/contact.php           # envío del formulario por correo
└── api/config.php            # destinatario, remitente y límites del formulario
```

**Regla de diseño — tipografía en múltiplos de 8.** Todos los tamaños de fuente son 16, 24, 32,
40, 48 o 56 px (escritorio, tablet y móvil). Usa los tokens `text-16 … text-56` o las utilidades
de rol de `src/styles/index.css` (`text-hero-xl`, `.title-section` = 40/32/24, `text-card`,
`text-body`…). `npm run lint` falla si aparece un tamaño fuera de la escala (`text-[15px]`, etc.).

El contenido (textos, enlaces, imágenes) vive en `src/data/`; los componentes solo lo pintan.
Los tokens de diseño replican el kit global de Elementor (`#0597D3`, `#EBB500`, `#085C7E`,
`#222222`, `#E9EAF2`; Montserrat/Inter) y los breakpoints de Elementor (767 / 1024 px).

## SEO y prerenderizado

`npm run build` genera el HTML real de cada página marcada con `handle: { prerender: '/ruta' }`
en `src/app/routes.jsx`, así buscadores y redes sociales reciben el contenido completo sin
ejecutar JavaScript; después React "hidrata" ese HTML en el navegador.

- `dist/index.html` → home prerenderizado · `dist/<ruta>.html` → otras páginas prerenderizadas
- `dist/spa.html` → shell vacío para rutas que aún no se prerenderizan
- `dist/sitemap.xml` y `dist/robots.txt` se generan con las rutas prerenderizadas
- Cada página declara sus metadatos con `<Seo />` (React 19 los mueve al `<head>`).

Al migrar una página nueva: créala, agrégale `<Seo />` y `handle: { prerender: '/ruta' }`.
El código que use `window`/`document` debe ir dentro de `useEffect` (o `useIsClient`) para
que el prerenderizado no falle. Nota: `npm run preview` responde con el home a cualquier
ruta desconocida; en cPanel el `.htaccess` usa `spa.html`, que es el comportamiento real.

## Inventario de páginas

Cada `npm run build` publica la página interna **`/inventario/`** (p. ej.
`https://aquakita.com/inventario/`): tabla de todas las páginas con su tipo, título SEO y archivo
fuente, con búsqueda y filtro por tipo. Es HTML estático generado por `scripts/inventory-page.mjs`,
lleva `noindex` y no aparece en el sitemap. Si no debe ser pública, protégela en cPanel con
"Privacidad de directorios" sobre la carpeta `inventario/`.

Además, `npm run inventory` (después de `npm run build`) escribe `reports/paginas.json`: una fila por URL
del sitemap con su tipo (página fija, atracción, sub-página, proyecto, catálogo o landing), título y
descripción SEO y el archivo de `src/` que tiene su contenido. Es el archivo de datos del dashboard
"Aquakita — Inventario de páginas y landings"; para actualizarlo, súbelo de nuevo en el panel Sources
del dashboard (Editar / reemplazar archivo). `reports/` no se versiona.

## Panel SEO (`/admin/seo/`)

Panel tipo Yoast para editar el SEO de cada página sin tocar código: frase clave objetivo,
título SEO y meta descripción (con vista previa de Google), vista para redes sociales
(Open Graph), URL canónica, `noindex` y `nofollow`, más un análisis con semáforo
(frase clave en título/descripción/URL/H1/introducción/subtítulos, densidad, longitud del
texto, imágenes sin `alt`, enlaces internos y salientes…). Las páginas nuevas aparecen solas:
la lista sale de `prerenderPaths`.

- **Resumen del sitio**: puntuación promedio, páginas por estado y las que conviene atender
  primero. "Analizar todas las páginas" abre cada página en segundo plano (≈2 min para todo el
  sitio). Sin frase clave, una página no pasa de 60 puntos ("Mejorable").
- Los resultados del análisis se guardan en `api/data/seo-report.json` (en desarrollo,
  `seo/report.json`, sin versionar), aparte de `seo.json`, para no hacer más pesado el archivo
  que carga cada visitante.
- `⌘S` / `Ctrl+S` guarda la página abierta.

- **Valores por defecto**: los que cada página declara con `<Seo />` en el código.
  El panel solo guarda lo que se cambia; un campo vacío vuelve al valor por defecto.
- **Producción**: `public/api/seo.php` guarda en `public_html/seo.json` y, al guardar, reescribe
  el `<head>` del HTML prerenderizado de esa página y su entrada en `sitemap.xml` (los `noindex`
  salen del sitemap). El sitio lee `seo.json` al cargar, así que la navegación interna también
  usa los valores nuevos. No hace falta recompilar.
- **Contraseña**: edita `public_html/api/seo-config.php` en cPanel y pega el hash que genera
  `php -r "echo password_hash('TU-CONTRASEÑA', PASSWORD_DEFAULT), PHP_EOL;"`. Mientras esté vacío
  nadie puede entrar. Hay límite de intentos, sesión con cookie `HttpOnly`/`SameSite=Strict` y token CSRF.
- **Al publicar un build nuevo** el HTML vuelve a los valores del repositorio, pero `seo.json`
  no se toca (no viene en `dist/`). Al entrar al panel se reaplican todos los cambios automáticamente.
  Para que el repositorio quede al día: *Exportar* en el panel y guarda el archivo como
  `seo/seo.json`; `npm run build` lo aplica en el prerender.
- **Desarrollo** (`npm run dev`): sin contraseña; guarda en `seo/seo.json`
  (`scripts/seo-dev-api.mjs` emula la API).

## Publicar en cPanel

1. `npm run build`
2. Sube **el contenido** de `dist/` (incluye `.htaccess`, `spa.html`, `sitemap.xml` y `api/`) a `public_html/`.
   - En el Administrador de archivos activa "Mostrar archivos ocultos" para ver `.htaccess`.
3. Edita `public_html/api/config.php` si cambian el correo destino o el remitente
   (el remitente debe ser una cuenta del dominio para que el correo no se marque como spam).
4. La primera vez, pon la contraseña del panel SEO en `public_html/api/seo-config.php`. En los
   siguientes despliegues **no sobrescribas** ese archivo (ni `public_html/seo.json`) y entra a
   `/admin/seo/` para reaplicar los cambios de SEO.

Si el sitio debe vivir en una subcarpeta (p. ej. un sitio de pruebas en
`proyectopublicitario.com/aquakita/`): `APP_BASE=/aquakita/ npm run build`. Los enlaces, assets,
PDFs, el formulario y el `RewriteBase` del `.htaccess` se ajustan solos; sube `dist/` a esa carpeta.

## Pendiente

- Los 7 catálogos PDF están en `public/wp-content/uploads/2025/05/`, con la misma ruta que en WordPress
  para no romper los enlaces indexados. Se comprimieron de 211 MB a 75 MB: cada página es una imagen
  exportada de PowerPoint, que se redujo de ~2480 px a 1400 px en JPEG calidad 60 (≈136 ppi, legible en
  pantalla). Si se necesita una versión para imprenta, hay que usar los archivos originales del diseñador.

- Dar de alta `https://aquakita.com/sitemap.xml` en Google Search Console tras publicar.

- Páginas migradas (108): todas las URLs del sitemap de WordPress en español.
  - Inicio, Contacto, Aviso de Privacidad, Proyectos + 24 detalles, Catálogos + 7 páginas de catálogo, Expos,
    Accesorios, Diseño y Construcción, Mantenimiento, las 9 de atracciones y sus 33 sub-páginas.
  - 26 landing pages de campaña (`/landing-page/<slug>/`), sin header ni footer como en WordPress.
  - Atracciones: plantilla `src/pages/attractions/AttractionPage.jsx`; datos en `src/data/attractionPages.js` y un módulo por
    sub-página en `src/data/attraction-subpages/` (`--` en el nombre del archivo = `/` en la URL).
  - Proyectos: `src/pages/projects/ProjectDetailPage.jsx` + `src/data/project-details/<slug>.js`.
  - Catálogos: `src/pages/catalogs/CatalogDetailPage.jsx` (PDF incrustado + descarga); datos en `src/data/catalogs.js`.
    En WordPress estas páginas mostraban el shortcode roto `[3d-flip-book …]`.
  - Landings: `src/pages/landing/LandingPage.jsx` + bloques en `src/components/landing/`; cada página es una lista de
    bloques en `src/data/landings/<slug>.js` (hero con formulario, cifras, texto+imagen, tarjetas, checklist, banner,
    formulario final, FAQ con JSON-LD FAQPage, etc.). Los botones "Cotizar" rellenan el formulario con el producto.
    `diseno-parques-acuaticos` conserva los formularios y el widget del CRM (crm.proyectopublicitario.com) y sus
    secciones HTML hechas a mano.
  - Las rutas, el prerender y el sitemap se generan solos con `import.meta.glob`: basta con crear el archivo de datos.
- El formulario envía también el campo `origen` (URL de la página) para saber de qué landing llegó cada lead.
- Las URLs conservan el formato de WordPress (`/pagina/` con diagonal final); `.htaccess`
  redirige con 301 la versión sin diagonal, igual que WordPress.
- Los idiomas (EN/BR/KR/AR/FR) siguen apuntando al WordPress actual.
