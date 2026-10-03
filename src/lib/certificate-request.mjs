// PostgreSQL accepts NULL for an unknown baptism date, but not an empty string.
export function certificatePayload(formData) {
  const data = Object.fromEntries(formData.entries())
  data.date_bapteme = data.date_bapteme?.trim() || null
  return data
}

export async function submitCertificate(client, formData, { timeoutMs = 20000 } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const { error, status } = await client
      .from('demandes_certificat')
      .insert([certificatePayload(formData)])
      .abortSignal(controller.signal)

    // An INSERT must be acknowledged by the database. Never infer success
    // from a missing error alone (network failures can have status 0).
    if (error || status !== 201) {
      const failure = new Error('Certificate submission was not confirmed')
      failure.code = error?.code || 'UNCONFIRMED_INSERT'
      failure.status = status
      throw failure
    }
  } finally {
    clearTimeout(timer)
  }
}
