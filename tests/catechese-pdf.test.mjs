import test from 'node:test'
import assert from 'node:assert/strict'
import { PDFDocument } from 'pdf-lib'
import { mkdir, writeFile } from 'node:fs/promises'
import { registrationPdf } from '../src/lib/catechese-pdf.mjs'
import { registration } from './fixtures/catechese.mjs'

test('original two-page PDF completed, overflow preserved in annex', async () => {
  const row = { reference: 'KT-2627-TEST', created_at: '2026-10-03T12:00:00Z', donnees: registration }
  const short = await registrationPdf(row)
  assert.equal((await PDFDocument.load(short)).getPageCount(), 2)
  const long = await registrationPdf({ ...row, donnees: { ...registration, adresse: 'ADRESSE TEST '.repeat(35), remarques: 'Remarques longues éèàëç TEST '.repeat(95) + ' FIN TEXTE TEST' } })
  assert.ok((await PDFDocument.load(long)).getPageCount() > 2)
  if (process.env.PDF_TEST_OUTPUT) {
    await mkdir(process.env.PDF_TEST_OUTPUT, { recursive: true })
    await writeFile(process.env.PDF_TEST_OUTPUT + '/inscription-test.pdf', short)
    await writeFile(process.env.PDF_TEST_OUTPUT + '/inscription-test-annexe.pdf', long)
  }
})
