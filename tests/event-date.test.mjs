import test from 'node:test'
import assert from 'node:assert/strict'
import { calendarParts, eventDateParts, eventPayload, saveEvent } from '../src/lib/event-date.mjs'

test('calendar day/month in French, including leap years, independent of timezone', () => {
  assert.deepEqual(calendarParts('2026-12-25'),{day:'25',month:'DÉC'})
  assert.deepEqual(calendarParts('2026-01-01'),{day:'1',month:'JANV'})
  assert.deepEqual(calendarParts('2028-02-29'),{day:'29',month:'FÉVR'})
  assert.deepEqual(calendarParts('2000-02-29'),{day:'29',month:'FÉVR'})
  for (const tz of ['Europe/Brussels','America/Los_Angeles','Pacific/Kiritimati']) {
    const previous=process.env.TZ
    try {process.env.TZ=tz; assert.deepEqual(calendarParts('2026-03-29'),{day:'29',month:'MARS'})}
    finally {if(previous===undefined)delete process.env.TZ;else process.env.TZ=previous}
  }
  for (const v of ['',null,undefined,'2026-02-29','1900-02-29','2026-04-31','2026-00-01','2026-13-01','2026-01-00','0000-01-01','2026-1-01','2026-01-01T00:00:00Z'])assert.equal(calendarParts(v),null)
})
test('display uses canonical date, with unchanged legacy fallback; never mutates source', () => {
  const original={event_date:'2026-12-25',day:'24',month:'JANV'}
  assert.deepEqual(eventDateParts(original),{day:'25',month:'DÉC'})
  assert.equal(original.day,'24')
  assert.deepEqual(eventDateParts({day:'26–27',month:'JUIN'}),{day:'26–27',month:'JUIN'})
  assert.deepEqual(eventDateParts({event_date:'invalid',day:'12',month:'AVR'}),{day:'12',month:'AVR'})
  assert.deepEqual(eventDateParts({}),{day:'—',month:''})
})
test('single input derives both legacy columns on create/edit and rejects impossible dates', () => {
  const form=new FormData()
  for (const [k,v]of Object.entries({title:'TEST',description:'Description',location:'TEST 10h',category:'MESSE',event_date:'2026-12-25',day:'99',month:'FAUX'}))form.set(k,v)
  assert.deepEqual(eventPayload(form),{title:'TEST',description:'Description',location:'TEST 10h',category:'MESSE',event_date:'2026-12-25',day:'25',month:'DÉC'})
  form.set('event_date','2027-01-03');assert.equal(eventPayload(form).month,'JANV');assert.equal(eventPayload(form).day,'3')
  form.set('event_date','2026-02-30');assert.throws(()=>eventPayload(form),/INVALID_EVENT_DATE/)
})
test('event saves verify database acknowledgement, including rejected/zero-row edits', async () => {
  const payload={event_date:'2026-12-25',day:'25',month:'DÉC'}
  for (const id of [undefined,'existing-id']) {
    for (const result of [{status:id?200:201,data:{id:id||'new-id'}},{status:403,error:{code:'42501'}},{status:0},{status:200,data:null},{status:201,error:{code:'ERROR'}}]) {
      const client={from:table=>{assert.equal(table,'events');const chain={eq:(key,value)=>{assert.equal(key,'id');assert.equal(value,id);return chain},select:()=>chain,single:()=>chain,abortSignal:async()=>result};return {insert:rows=>{assert.equal(id,undefined);assert.deepEqual(rows,[payload]);return chain},update:row=>{assert.ok(id);assert.deepEqual(row,payload);return chain}}}}
      if (result.data?.id&&result.status===(id?200:201))await saveEvent(client,payload,id)
      else await assert.rejects(saveEvent(client,payload,id),/EVENT_SAVE_UNCONFIRMED/)
    }
  }
})
