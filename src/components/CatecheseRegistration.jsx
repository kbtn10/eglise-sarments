"use client"
import { catecheseEmail } from "@/data/contacts.mjs"
import { useRef, useState } from 'react'
import { IDENTITY_FIELDS, FAMILY_CHOICES, RECEIVED_CHOICES, REQUESTED_CHOICES, HELP_CHOICES, SEASON, formValues, validateRegistration } from '@/lib/catechese-schema.mjs'

const inputClass = 'mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-900 focus:outline-purple-600'

export default function CatecheseRegistration() {
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState(null)
  const inFlight = useRef(false), requestId = useRef(null), feedbackRef = useRef(null)

  async function submit(event) {
    event.preventDefault()
    if (inFlight.current) return
    const form = event.currentTarget, raw = formValues(new FormData(form))
    const checked = validateRegistration(raw)
    setErrors(checked.errors)
    setFeedback(null)
    if (Object.keys(checked.errors).length) {
      form.querySelector(`[name="${Object.keys(checked.errors)[0]}"]`)?.focus()
      return
    }
    inFlight.current = true
    setBusy(true)
    requestId.current ||= crypto.randomUUID()
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 25000)
    try {
      const response = await fetch('/api/catechese/inscriptions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
        body: JSON.stringify({ submission_id: requestId.current, donnees: checked.values, website: raw.website || '' }),
      })
      const result = await response.json()
      if (!response.ok || result.ok !== true || typeof result.reference !== 'string') {
        setErrors(result.errors || {})
        throw new Error(result.message || 'L’enregistrement de votre inscription n’a pas été confirmé.')
      }
      setFeedback({ success: true, message: `Votre demande a bien été enregistrée. Référence : ${result.reference}. Elle est en attente de validation par l’équipe catéchèse.` })
      form.reset()
      requestId.current = null
    } catch (error) {
      setFeedback({ success: false, message: error.name === 'AbortError' || error instanceof TypeError ? 'L’enregistrement n’a pas pu être confirmé. Vos réponses sont conservées. Vous pouvez réessayer avec cette même demande ; une inscription déjà enregistrée ne sera pas créée en double.' : error.message })
    } finally {
      clearTimeout(timer)
      inFlight.current = false
      setBusy(false)
      requestAnimationFrame(() => feedbackRef.current?.focus())
    }
  }

  function textField(name, label, required = false, type = 'text', help = '') {
    return <div key={name}>
      <label htmlFor={`kt-${name}`} className="font-semibold text-slate-700">{label}{required && <span className="text-red-600"> *</span>}</label>
      <input id={`kt-${name}`} name={name} type={type} required={required} maxLength={['engagement', 'parcours', 'details_sacrements', 'adresse'].includes(name) ? 500 : 200} max={type === 'date' ? new Date().toISOString().slice(0, 10) : undefined} placeholder={help} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `kt-error-${name}` : undefined} className={inputClass} />
      {errors[name] && <p id={`kt-error-${name}`} className="mt-1 text-sm text-red-700">{errors[name]}</p>}
    </div>
  }
  function choices(name, label, options, required = false) {
    return <fieldset className="space-y-3" aria-describedby={errors[name] ? `kt-error-${name}` : undefined}>
      <legend className="mb-3 font-semibold text-slate-700">{label}{required && <span className="text-red-600"> *</span>}</legend>
      {options.map(option => <label key={option} className="flex items-start gap-3 text-slate-700"><input type="checkbox" name={name} value={option} className="mt-1 h-4 w-4 accent-purple-700" />{option}</label>)}
      {errors[name] && <p id={`kt-error-${name}`} className="text-sm text-red-700">{errors[name]}</p>}
    </fieldset>
  }

  return <section id="inscription-catechese" className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
    <p className="text-sm text-slate-600">Unité pastorale des Sarments Forestois</p>
    <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">Inscription catéchèse {SEASON}</h2>
    <p className="mt-3 text-sm text-slate-600">Les champs marqués d’un astérisque sont obligatoires.</p>
    <p className="mt-2 text-sm text-slate-600">Ces informations sont destinées à l’équipe catéchèse pour traiter l’inscription de votre enfant. Elles ne sont pas publiées sur le site.</p>
    <form onSubmit={submit} onChange={() => { if (!inFlight.current) requestId.current = null }} aria-busy={busy} className="mt-8 space-y-7">
      <fieldset disabled={busy} className="space-y-7">
        {IDENTITY_FIELDS.map(args => textField(...args))}
        {choices('situation_familiale', 'Situation familiale', FAMILY_CHOICES, true)}
        {textField('situation_autre', 'Autre situation :')}
        {textField('parcours', 'J’inscris mon enfant à', true)}
        {textField('engagement', 'Je m’engage à ce que mon enfant participe à toutes les rencontres et à la retraite des SIC', true)}
        {choices('sacrements_recus', 'Mon enfant a déjà reçu un ou plusieurs sacrements', RECEIVED_CHOICES, true)}
        {textField('details_sacrements', 'Si votre enfant a déjà reçu un sacrement, nom de la paroisse et date de célébration')}
        {choices('sacrements_souhaites', 'Je souhaite que mon enfant reçoive le ou les sacrements suivants :', REQUESTED_CHOICES)}
        {choices('aide', 'Je propose mon aide :', HELP_CHOICES)}
        <div><label htmlFor="kt-remarques" className="font-semibold text-slate-700">Remarques éventuelles</label><textarea id="kt-remarques" name="remarques" rows={5} maxLength={3000} aria-invalid={!!errors.remarques} className={inputClass} />{errors.remarques && <p className="text-sm text-red-700">{errors.remarques}</p>}</div>
        <div hidden aria-hidden="true"><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      </fieldset>
      {feedback && <div ref={feedbackRef} tabIndex={-1} role={feedback.success ? 'status' : 'alert'} className={`rounded-xl border p-4 ${feedback.success ? 'border-green-200 bg-green-50 text-green-900' : 'border-red-200 bg-red-50 text-red-900'}`}><p>{feedback.message}</p>{!feedback.success && <a href={"mailto:" + catecheseEmail} className="mt-2 inline-block underline">Contacter l’équipe : {catecheseEmail}</a>}</div>}
      <button disabled={busy} type="submit" className="w-full rounded-xl bg-purple-800 px-6 py-4 font-bold text-white hover:bg-purple-900 disabled:opacity-60">{busy ? 'Enregistrement en cours…' : 'Envoyer l’inscription'}</button>
    </form>
  </section>
}
