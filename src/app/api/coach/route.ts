import { anthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'
import { auth } from '@clerk/nextjs/server'
import { SKILL_SYSTEM_PROMPTS, SkillType } from '@/lib/skills/systemPrompts'

export const runtime = 'edge'
export const maxDuration = 60

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { skill, messages, fileContent } = await req.json()

  const skillType = (skill as SkillType) || 'auto'
  let systemPrompt = SKILL_SYSTEM_PROMPTS[skillType] || SKILL_SYSTEM_PROMPTS['auto']

  if (fileContent) {
    systemPrompt += `\n\n---\n\n## 사용자가 첨부한 문서\n\n${fileContent}`
  }

  const result = await streamText({
    model: anthropic('claude-sonnet-4-6'),
    system: systemPrompt,
    messages,
    maxTokens: 2000,
  })

  return result.toDataStreamResponse()
}
