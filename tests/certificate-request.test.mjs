import test from 'node:test'
import assert from 'node:assert/strict'
import { certificatePayload, submitCertificate } from '../src/lib/certificate-request.mjs'

function form(date = '') {
  const data = new FormData()
  data.set('nom', 'TEST')
  data.set('date_naissance', '2000-01-01')
  data.set('date_bapteme', date)
  return data
}

test('unknown optional baptism dates are SQL NULL; known dates and required dates are preserved', () => {
  assert.equal(certificatePayload(form()).date_bapteme, null)
  assert.equal(certificatePayload(form('  ')).date_bapteme, null)
  assert.equal(certificatePayload(form('2001-01-01')).date_bapteme, '2001-01-01')
  assert.equal(certificatePayload(form()).date_naissance, '2000-01-01')
})

function clientWith(result) {
  return {
    from(table) {
      assert.equal(table, 'demandes_certificat')
      return { insert(rows) {
        assert.equal(rows[0].date_bapteme, null)
        return { abortSignal: () => result }
      } }
    },
  }
}

test('only a successful database INSERT acknowledges submission', async () => {
  await submitCertificate(clientWith({ status: 201, error: null }), form())
})

for (const response of [
  { status: 400, error: { code: '22007' } },
  { status: 403, error: { code: '42501' } },
  { status: 500, error: { code: 'SERVER_ERROR' } },
  { status: 0, error: null },
  { status: 200, error: null },
  { status: 201, error: { code: 'UNEXPECTED_ERROR' } },
]) {
  test(`does not acknowledge an unconfirmed response ${JSON.stringify(response)}`, async () => {
    await assert.rejects(submitCertificate(clientWith(response), form()))
  })
}

test('transport exceptions propagate instead of confirming success', async () => {
  const client = { from() { throw new TypeError('Failed to fetch') } }
  await assert.rejects(submitCertificate(client, form()), /Failed to fetch/)
})

test('a stalled request is aborted and never acknowledged', async () => {
  const client = { from: () => ({ insert: () => ({
    abortSignal: signal => new Promise(resolve => {
      signal.addEventListener('abort', () => resolve({ status: 0, error: { code: 'ABORTED' } }), { once: true })
    }),
  }) }) }
  await assert.rejects(submitCertificate(client, form(), { timeoutMs: 5 }), { code: 'ABORTED' })
})
