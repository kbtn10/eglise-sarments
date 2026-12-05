import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { PGlite } from '@electric-sql/pglite'
import { emailConfig, notificationServerConfig, notificationEmail, deliverNotifications } from '../src/lib/secretariat-email.mjs'
import { markMessageRead } from '../src/lib/message-read.mjs'
import { submitContact } from '../src/lib/contact-request.mjs'

const env = { SECRETARIAT_EMAIL_ENABLED:'true',RESEND_API_KEY:'TEST-NOT-A-KEY',SECRETARIAT_EMAIL_TO:'danymortada@gmail.com',SECRETARIAT_EMAIL_FROM:'notifications@example.invalid' }
const config = emailConfig(env)
test('contact acknowledges only actual insert; HTTP and network errors never succeed', async () => {
  const input={nom:'TEST',email:'sender@example.invalid',message:'TEST'}
  for (const status of [201,200,0,400,403,500]) {
    const client={from:table=>{
      assert.equal(table,'messages')
      return {insert:rows=>{assert.deepEqual(rows,[input]);return {abortSignal:async()=>({status,error:null})}}}
    }}
    if(status===201) await submitContact(client,input)
    else await assert.rejects(submitContact(client,input),/CONTACT_UNCONFIRMED/)
  }
  await assert.rejects(submitContact({from:()=>{throw Error('network')}},input),/network/)
})
test('notifications disabled until configured; secretariat requires explicit confirmation', () => {
  assert.equal(emailConfig({}),null)
  assert.equal(emailConfig({...env,SECRETARIAT_EMAIL_ENABLED:'false'}),null)
  assert.equal(emailConfig({...env,SECRETARIAT_EMAIL_TO:'secr.upsf@gmail.com'}),null)
  assert.equal(emailConfig({...env,SECRETARIAT_EMAIL_TO:'secr.upsf@gmail.com',SECRETARIAT_EMAIL_ALLOW_PRODUCTION:'true'}).to,'secr.upsf@gmail.com')
  assert.equal(emailConfig({...env,SECRETARIAT_EMAIL_FROM:'x@example.com\r\nBcc:a@b.com'}),null)
})
test('notification config diagnostics expose only fixed labels for failed checks', () => {
  const serverEnv={
    ...env,NEXT_PUBLIC_SUPABASE_URL:'https://test.example.invalid',
    SUPABASE_SERVICE_ROLE_KEY:'TEST-SERVICE-ROLE-KEY',
  }
  const cases=[
    [{SECRETARIAT_EMAIL_ENABLED:'true '}, ['SECRETARIAT_EMAIL_ENABLED']],
    [{SECRETARIAT_EMAIL_FROM:'TEST private name <sender@example.invalid>'}, ['SECRETARIAT_EMAIL_FROM']],
    [{SECRETARIAT_EMAIL_TO:'invalid-private-recipient'}, ['SECRETARIAT_EMAIL_TO']],
    [{SECRETARIAT_EMAIL_TO:'secr.upsf@gmail.com'}, ['SECRETARIAT_EMAIL_TO (incompatible with test mode)']],
    [{RESEND_API_KEY:'',SUPABASE_SERVICE_ROLE_KEY:''}, ['RESEND_API_KEY','SUPABASE_SERVICE_ROLE_KEY']],
    [{NEXT_PUBLIC_SUPABASE_URL:''}, ['SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL']],
  ]
  for (const [overrides, expected] of cases)
    assert.deepEqual(notificationServerConfig({...serverEnv,...overrides}).invalidVariables,expected)
  const valid=notificationServerConfig(serverEnv)
  assert.deepEqual(valid.invalidVariables,[])
  assert.deepEqual(valid.config,config)
  assert.equal(valid.config.testOnly,true)
  assert.equal(valid.url,serverEnv.NEXT_PUBLIC_SUPABASE_URL)
  assert.equal(notificationServerConfig({...serverEnv,SUPABASE_URL:'https://private.example.invalid'}).url,'https://private.example.invalid')
})
test('contact email reads like a forward, with the original message and no database fields', () => {
  const id=randomUUID()
  const job={numero:42,source_table:'messages',source_id:id,created_at:'2026-12-05T19:19:02Z',payload:{
    id,nom:'Éléonore Exemple',email:'applicant@example.invalid',message:'Bonjour,\n\n<em>Texte original</em>.',
    created_at:'2026-12-05T19:19:02Z',lu:false,lu_at:null,is_read:false,
  }}
  const mail=notificationEmail(job,config)
  assert.deepEqual(mail,{
    from:config.from,to:['danymortada@gmail.com'],reply_to:'applicant@example.invalid',
    subject:'[Sarments] Message de contact — n° 42',
    text:[
      'Message transmis depuis le formulaire de contact des Sarments Forestois.',
      'De : Éléonore Exemple <applicant@example.invalid>\nReçu le : 5 décembre 2026 à 20:19',
      job.payload.message,
      'Pour répondre à la personne, cliquez sur « Répondre ».',
    ].join('\n\n'),
  })
  assert.throws(()=>notificationEmail({...job,payload:{email:'x@a.com\nBcc:evil@b.com'}},config),/INVALID_REPLY_TO/)
})
test('certificate email groups completed fields, formats dates, and retains future submitted details', () => {
  const id=randomUUID()
  const job={numero:43,source_table:'demandes_certificat',source_id:id,created_at:'2026-07-10T18:25:00Z',payload:{
    id,prenom:'Alex',nom:'Exemple',email:'applicant@example.invalid',
    motif:'La confirmation',telephone:'0000000000',date_naissance:'2001-02-03',
    nom_pere:'Parent A',nom_mere:'Parent B',adresse_envoi:'Première ligne\nDeuxième ligne',
    eglise_bapteme:'Saint-Denis',date_bapteme:'2002-03-04',adresse_moment_bapteme:'Adresse fictive',
    remarques:'TEST\nDeux lignes',champ_futur:'Préservé',est_traite:false,lu:false,
  }}
  const mail=notificationEmail(job,config)
  assert.equal(mail.subject,'[Sarments] Demande de certificat — n° 43')
  assert.equal(mail.reply_to,job.payload.email)
  assert.equal(mail.from,config.from)
  assert.deepEqual(mail.to,[config.to])
  assert.equal(mail.html,undefined)
  assert.match(mail.text,/De : Alex Exemple <applicant@example.invalid>\nReçu le : 10 juillet 2026 à 20:25/)
  for (const text of ['Demande\nMotif de la demande : La confirmation','Téléphone : 0000000000',
    'Date de naissance : 3 février 2001','Nom du père : Parent A','Nom de la mère : Parent B',
    'Adresse d’envoi : Première ligne\nDeuxième ligne','Baptême\nÉglise du baptême : Saint-Denis',
    'Date du baptême : 4 mars 2002','Adresse au moment du baptême : Adresse fictive',
    'Remarques\nTEST\nDeux lignes','Autres renseignements\nchamp futur : Préservé'])
    assert.ok(mail.text.includes(text),text)
  for (const text of [id,'est traite','lu :','T18:25:00Z']) assert.ok(!mail.text.includes(text),text)
  const withoutOptional=notificationEmail({...job,payload:{...job.payload,date_bapteme:null,remarques:'  '}},config)
  assert.doesNotMatch(withoutOptional.text,/Date du baptême|Remarques|Non précisé/)
})
test('identical requests have distinct subjects, stable on retries, even before the migration', () => {
  for (const source_table of ['messages','demandes_certificat']) {
    const first={id:randomUUID(),source_table,payload:{email:'test@example.invalid'},created_at:'2026-12-05T12:00:00Z'}
    const second={...first,id:randomUUID()}
    for (const [a,b] of [[first,second],[{...first,numero:7},{...second,numero:8}]]) {
      assert.notEqual(notificationEmail(a,config).subject,notificationEmail(b,config).subject)
      assert.equal(notificationEmail(a,config).subject,notificationEmail({...a},config).subject)
    }
  }
})
test('message read is immediately optimistic, confirmed by database; failure rolls back', async () => {
  const msg={id:randomUUID(),lu_at:null}, changes=[]
  const client={rpc:()=>({abortSignal:async()=>({data:{id:msg.id,lu_at:'2026-11-21T12:00:00Z'}})})}
  const pending=markMessageRead(client,msg,x=>changes.push(x),()=>assert.fail('rollback'))
  assert.ok(changes[0].lu_at)
  await pending
  assert.equal(changes[1].lu_at,'2026-11-21T12:00:00Z')
  const failed={rpc:()=>({abortSignal:async()=>({error:{code:'42501'}})})}
  let rolled=false
  await assert.rejects(markMessageRead(failed,msg,()=>{},x=>{rolled=x===msg}))
  assert.equal(rolled,true)
  await markMessageRead({rpc:()=>assert.fail('already read')},{...msg,lu_at:'saved'},()=>{},()=>{})
})

test('provider refusals, invalid acknowledgement and changed recipient stay pending, never marked sent', async () => {
  for (const mode of ['400','429','500','missing-id','timeout','recipient-changed']) {
    const job={id:randomUUID(),lease_token:randomUUID(),source_table:'messages',source_id:randomUUID(),created_at:new Date().toISOString(),payload:{email:'sender@example.invalid',message:'TEST'}}
    if(mode==='recipient-changed')job.delivery={...notificationEmail(job,config),to:['different@example.invalid']}
    let finish
    const client={rpc:(name,args)=>({abortSignal:async()=>{
      if(name==='claim_secretariat_email')return {data:[job]}
      if(name==='prepare_secretariat_email')return {data:args.p_delivery}
      finish=args;return {data:true}
    }})}
    const result=await deliverNotifications(client,config,async()=>{
      if(mode==='timeout')throw Error('network timeout')
      if(mode==='recipient-changed')assert.fail('must not send to old recipient')
      if(mode==='missing-id')return Response.json({})
      return Response.json({message:'SECRET PROVIDER BODY MUST NOT BE LOGGED'},{status:Number(mode)})
    })
    assert.deepEqual(result,{accepted:0,failed:1})
    assert.equal(finish.p_provider_id,null)
    assert.ok(finish.p_error)
    assert.ok(!finish.p_error.includes('SECRET PROVIDER BODY'))
  }
})

test('real PostgreSQL: triggers, private queue, both mail paths, concurrency lease, retries, persistence and authorized reads', async () => {
  const db=new PGlite(), admin=randomUUID(), outsider=randomUUID()
  try {
    await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
      create schema auth;
      create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      create table public.catechese_admins(user_id uuid primary key);
      create table public.messages(id uuid primary key default gen_random_uuid(),nom text,email text,message text,created_at timestamptz default now());
      create table public.demandes_certificat(id uuid primary key default gen_random_uuid(),nom text,email text,date_bapteme date,remarques text,created_at timestamptz default now());
      insert into public.messages(nom,email,message) values('OLD','old@example.invalid','do not mail historical data');`)
    await db.query('insert into catechese_admins values ($1)',[admin])
    await db.exec(await readFile(new URL('../supabase/notifications-secretariat.sql',import.meta.url),'utf8'))
    assert.equal((await db.query('select * from secretariat_email_outbox')).rows.length,0)
    const id=randomUUID(), cert=randomUUID()
    await db.query('insert into messages(id,nom,email,message) values($1,$2,$3,$4)',[id,'TEST Contact','sender@example.invalid','Message TEST'])
    await db.query('insert into demandes_certificat(id,nom,email,remarques) values($1,$2,$3,$4)',[cert,'TEST Certificat','sender@example.invalid','Certificat TEST'])
    assert.equal((await db.query('select * from secretariat_email_outbox')).rows.length,2)
    const migration=await readFile(new URL('../supabase/notifications-reference.sql',import.meta.url),'utf8')
    await db.exec(migration)
    await db.exec(migration)
    const numbers=(await db.query('select numero from secretariat_email_outbox')).rows.map(r=>r.numero)
    assert.equal(new Set(numbers).size,2)
    assert.ok(numbers.every(n=>Number.isInteger(n) && n>0))
    assert.equal((await db.query('select * from claim_secretariat_email($1)',[config.to])).rows.length,0,'test mode must not forward unmarked requests to personal inbox')
    await db.exec('set role anon')
    await assert.rejects(db.query('select * from secretariat_email_outbox'),/permission denied/)
    await assert.rejects(db.query('select claim_secretariat_email()'),/permission denied/)
    await assert.rejects(db.query('select mark_secretariat_message_read($1)',[id]),/permission denied/)
    await db.exec('reset role;set role authenticated')
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[outsider])
    await assert.rejects(db.query('select mark_secretariat_message_read($1)',[id]),/FORBIDDEN/)
    await db.query("select set_config('request.jwt.claim.sub',$1,false)",[admin])
    const first=(await db.query('select mark_secretariat_message_read($1) as result',[id])).rows[0].result
    assert.ok(first.lu_at)
    assert.deepEqual((await db.query('select mark_secretariat_message_read($1) as result',[id])).rows[0].result,first)
    await db.exec('reset role')
    assert.ok((await db.query('select lu_at from messages where id=$1',[id])).rows[0].lu_at)
    assert.equal((await db.query('select * from secretariat_email_outbox')).rows.length,2,'read does not send another email')
    await db.exec('set role service_role')
    const signatures={claim_secretariat_email:['p_test_recipient'],prepare_secretariat_email:['p_id','p_token','p_delivery'],finish_secretariat_email:['p_id','p_token','p_provider_id','p_error']}
    const client={rpc:(name,args={})=>({abortSignal:async()=>{
      try {
        const params=signatures[name].map(k=>args[k]), slots=params.map((_,i)=>`$${i+1}`).join(',')
        const result=await db.query(name==='claim_secretariat_email' ? `select * from public.${name}(${slots})` : `select public.${name}(${slots}) as result`,params)
        return {data:name==='claim_secretariat_email'?result.rows:result.rows[0].result}
      } catch(e){return {error:{code:e.code}}}
    }})}
    const provider=new Map(), calls=[]
    const send=async(url,options)=>{
      assert.equal(url,'https://api.resend.com/emails')
      calls.push(options)
      const key=options.headers['Idempotency-Key']
      if(!provider.has(key)) provider.set(key,{id:randomUUID()})
      return Response.json(provider.get(key))
    }
    const operationalConfig={...config,testOnly:false}
    assert.deepEqual(await deliverNotifications(client,config,send),{accepted:0,failed:0},'personal test mode skips unmarked rows')
    assert.deepEqual(await deliverNotifications(client,operationalConfig,send),{accepted:1,failed:0})
    assert.deepEqual(await deliverNotifications(client,operationalConfig,send),{accepted:1,failed:0})
    assert.deepEqual(await deliverNotifications(client,config,send),{accepted:0,failed:0})
    assert.equal(provider.size,2)
    for (const c of calls) assert.equal(JSON.parse(c.body).reply_to,'sender@example.invalid')
    assert.ok(calls.some(c=>JSON.parse(c.body).subject.includes('Message de contact')))
    assert.ok(calls.some(c=>JSON.parse(c.body).subject.includes('Demande de certificat')))
    await db.exec('reset role')
    const retryId=randomUUID()
    await db.query('insert into messages(id,nom,email,message) values($1,$2,$3,$4)',[retryId,'TEST Retry','sender@example.invalid','Network TEST'])
    await db.exec('set role service_role')
    // Provider accepts, but response is lost. Retry must use the same key/body.
    let lostBody
    assert.deepEqual(await deliverNotifications(client,operationalConfig,async(u,o)=>{lostBody=o.body;await send(u,o);throw Error('lost response')}),{accepted:0,failed:1})
    assert.equal(provider.size,3)
    assert.deepEqual(await deliverNotifications(client,config,send),{accepted:0,failed:0},'backoff')
    await db.query("update secretariat_email_outbox set next_attempt_at=now()-interval '1 minute' where source_id=$1",[retryId])
    assert.deepEqual(await deliverNotifications(client,operationalConfig,send),{accepted:1,failed:0})
    assert.equal(calls.at(-1).body,lostBody)
    assert.equal(provider.size,3,'one effective email despite lost response')
    // A crashed worker retains an exclusive lease; stale completion is refused.
    await db.exec('reset role')
    const crashId=randomUUID()
    await db.query('insert into messages(id,nom,email,message) values($1,$2,$3,$4)',[crashId,'TEST Crash','sender@example.invalid','TEST'])
    await db.exec('set role service_role')
    const lease=(await db.query('select * from claim_secretariat_email()')).rows[0]
    assert.equal((await db.query('select * from claim_secretariat_email()')).rows.length,0)
    assert.equal((await db.query('select finish_secretariat_email($1,$2,null,$3) as ok',[lease.id,randomUUID(),'STALE'])).rows[0].ok,false)
    await db.query("update secretariat_email_outbox set first_attempt_at=now()-interval '24 hours',lease_until=now()-interval '1 minute' where id=$1",[lease.id])
    assert.deepEqual(await deliverNotifications(client,config,send),{accepted:0,failed:0})
    assert.equal((await db.query('select status from secretariat_email_outbox where id=$1',[lease.id])).rows[0].status,'review')
    assert.equal(provider.size,3)
    await db.exec('reset role')
    assert.equal((await db.query('select count(*)::int as n from messages')).rows[0].n,4,'source data preserved')
    assert.equal((await db.query('select count(*)::int as n from demandes_certificat')).rows[0].n,1)
    await db.query('insert into messages(nom,email,message) values($1,$2,$3)',['TEST TECHNIQUE - NE PAS TRAITER',config.to,'Only this fixture can reach the personal test inbox'])
    await db.exec('set role service_role')
    assert.deepEqual(await deliverNotifications(client,config,send),{accepted:1,failed:0})
  } finally {await db.close()}
})
