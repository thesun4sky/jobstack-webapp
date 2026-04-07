'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { FileText, Briefcase, MessageSquare, Target } from 'lucide-react'
import { SkillType } from '@/lib/skills/systemPrompts'
import { cn } from '@/lib/utils'

const SKILLS: { skill: SkillType; label: string; icon: React.ElementType }[] = [
  { skill: 'cover-letter', label: '자기소개서', icon: FileText },
  { skill: 'resume', label: '이력서', icon: Briefcase },
  { skill: 'mock-interview', label: '모의면접', icon: MessageSquare },
  { skill: 'strategy', label: '취업전략', icon: Target },
]

export function SkillSelector() {
  const pathname = usePathname()

  return (
    <div className="flex gap-1 px-4 py-2.5 bg-white border-b border-gray-100 overflow-x-auto flex-shrink-0">
      {SKILLS.map(({ skill, label, icon: Icon }) => {
        const isActive = pathname === `/coach/${skill}`
        return (
          <Link key={skill} href={`/coach/${skill}`}>
            <motion.div
              whileTap={{ scale: 0.96 }}
              className={cn(
                'relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap',
                isActive
                  ? 'bg-primary text-white'
                  : 'text-ink-secondary hover:bg-surface hover:text-ink'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </motion.div>
          </Link>
        )
      })}
    </div>
  )
}
