export async function submitIntention(client, formData) {
  const texte = String(formData.get('texte') || '').trim()
  if (!texte) throw new Error('INTENTION_EMPTY')

  const prenom = String(formData.get('prenom') || '').trim() || 'Anonyme'
  const { error, status } = await client
    .from('intentions')
    .insert({ prenom, texte, is_approved: false })
    .abortSignal(AbortSignal.timeout(20000))

  if (error || status !== 201) throw new Error('INTENTION_UNCONFIRMED')
}
