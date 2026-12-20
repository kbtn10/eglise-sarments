"use client"
import { displayDate } from "@/lib/display-date.mjs"
import { useCallback, useEffect, useState } from 'react'
import { supabaseBrowser } from '@/lib/supabase-browser'
import { IDENTITY_FIELDS, OTHER_FIELDS } from '@/lib/catechese-schema.mjs'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

const statuses = ['Nouvelle', 'En cours', 'À compléter', 'Validée']
export async function registrationApi(path = '', options = {}) {
  const { data: { session } } = await supabaseBrowser.auth.getSession()
  if (!session?.access_token) throw new Error('Session expirée. Reconnectez-vous.')
  const response = await fetch(`/api/catechese/inscriptions${path}`, { ...options, cache: 'no-store', signal: AbortSignal.timeout(20000), headers: { ...options.headers, Authorization: `Bearer ${session.access_token}` } })
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || 'Le service est momentanément indisponible.')
  }
  return response
}

export default function CatecheseAdmin({ onUnread }) {
  const [rows, setRows] = useState([]), [total, setTotal] = useState(0), [page, setPage] = useState(0)
  const [query, setQuery] = useState(''), [status, setStatus] = useState('')
  const [error, setError] = useState(''), [loading, setLoading] = useState(true), [selected, setSelected] = useState(null), [actionBusy, setActionBusy] = useState(false)
  const load = useCallback(async (signal) => {
    setLoading(true)
    try {
      const parameters = new URLSearchParams({ page: String(page), q: query, statut: status })
      const data = await (await registrationApi('?' + parameters)).json()
      if (signal?.aborted) return
      setRows(data.rows); setTotal(data.total); onUnread(data.unread); setError('')
    } catch (e) { if (!signal?.aborted) setError(e.message) }
    finally { if (!signal?.aborted) setLoading(false) }
  }, [page, query, status, onUnread])
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => load(controller.signal), 250)
    const interval = setInterval(() => load(controller.signal), 60000)
    return () => { controller.abort(); clearTimeout(timer); clearInterval(interval) }
  }, [load])

  async function change(row, patch) {
    setActionBusy(true)
    setError('')
    try {
      const result = await (await registrationApi('/' + row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(patch) })).json()
      if (!result.ok) throw new Error('La modification n’a pas été confirmée.')
      const updated = { ...row, ...result.row }
      setSelected(current => current?.id === row.id ? updated : current)
      await load()
      return updated
    } catch (e) { setError(e.message); return row }
    finally { setActionBusy(false) }
  }
  async function open(row) {
    setSelected(row)
    if (!row.lu_at) await change(row, { lu: true })
  }
  async function pdf(row) {
    setActionBusy(true)
    setError('')
    try {
      const response = await registrationApi('/' + row.id + '/pdf')
      if (!response.headers.get('content-type')?.includes('application/pdf')) throw new Error('La réponse ne contient pas de PDF.')
      const url = URL.createObjectURL(await response.blob())
      const link = document.createElement('a'); link.href = url; link.download = `inscription-${row.reference}.pdf`; link.click()
      setTimeout(() => URL.revokeObjectURL(url), 10000)
    } catch (e) { setError(e.message) }
    finally { setActionBusy(false) }
  }

  return <section className="space-y-6">
    <div><h2 className="text-xl font-semibold text-slate-900">Inscriptions catéchèse</h2><p className="mt-1 text-sm text-slate-600">Année pastorale 2026-2027 · {total} inscription(s)</p></div>
    <div className="flex flex-wrap gap-3">
      <label className="flex-1 text-sm">Recherche par nom<input value={query} onChange={e => { setQuery(e.target.value); setPage(0) }} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-3" /></label>
      <label className="text-sm">Statut<select value={status} onChange={e => { setStatus(e.target.value); setPage(0) }} className="mt-1 block rounded-lg border border-slate-300 bg-white p-3"><option value="">Tous</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
      <button onClick={() => load()} className="self-end rounded-lg border bg-white p-3 text-sm">Actualiser</button>
    </div>
    {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-900">{error}</p>}
    {loading && <p role="status">Chargement des inscriptions…</p>}
    {!loading && !error && !rows.length && <p>Aucune inscription pour ces critères.</p>}
    <div className="space-y-3">{rows.map(row => <article key={row.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
      <div><p className="font-semibold text-slate-900">{row.donnees.prenom_enfant} {row.donnees.nom_enfant}{!row.lu_at && <span className="ml-2 rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800">Non lue</span>}</p><p className="mt-1 text-sm text-slate-600">{row.reference} · {row.donnees.parcours} · {row.statut}</p><p className="mt-1 text-sm text-slate-600">{row.donnees.email} · {displayDate(row.created_at)}</p></div>
      <div className="flex flex-wrap gap-2"><button disabled={actionBusy} onClick={() => open(row)} className="rounded-lg border px-4 py-2 text-sm">Ouvrir la fiche</button><button disabled={actionBusy} onClick={() => pdf(row)} className="rounded-lg bg-blue-700 px-4 py-2 text-sm text-white">Télécharger le PDF</button></div>
    </article>)}</div>
    <div className="flex items-center gap-4"><button disabled={page === 0 || loading} onClick={() => setPage(p => p - 1)} className="rounded-lg border bg-white px-3 py-2 disabled:opacity-40">Précédent</button><span className="text-sm">Page {page + 1}</span><button disabled={(page + 1) * 50 >= total || loading} onClick={() => setPage(p => p + 1)} className="rounded-lg border bg-white px-3 py-2 disabled:opacity-40">Suivant</button></div>
    <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null) }}><DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto bg-white p-6">
      <DialogHeader><DialogTitle>{selected?.reference} — Inscription catéchèse</DialogTitle></DialogHeader>
      {selected && <>
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-900">{error}</p>}
        <label className="text-sm font-semibold">Statut du dossier<select disabled={actionBusy} value={selected.statut} onChange={e => change(selected, { statut: e.target.value })} className="ml-3 rounded-lg border p-2">{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
        <dl className="space-y-4">{[...IDENTITY_FIELDS, ['situation_familiale','Situation familiale'], ...OTHER_FIELDS.slice(0,3), ['sacrements_recus','Sacrements déjà reçus'], OTHER_FIELDS[3], ['sacrements_souhaites','Sacrements souhaités'], ['aide','Aide proposée'], OTHER_FIELDS[4]].map(([name,label]) => <div key={name}><dt className="text-sm font-semibold text-slate-600">{label}</dt><dd className="whitespace-pre-wrap break-words text-slate-900">{Array.isArray(selected.donnees[name]) ? selected.donnees[name].join(', ') || '—' : selected.donnees[name] || '—'}</dd></div>)}</dl>
        <button disabled={actionBusy} onClick={() => pdf(selected)} className="rounded-lg bg-blue-700 px-4 py-3 text-white">Télécharger le PDF</button>
      </>}
    </DialogContent></Dialog>
  </section>
}
