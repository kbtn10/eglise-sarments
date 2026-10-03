import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { validateRegistration, formValues } from '../src/lib/catechese-schema.mjs'
import { handleSubmission } from '../src/lib/catechese-submission.mjs'
import { registration } from './fixtures/catechese.mjs'

const payload = () => ({ submission_id: randomUUID(), donnees: { ...registration }, website: '' })
const req = (input, headers = {}) => new Request('https://site.test/api/catechese/inscriptions', {
  method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(input),
})
const client = result => ({ rpc: () => ({ abortSignal: async () => result }) })
const run = (input, result, headers) => handleSubmission(req(input, headers), client(result), 'a'.repeat(64))

test('all original fields; free-text parcours and engagement; optional second contact', () => {
  assert.deepEqual(validateRegistration(registration).errors, {})
  assert.equal(validateRegistration({ ...registration, nom_enfant: ' évrard ' }).values.nom_enfant, 'ÉVRARD')
  const form = new FormData()
  form.append('sacrements_souhaites', 'Baptême'); form.append('sacrements_souhaites', 'Confirmation')
  assert.deepEqual(formValues(form).sacrements_souhaites, ['Baptême','Confirmation'])
})
test('reject missing, invalid types, dates, email, phones and overlong content', () => {
  for (const [field, value] of [['nom_enfant',''],['nom_pere',null],['engagement',false],['date_naissance','2016-02-30'],['date_naissance','2099-01-01'],['date_naissance','foo'],['email','invalid'],['gsm','hello'],['email_2','invalid'],['remarques','x'.repeat(3001)],['adresse','\u0000']]) {
    assert.ok(validateRegistration({ ...registration, [field]: value }).errors[field], field + ':' + value)
  }
  assert.ok(validateRegistration(null).errors.form)
})
test('checkbox enums, required groups, mutually exclusive choices', () => {
  for (const [field, value] of [['situation_familiale',[]],['sacrements_recus',['Aucun','Baptême']],['aide',['Pas disponible','Comme parent catéchiste']],['aide',['unknown']],['sacrements_souhaites','Baptême']]) {
    assert.ok(validateRegistration({ ...registration, [field]: value }).errors[field])
  }
})
test('configuration missing returns 503, never success', async () => {
  const response = await handleSubmission(req(payload()), null, 'a'.repeat(64))
  assert.equal(response.status, 503); assert.equal((await response.json()).ok, false)
})
test('confirmed database acknowledgement only returns 201 and reference', async () => {
  const response = await run(payload(), { data: { reference: 'KT-2627-000001' }, error: null })
  assert.equal(response.status, 201); assert.deepEqual(await response.json(), { ok: true, reference: 'KT-2627-000001' })
  assert.equal(response.headers.get('cache-control'), 'no-store')
})
test('same-origin visitors allowed behind Next internal hostname and TLS proxy; forwarded-host spoof rejected', async () => {
  const response = await handleSubmission(new Request('http://localhost:3110/api/catechese/inscriptions', {
    method: 'POST', headers: {'Content-Type':'application/json', Host:'www.sarmentsforestois.be', 'X-Forwarded-Proto':'https', Origin:'https://www.sarmentsforestois.be'}, body:JSON.stringify(payload()),
  }), client({data:{reference:'KT-2627-000002'}}), 'a'.repeat(64))
  assert.equal(response.status,201)
  assert.equal((await run(payload(), {}, {Host:'site.test',Origin:'https://evil.test','X-Forwarded-Host':'evil.test'})).status,403)
})
test('database errors, missing/malformed acknowledgment, lost connection never succeed', async () => {
  for (const result of [{ error: { code: '42501' } }, { data: {} }, { data: { reference: 'fake' } }, { data: { reference: 'KT-2627-000001' }, error: { code: '500' } }]) {
    assert.equal((await run(payload(), result)).status, 503)
  }
  const failing = { rpc: () => ({ abortSignal: async () => { throw new Error('timeout') } }) }
  assert.equal((await handleSubmission(req(payload()), failing, 'a'.repeat(64))).status, 503)
})
test('rate limiting and idempotency conflict reported explicitly', async () => {
  assert.equal((await run(payload(), { error: { message: 'RATE_LIMIT' } })).status, 429)
  assert.equal((await run(payload(), { error: { message: 'SUBMISSION_CONFLICT' } })).status, 409)
})
test('invalid UUID, honeypot, client data, foreign origin, size and format rejected before database', async () => {
  const never = { rpc() { throw new Error('must not reach database') } }
  for (const [input, headers, status] of [[{ ...payload(), submission_id: 'bad' },{},400],[{ ...payload(), website: 'spam' },{},400],[{ ...payload(), donnees: {} },{},422],[payload(),{ Origin: 'https://evil.test' },403],[{ ...payload(), huge: 'x'.repeat(21000) },{},413],[payload(),{ 'Content-Type': 'text/plain' },400]]) {
    assert.equal((await handleSubmission(req(input, headers), never, 'a'.repeat(64))).status, status)
  }
})
