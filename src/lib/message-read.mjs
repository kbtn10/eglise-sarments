export async function markMessageRead(client, message, onRead, onRollback) {
  if (message.lu_at) return
  onRead({ ...message, lu_at: new Date().toISOString() })
  try {
    const { data, error } = await client.rpc('mark_secretariat_message_read', {p_id:String(message.id)}).abortSignal(AbortSignal.timeout(10000))
    if (error || !data?.lu_at || String(data.id) !== String(message.id)) throw new Error('READ_NOT_SAVED')
    onRead({...message,lu_at:data.lu_at})
  } catch (error) {
    onRollback(message)
    throw error
  }
}
