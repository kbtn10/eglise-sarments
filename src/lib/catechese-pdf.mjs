import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { PDFDocument, rgb } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'
import { IDENTITY_FIELDS, FAMILY_CHOICES, RECEIVED_CHOICES, REQUESTED_CHOICES, HELP_CHOICES } from './catechese-schema.mjs'

const asset = name => path.join(process.cwd(), 'src', 'assets', 'catechese', name)
let source, fontBytes, backgrounds
function wrap(text, font, size, width) {
  const lines = []
  for (const paragraph of String(text).replace(/\t/g, ' ').split(/\r?\n/)) {
    let line = ''
    for (const word of paragraph.split(/\s+/)) {
      const candidate = line ? line + ' ' + word : word
      if (font.widthOfTextAtSize(candidate, size) <= width) { line = candidate; continue }
      if (line) { lines.push(line); line = '' }
      // Exceptional unbroken strings are wrapped without dropping characters.
      for (const character of word) {
        if (font.widthOfTextAtSize(line + character, size) > width && line) { lines.push(line); line = '' }
        line += character
      }
    }
    lines.push(line)
  }
  return lines
}

// Reuse the exact two-page paper form instead of recreating its layout.
// Overflow is continued in an annex, never silently truncated.
export async function registrationPdf(row) {
  source ||= await readFile(asset('formulaire-2026-2027.pdf'))
  fontBytes ||= await readFile(asset('NotoSans-Regular.ttf'))
  backgrounds ||= await Promise.all([1,2].map(i => readFile(asset(`formulaire-page-${i}.png`))))
  const original = await PDFDocument.load(source)
  const pdf = await PDFDocument.create()
  // Lossless 200-dpi renders of the unchanged original pages form the background.
  // This avoids hidden placeholder text corrupting copy/paste of filled answers.
  for (const [i, page] of original.getPages().entries()) {
    const image = await pdf.embedPng(backgrounds[i])
    const copy = pdf.addPage([page.getWidth(),page.getHeight()])
    copy.drawImage(image, { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() })
  }
  pdf.registerFontkit(fontkit)
  const font = await pdf.embedFont(fontBytes, { subset: true })
  const pages = pdf.getPages(), data = row.donnees, overflow = []
  function fill(page, field, label, x, top, width = 499, height = 24, override) {
    page.drawRectangle({ x: x + 1, y: page.getHeight() - top - height + 1, width: width - 2, height: height - 2, color: rgb(1, 1, 1) })
    let text = override ?? data[field] ?? ''
    let lines = wrap(text, font, 9, width - 12)
    if (lines.length * 11 > height - 4) { overflow.push([label, text]); lines = ['Voir annexe : ' + label] }
    lines.forEach((line, i) => page.drawText(line, { x: x + 6, y: page.getHeight() - top - 14 - i * 11, font, size: 9, color: rgb(.08, .08, .12) }))
  }
  const tops = [110.6,165.7,221.3,276.9,332.4,388,443.1,498.7,554.3,609.8,665.4,720.5,776.1]
  const date = /^\d{4}-\d{2}-\d{2}$/.test(data.date_naissance) ? data.date_naissance.split('-').reverse().join('/') : data.date_naissance
  IDENTITY_FIELDS.forEach(([field, label], i) => fill(pages[0], field, label, 47.7, tops[i], 499, 24, field === 'date_naissance' ? date : undefined))
  const second = pages[1]
  fill(second, 'parcours', 'J’inscris mon enfant à', 47, 159.8)
  fill(second, 'engagement', 'Engagement', 47, 214.8)
  fill(second, 'details_sacrements', 'Paroisse et date des sacrements reçus', 47, 354.3)
  fill(second, 'remarques', 'Remarques éventuelles', 46.3, 624.7, 499, 97)
  if (data.situation_autre) fill(second, 'situation_autre', 'Autre situation', 161, 102, 375, 18)
  function checks(name, options, x, ys) {
    options.forEach((choice, i) => {
      if (!data[name]?.includes(choice)) return
      const y = second.getHeight() - ys[i] - 4.4
      second.drawLine({ start: { x: x + 1.5, y: y - 2.8 }, end: { x: x + 7.3, y: y + 2.8 }, thickness: 1.2, color: rgb(.2,.05,.35) })
      second.drawLine({ start: { x: x + 1.5, y: y + 2.8 }, end: { x: x + 7.3, y: y - 2.8 }, thickness: 1.2, color: rgb(.2,.05,.35) })
    })
  }
  checks('situation_familiale', FAMILY_CHOICES, 45.6, [58.2,73.8,89.4,106.5])
  checks('sacrements_recus', RECEIVED_CHOICES, 48, [277.7,293.3,308.9])
  checks('sacrements_souhaites', REQUESTED_CHOICES, 48.4, [414.4,430,445.6])
  checks('aide', HELP_CHOICES, 48.8, [535.2,550.8,566.4])

  let annex, y
  for (const [label, text] of overflow) {
    const lines = [label, ...wrap(text, font, 10, 490), '']
    for (const line of lines) {
      if (!annex || y < 55) {
        annex = pdf.addPage([594.96, 841.92]); y = 765
        annex.drawText('Annexe - réponses complètes', { x: 50, y: 795, font, size: 14 })
      }
      annex.drawText(line, { x: 50, y, font, size: 10 }); y -= 15
    }
  }
  const stamp = `Réf. ${row.reference} | Déposée le ${new Date(row.created_at).toLocaleDateString('fr-BE', { timeZone: 'Europe/Brussels' })}`
  pdf.getPages().forEach((page, i) => page.drawText(`${stamp} | ${i + 1}/${pdf.getPageCount()}`, { x: 48, y: 17, font, size: 7, color: rgb(.35,.35,.4) }))
  pdf.setTitle(`Inscription catéchèse ${row.reference}`)
  pdf.setAuthor('Unité pastorale des Sarments Forestois')
  return pdf.save()
}
