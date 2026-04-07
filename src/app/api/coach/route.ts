import { anthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'
import { auth } from '@clerk/nextjs/server'
import { SKILL_SYSTEM_PROMPTS, SkillType } from '@/lib/skills/systemPrompts'
import { getUserUsageStatus, recordUsage } from '@/lib/usage'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) {
    return new Response('Unauthorized', { status: 401 })
  }

  // Usage check
  const usageStatus = await getUserUsageStatus(userId)
  if (!usageStatus.canUse) {
    return Response.json(
      {
        error: 'usage_limit_exceeded',
        plan: usageStatus.plan,
        used: usageStatus.used,
        limit: usageStatus.limit,
      },
      { status: 429 }
    )
  }

  const { skill, messages, fileContent } = await req.json()

  const skillType = (skill as SkillType) || 'auto'
  let systemPrompt = SKILL_SYSTEM_PROMPTS[skillType] || SKILL_SYSTEM_PROMPTS['auto']

  if (fileContent) {
    systemPrompt += `\n\n---\n\n## 사용자가 첨부한 문서\n\n${fileContent}`
  }

  // Record usage before streaming
  await recordUsage(userId, skillType)

  const result = await streamText({
    model: anthropic('claude-sonnet-4-6'),
    system: systemPrompt,
    messages,
    maxTokens: 2000,
  })

  return result.toDataStreamResponse()
}
