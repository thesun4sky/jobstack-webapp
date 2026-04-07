import { auth } from '@clerk/nextjs/server'
import { redirect, notFound } from 'next/navigation'
import { ChatInterface } from '@/components/coach/ChatInterface'
import { SkillSelector } from '@/components/coach/SkillSelector'
import { SkillType, SKILL_METADATA } from '@/lib/skills/systemPrompts'

const VALID_SKILLS: SkillType[] = [
  'auto',
  'cover-letter',
  'resume',
  'mock-interview',
  'strategy',
  'company-research',
  'ncs',
  'job-search',
  'salary',
  'portfolio',
  'tracker',
  'review',
  'retro',
]

interface CoachSkillPageProps {
  params: { skill: string }
}

export function generateStaticParams() {
  return VALID_SKILLS.map((skill) => ({ skill }))
}

export async function generateMetadata({ params }: CoachSkillPageProps) {
  const skill = params.skill as SkillType
  if (!VALID_SKILLS.includes(skill)) return {}
  return { title: `${SKILL_METADATA[skill].title} — JobStack` }
}

export default async function CoachSkillPage({ params }: CoachSkillPageProps) {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const skill = params.skill as SkillType
  if (!VALID_SKILLS.includes(skill)) notFound()

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <SkillSelector />
      <div className="flex-1 overflow-hidden">
        <ChatInterface skill={skill} />
      </div>
    </div>
  )
}
