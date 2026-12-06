/**
 * Internal page /inventario/: a static HTML table of every prerendered page (from
 * buildInventory in scripts/inventory.mjs). Written by scripts/prerender.mjs; it is not part
 * of the React app, is not listed in sitemap.xml and is marked noindex.
 */
import { PAGE_TYPES } from './inventory.mjs'

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const slug = (tipo) => tipo.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, '-')

export function renderInventoryPage(rows, { base = '/', generatedAt = new Date() } = {}) {
  const types = [...PAGE_TYPES, ...new Set(rows.map((r) => r.tipo).filter((t) => !PAGE_TYPES.includes(t)))]
  const count = (tipo) => rows.filter((r) => r.tipo === tipo).length
  const landings = count('Landing')
  const fecha = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Monterrey' }).format(generatedAt)

  const cards = types
    .filter(count)
    .map(
      (tipo) => `
      <button class="card" type="button" data-tipo="${esc(tipo)}" aria-pressed="false">
        <span class="card-n">${count(tipo)}</span>
        <span class="card-l">${esc(tipo)}</span>
      </button>`,
    )
    .join('')

  const order = (r) => (types.indexOf(r.tipo) + 1 || types.length + 1)
  const body = [...rows]
    .sort((a, b) => order(a) - order(b) || a.ruta.localeCompare(b.ruta))
    .map(
      (r) => `
        <tr data-tipo="${esc(r.tipo)}" data-q="${esc([r.ruta, r.titulo, r.descripcion, r.archivo].join(' ').toLowerCase())}">
          <td><span class="tag tag-${slug(r.tipo)}">${esc(r.tipo)}</span></td>
          <td><a href="${esc(base + r.ruta.slice(1))}" target="_blank" rel="noopener">${esc(r.ruta)}</a></td>
          <td>${esc(r.titulo)}<div class="desc">${esc(r.descripcion)}</div></td>
          <td class="file">${esc(r.archivo)}</td>
        </tr>`,
    )
    .join('')

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Inventario de páginas · Aquakita</title>
<link rel="icon" type="image/png" href="${esc(base)}favicon.png">
<style>
  :root { --primary:#0597D3; --dark:#085C7E; --accent:#EBB500; --ink:#222; --muted:#5b6472; --line:#dfe2ec; --bg:#F4F5F9; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  header { background:var(--dark); color:#fff; padding:32px 24px; }
  .wrap { max-width:1280px; margin:0 auto; }
  h1 { margin:0; font-size:32px; line-height:1.2; }
  .lede { margin:8px 0 0; opacity:.85; }
  main { padding:24px; }
  .cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(112px, 1fr)); gap:16px; margin-bottom:24px; }
  .card { display:flex; flex-direction:column; align-items:flex-start; gap:4px; padding:16px; background:#fff; border:2px solid transparent; border-radius:16px; cursor:pointer; font:inherit; color:inherit; text-align:left; box-shadow:0 1px 3px rgb(0 0 0 / .06); }
  .card:hover { border-color:var(--line); }
  .card[aria-pressed="true"] { border-color:var(--primary); }
  .card-n { font-size:40px; line-height:1; font-weight:700; color:var(--primary); }
  .card-l { color:var(--muted); }
  .tools { display:flex; flex-wrap:wrap; gap:16px; align-items:center; margin-bottom:16px; }
  .tools input { flex:1 1 280px; min-width:0; padding:8px 16px; font:inherit; border:1px solid var(--line); border-radius:999px; background:#fff; }
  .tools input:focus { outline:2px solid var(--primary); outline-offset:1px; }
  .count { color:var(--muted); }
  .reset { font:inherit; background:none; border:0; color:var(--primary); cursor:pointer; padding:0; text-decoration:underline; }
  .table { overflow-x:auto; background:#fff; border-radius:16px; box-shadow:0 1px 3px rgb(0 0 0 / .06); }
  table { width:100%; border-collapse:collapse; min-width:760px; }
  th { position:sticky; top:0; background:#fff; text-align:left; color:var(--muted); font-weight:600; padding:16px; border-bottom:2px solid var(--line); }
  td { padding:16px; border-bottom:1px solid var(--line); vertical-align:top; }
  tr:last-child td { border-bottom:0; }
  td a { color:var(--primary); font-weight:600; overflow-wrap:anywhere; }
  .desc { color:var(--muted); margin-top:4px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .file { font-family:ui-monospace, SFMono-Regular, Menlo, monospace; color:var(--muted); overflow-wrap:anywhere; }
  .tag { display:inline-block; white-space:nowrap; padding:0 8px; border-radius:999px; background:var(--bg); color:var(--dark); font-weight:600; }
  .tag-landing { background:#fff4cc; color:#7a5c00; }
  .tag-proyecto { background:#e3f3fb; }
  .empty { padding:24px; color:var(--muted); text-align:center; }
  footer { padding:0 24px 32px; color:var(--muted); }
</style>
</head>
<body>
<header>
  <div class="wrap">
    <h1>Inventario de páginas y landings</h1>
    <p class="lede">${rows.length} páginas publicadas: ${rows.length - landings} del sitio principal y ${landings} landings de campaña.</p>
  </div>
</header>
<main class="wrap">
  <section class="cards" aria-label="Filtrar por tipo">${cards}
  </section>
  <div class="tools">
    <input type="search" id="q" placeholder="Buscar por ruta, título o archivo…" aria-label="Buscar páginas">
    <span class="count" id="count" aria-live="polite">${rows.length} de ${rows.length}</span>
    <button class="reset" type="button" id="reset" hidden>Quitar filtros</button>
  </div>
  <div class="table">
    <table>
      <thead><tr><th>Tipo</th><th>Ruta</th><th>Título (SEO)</th><th>Archivo fuente</th></tr></thead>
      <tbody id="rows">${body}
      </tbody>
    </table>
    <p class="empty" id="empty" hidden>Ninguna página coincide con el filtro.</p>
  </div>
</main>
<footer class="wrap">Generado automáticamente en cada <code>npm run build</code> · ${esc(fecha)}. Página interna: no aparece en el sitemap ni en buscadores.</footer>
<script>
  const q = document.getElementById('q')
  const cards = [...document.querySelectorAll('.card')]
  const rows = [...document.querySelectorAll('#rows tr')]
  const count = document.getElementById('count')
  const reset = document.getElementById('reset')
  let tipo = ''

  function apply() {
    const text = q.value.trim().toLowerCase()
    let shown = 0
    for (const row of rows) {
      const ok = (!tipo || row.dataset.tipo === tipo) && (!text || row.dataset.q.includes(text))
      row.hidden = !ok
      if (ok) shown++
    }
    cards.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.tipo === tipo)))
    count.textContent = shown + ' de ' + rows.length
    document.getElementById('empty').hidden = shown > 0
    reset.hidden = !tipo && !text
  }

  cards.forEach((c) => c.addEventListener('click', () => { tipo = tipo === c.dataset.tipo ? '' : c.dataset.tipo; apply() }))
  q.addEventListener('input', apply)
  reset.addEventListener('click', () => { tipo = ''; q.value = ''; apply() })
</script>
</body>
</html>
`
}
