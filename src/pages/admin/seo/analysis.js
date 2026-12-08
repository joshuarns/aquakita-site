/**
 * Yoast-style SEO analysis. Pure functions: they receive the effective metadata of a page
 * and a snapshot of its rendered content (see PageProbe.jsx) and return a list of checks.
 */

export const TITLE_MAX_PX = 600 // width Google shows on desktop before truncating
export const DESCRIPTION_MIN = 120
export const DESCRIPTION_MAX = 156

/** Lowercase, no accents, single spaces — "Parques Acuáticos" ≈ "parques acuaticos". */
export const normalize = (text = '') =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

const words = (text) => normalize(text).split(' ').filter((w) => /[\p{L}\p{N}]/u.test(w))

const phraseRegex = (keyword) =>
  new RegExp(`(?<![\\p{L}\\p{N}])${normalize(keyword).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'gu')

const count = (text, keyword) => (normalize(text).match(phraseRegex(keyword)) ?? []).length
const has = (text, keyword) => count(text, keyword) > 0
/** All the words of the phrase appear (any order) — Yoast accepts this as a partial match. */
const hasAllWords = (text, keyword) => {
  const pool = new Set(words(text))
  return words(keyword).every((w) => pool.has(w))
}

let canvas
/** Pixel width of the title as Google renders it (20px Arial on desktop). */
export function titleWidth(title) {
  if (typeof document === 'undefined') return title.length * 9
  canvas ??= document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  ctx.font = '20px Arial'
  return Math.round(ctx.measureText(title).width)
}

const check = (id, label, status, message) => ({ id, label, status, message })

/**
 * @param {object} input
 * @param {string} input.keyword  focus keyphrase
 * @param {string} input.title    effective SEO title
 * @param {string} input.description effective meta description
 * @param {string} input.path     page URL path
 * @param {boolean} input.noindex
 * @param {string} input.image    effective social image
 * @param {object|null} input.content snapshot of the rendered page (null while loading)
 */
export function analyze({ keyword, title, description, path, noindex, image, content }) {
  const checks = []
  const kw = keyword.trim()

  // --- Metadata (do not need the page content) --------------------------------------------
  const width = titleWidth(title)
  if (!title) checks.push(check('title-length', 'Longitud del título', 'bad', 'La página no tiene título SEO.'))
  else if (width > TITLE_MAX_PX) checks.push(check('title-length', 'Longitud del título', 'bad', `El título es demasiado largo (${width}px de ${TITLE_MAX_PX}px); Google lo recortará.`))
  else if (title.length < 30) checks.push(check('title-length', 'Longitud del título', 'ok', 'El título es corto: aprovecha el espacio disponible.'))
  else checks.push(check('title-length', 'Longitud del título', 'good', '¡Buen trabajo!'))

  const dl = description.length
  if (!dl) checks.push(check('description-length', 'Longitud de la meta descripción', 'bad', 'No hay meta descripción: Google mostrará un fragmento del texto.'))
  else if (dl < DESCRIPTION_MIN) checks.push(check('description-length', 'Longitud de la meta descripción', 'ok', `Es corta (${dl} caracteres). Usa entre ${DESCRIPTION_MIN} y ${DESCRIPTION_MAX}.`))
  else if (dl > DESCRIPTION_MAX) checks.push(check('description-length', 'Longitud de la meta descripción', 'ok', `Es larga (${dl} caracteres); Google la recortará después de ~${DESCRIPTION_MAX}.`))
  else checks.push(check('description-length', 'Longitud de la meta descripción', 'good', '¡Bien hecho!'))

  if (noindex) checks.push(check('noindex', 'Indexación', 'bad', 'La página está marcada como noindex: no aparecerá en Google.'))

  if (!image) checks.push(check('social-image', 'Imagen para redes sociales', 'ok', 'Agrega una imagen para que el enlace se vea bien al compartirlo.'))

  // --- Focus keyphrase -------------------------------------------------------------------------
  if (!kw) {
    checks.push(check('keyword', 'Frase clave objetivo', 'bad', 'Define una frase clave objetivo para analizar el contenido.'))
  } else {
    const kwWords = words(kw).length
    if (kwWords > 4) checks.push(check('keyword-length', 'Longitud de la frase clave', 'ok', `La frase clave tiene ${kwWords} palabras; procura que sea más corta.`))

    const t = normalize(title)
    if (t.startsWith(normalize(kw))) checks.push(check('keyword-title', 'Frase clave en el título', 'good', 'La frase clave aparece al inicio del título.'))
    else if (has(title, kw)) checks.push(check('keyword-title', 'Frase clave en el título', 'ok', 'La frase clave está en el título, pero no al principio.'))
    else if (hasAllWords(title, kw)) checks.push(check('keyword-title', 'Frase clave en el título', 'ok', 'Las palabras de la frase clave están en el título, pero no juntas.'))
    else checks.push(check('keyword-title', 'Frase clave en el título', 'bad', 'Incluye la frase clave en el título SEO.'))

    if (has(description, kw)) checks.push(check('keyword-description', 'Frase clave en la meta descripción', 'good', 'La frase clave aparece en la meta descripción.'))
    else if (hasAllWords(description, kw)) checks.push(check('keyword-description', 'Frase clave en la meta descripción', 'ok', 'Las palabras están, pero no como frase completa.'))
    else checks.push(check('keyword-description', 'Frase clave en la meta descripción', 'bad', 'La meta descripción no contiene la frase clave.'))

    const slug = path.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ') ?? ''
    if (path === '/') checks.push(check('keyword-slug', 'Frase clave en la URL', 'good', 'Es la página de inicio.'))
    else if (has(slug, kw) || hasAllWords(slug, kw)) checks.push(check('keyword-slug', 'Frase clave en la URL', 'good', 'La URL contiene la frase clave.'))
    else checks.push(check('keyword-slug', 'Frase clave en la URL', 'ok', 'La URL no contiene la frase clave (cambiarla requiere una redirección 301).'))

    if (content) {
      const h1 = content.h1.join(' ')
      if (has(h1, kw) || hasAllWords(h1, kw)) checks.push(check('keyword-h1', 'Frase clave en el H1', 'good', 'El encabezado principal contiene la frase clave.'))
      else checks.push(check('keyword-h1', 'Frase clave en el H1', 'bad', 'El H1 de la página no contiene la frase clave.'))

      if (has(content.intro, kw) || hasAllWords(content.intro, kw)) checks.push(check('keyword-intro', 'Frase clave en la introducción', 'good', 'La frase clave aparece en el primer párrafo.'))
      else checks.push(check('keyword-intro', 'Frase clave en la introducción', 'bad', 'Menciona la frase clave en el primer párrafo.'))

      const subheads = content.subheadings.filter((h) => has(h, kw) || hasAllWords(h, kw)).length
      if (!content.subheadings.length) checks.push(check('keyword-subheadings', 'Frase clave en subtítulos', 'ok', 'La página no tiene subtítulos H2/H3.'))
      else if (subheads) checks.push(check('keyword-subheadings', 'Frase clave en subtítulos', 'good', `Aparece en ${subheads} de ${content.subheadings.length} subtítulos.`))
      else checks.push(check('keyword-subheadings', 'Frase clave en subtítulos', 'ok', 'Usa la frase clave (o sinónimos) en algún H2 o H3.'))

      const total = words(content.text).length
      const hits = count(content.text, kw)
      const density = total ? ((hits * kwWords) / total) * 100 : 0
      const label = 'Densidad de la frase clave'
      if (!hits) checks.push(check('keyword-density', label, 'bad', 'La frase clave no aparece en el texto de la página.'))
      else if (density < 0.5) checks.push(check('keyword-density', label, 'ok', `Aparece ${hits} ${hits === 1 ? 'vez' : 'veces'} (${density.toFixed(1)}%). Lo ideal es entre 0.5% y 3%.`))
      else if (density > 3) checks.push(check('keyword-density', label, 'bad', `Aparece ${hits} veces (${density.toFixed(1)}%): parece relleno de palabras clave.`))
      else checks.push(check('keyword-density', label, 'good', `Aparece ${hits} veces (${density.toFixed(1)}%). ¡Perfecto!`))

      const withAlt = content.images.filter((img) => img.alt)
      if (content.images.length && withAlt.some((img) => has(img.alt, kw) || hasAllWords(img.alt, kw)))
        checks.push(check('keyword-alt', 'Frase clave en el texto alternativo', 'good', 'Alguna imagen la incluye en su atributo alt.'))
      else if (content.images.length) checks.push(check('keyword-alt', 'Frase clave en el texto alternativo', 'ok', 'Ninguna imagen incluye la frase clave en su atributo alt.'))
    }
  }

  // --- Content ---------------------------------------------------------------------------------
  if (content) {
    const total = words(content.text).length
    if (total >= 300) checks.push(check('text-length', 'Longitud del texto', 'good', `El texto tiene ${total} palabras.`))
    else if (total >= 200) checks.push(check('text-length', 'Longitud del texto', 'ok', `El texto tiene ${total} palabras; se recomiendan al menos 300.`))
    else checks.push(check('text-length', 'Longitud del texto', 'bad', `El texto tiene solo ${total} palabras; se recomiendan al menos 300.`))

    if (content.h1.length === 1) checks.push(check('single-h1', 'Encabezado H1', 'good', 'La página tiene un único H1.'))
    else if (!content.h1.length) checks.push(check('single-h1', 'Encabezado H1', 'bad', 'La página no tiene H1.'))
    else checks.push(check('single-h1', 'Encabezado H1', 'ok', `La página tiene ${content.h1.length} H1; lo recomendable es uno.`))

    const missingAlt = content.images.filter((img) => img.alt === null).length
    if (!content.images.length) checks.push(check('images', 'Imágenes', 'ok', 'La página no tiene imágenes.'))
    else if (missingAlt) checks.push(check('images', 'Imágenes', 'bad', `${missingAlt} de ${content.images.length} imágenes no tienen atributo alt.`))
    else checks.push(check('images', 'Imágenes', 'good', `Las ${content.images.length} imágenes tienen atributo alt.`))

    if (content.internalLinks) checks.push(check('internal-links', 'Enlaces internos', 'good', `Hay ${content.internalLinks} enlaces internos.`))
    else checks.push(check('internal-links', 'Enlaces internos', 'bad', 'Agrega enlaces a otras páginas del sitio.'))

    if (content.externalLinks) checks.push(check('external-links', 'Enlaces salientes', 'good', `Hay ${content.externalLinks} enlaces a otros sitios.`))
    else checks.push(check('external-links', 'Enlaces salientes', 'ok', 'No hay enlaces a otros sitios.'))
  }

  const points = { good: 9, ok: 6, bad: 3 }
  const order = { bad: 0, ok: 1, good: 2 }
  checks.sort((a, b) => order[a.status] - order[b.status])
  const score = checks.length ? Math.round((checks.reduce((sum, c) => sum + points[c.status], 0) / (checks.length * 9)) * 100) : 0

  return { checks, score }
}

/** Traffic-light status of a score (same thresholds as Yoast). */
export const scoreStatus = (score) => (score == null ? 'none' : score >= 70 ? 'good' : score >= 45 ? 'ok' : 'bad')
