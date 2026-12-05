import { timingSafeEqual } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { notificationServerConfig, deliverNotifications } from '@/lib/secretariat-email.mjs'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request) {
  const secret = process.env.SECRETARIAT_WEBHOOK_SECRET
  const expected = Buffer.from(`Bearer ${secret || ''}`)
  const actual = Buffer.from(request.headers.get('authorization') || '')
  if (!secret || secret.length < 32 || actual.length !== expected.length || !timingSafeEqual(actual,expected))
    return Response.json({ok:false},{status:401})
  const { config, url, key, invalidVariables } = notificationServerConfig(process.env)
  if (invalidVariables.length) {
    // Whitelisted labels only. Never log the config, headers or request data.
    console.warn(`[secretariat-notifications] NOTIFICATIONS_NOT_CONFIGURED: ${invalidVariables.join(', ')}`)
    return Response.json({ok:false,error:'NOTIFICATIONS_NOT_CONFIGURED'},{status:503})
  }
  try {
    const client = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})
    const result = await deliverNotifications(client,config)
    return Response.json({ok:result.failed===0,...result},{status:result.failed ? 502 : 200})
  } catch {
    return Response.json({ok:false,error:'NOTIFICATIONS_UNCONFIRMED'},{status:503})
  }
}
