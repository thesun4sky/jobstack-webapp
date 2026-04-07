import { auth } from '@clerk/nextjs/server'
import { getUserUsageStatus } from '@/lib/usage'

export async function GET() {
  const { userId } = await auth()
  if (!userId) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const status = await getUserUsageStatus(userId)
  return Response.json(status)
}
