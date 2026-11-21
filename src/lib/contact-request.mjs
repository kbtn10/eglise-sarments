export async function submitContact(client, data) {
  const { error, status } = await client.from('messages').insert([data]).abortSignal(AbortSignal.timeout(20000))
  if (error || status !== 201) throw new Error('CONTACT_UNCONFIRMED')
}
