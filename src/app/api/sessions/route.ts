import { auth, currentUser } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const { skillType, title } = await req.json()

  // Get or create user in Supabase
  const clerkUser = await currentUser()
  const email = clerkUser?.emailAddresses?.[0]?.emailAddress || `${userId}@clerk.local`

  const { data: userRow } = await supabaseAdmin
    .from('users')
    .upsert(
      { clerk_id: userId, email, name: clerkUser?.fullName || null },
      { onConflict: 'clerk_id' }
    )
    .select('id')
    .single()

  if (!userRow) {
    return Response.json({ error: '사용자 정보 오류' }, { status: 400 })
  }

  const { data: session, error } = await supabaseAdmin
    .from('sessions')
    .insert({
      user_id: userRow.id,
      title: title || '새 코칭 세션',
      skill_type: skillType,
      status: 'active',
    })
    .select('id')
    .single()

  if (error || !session) {
    console.error('Session creation error:', error)
    return Response.json({ error: '세션 생성 실패' }, { status: 500 })
  }

  return Response.json({ sessionId: session.id })
}
