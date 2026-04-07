import { supabaseAdmin } from './supabase/server'
import { PLANS, PlanType } from './stripe'

export interface UsageStatus {
  plan: PlanType
  used: number
  limit: number
  canUse: boolean
}

export async function getUserUsageStatus(clerkUserId: string): Promise<UsageStatus> {
  // Get user row
  const { data: userRow } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('clerk_id', clerkUserId)
    .single()

  if (!userRow) {
    return { plan: 'free', used: 0, limit: PLANS.free.monthlyLimit, canUse: true }
  }

  // Get active subscription
  const { data: sub } = await supabaseAdmin
    .from('subscriptions')
    .select('plan, status')
    .eq('user_id', userRow.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  const plan = (sub?.plan as PlanType) || 'free'
  const planConfig = PLANS[plan]
  const limit = planConfig.monthlyLimit

  // Count this month's usage
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)

  const { count } = await supabaseAdmin
    .from('usage_logs')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userRow.id)
    .gte('created_at', startOfMonth.toISOString())

  const used = count || 0
  const canUse = limit === Infinity || used < limit

  return { plan, used, limit: limit === Infinity ? -1 : limit, canUse }
}

export async function recordUsage(clerkUserId: string, skillType: string): Promise<void> {
  const { data: userRow } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('clerk_id', clerkUserId)
    .single()

  if (!userRow) return

  await supabaseAdmin.from('usage_logs').insert({
    user_id: userRow.id,
    skill_type: skillType,
  })
}
