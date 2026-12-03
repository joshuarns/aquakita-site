/**
 * Design rule: every font size of the site is a multiple of 8 (16, 24, 32, 40, 48, 56…).
 *
 * Fails (exit 1) when it finds in src/:
 *   - arbitrary Tailwind font sizes:  text-[15px], text-[1.2rem], max-md:text-[13px] …
 *   - CSS `font-size` values in px that are not a multiple of 8
 *   - inline styles with fontSize
 * Use the tokens text-16 … text-56 or the role utilities in src/styles/index.css.
 */
import { readdir, readFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'src')

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(path)
    else if (/\.(jsx?|css)$/.test(entry.name)) yield path
  }
}

const problems = []
for await (const file of walk(src)) {
  const lines = (await readFile(file, 'utf8')).split('\n')
  lines.forEach((line, i) => {
    const at = `${relative(root, file)}:${i + 1}`
    if (line.trim().startsWith('*') || line.trim().startsWith('//')) return // comments

    for (const m of line.matchAll(/(?:^|[\s"'`:])text-\[(\d*\.?\d+)(px|rem|em)\]/g)) {
      problems.push(`${at}  text-[${m[1]}${m[2]}] → use text-16/24/32/40/48/56 or a role utility`)
    }
    for (const m of line.matchAll(/font-size:\s*(\d*\.?\d+)px/g)) {
      if (Number(m[1]) % 8 !== 0) problems.push(`${at}  font-size: ${m[1]}px is not a multiple of 8`)
    }
    for (const m of line.matchAll(/--text-(\d+):\s*(\d+)px/g)) {
      if (Number(m[2]) % 8 !== 0) problems.push(`${at}  token --text-${m[1]}: ${m[2]}px is not a multiple of 8`)
    }
    if (/fontSize\s*:/.test(line)) problems.push(`${at}  inline fontSize → use a text-* class`)
  })
}

if (problems.length) {
  console.error(`✖ Type scale: ${problems.length} font size(s) break the multiples-of-8 rule\n`)
  console.error(problems.map((p) => `  ${p}`).join('\n'))
  process.exit(1)
}
console.log('✓ Type scale: every font size is a multiple of 8')
