'use client'

import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@clerk/nextjs'
import { SkillType } from '@/lib/skills/systemPrompts'

const STORAGE_KEY = 'jobstack-sessions'

interface SessionData {
  sessionId: string | null
  isCreating: boolean
}

interface StoredSession {
  sessionId: string
  skill: SkillType
  title: string
  createdAt: string
}

export function useCoachSession(skill: SkillType): SessionData & {
  createSession: (firstMessage: string) => Promise<string | null>
  clearSession: () => void
} {
  const { user } = useUser()
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  // Load existing session for this skill from localStorage
  useEffect(() => {
    if (!user?.id) return
    const stored = localStorage.getItem(`${STORAGE_KEY}:${user.id}:${skill}`)
    if (stored) {
      const data = JSON.parse(stored) as StoredSession
      setSessionId(data.sessionId)
    } else {
      setSessionId(null)
    }
  }, [user?.id, skill])

  const createSession = useCallback(async (firstMessage: string): Promise<string | null> => {
    if (!user?.id || sessionId || isCreating) return sessionId

    setIsCreating(true)

    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillType: skill,
          title: firstMessage.slice(0, 50) + (firstMessage.length > 50 ? '...' : ''),
        }),
      })

      if (!res.ok) return null

      const { sessionId: newSessionId } = await res.json()

      // Persist to localStorage
      const storedSession: StoredSession = {
        sessionId: newSessionId,
        skill,
        title: firstMessage.slice(0, 50),
        createdAt: new Date().toISOString(),
      }
      localStorage.setItem(
        `${STORAGE_KEY}:${user.id}:${skill}`,
        JSON.stringify(storedSession)
      )

      setSessionId(newSessionId)
      return newSessionId
    } catch {
      return null
    } finally {
      setIsCreating(false)
    }
  }, [user?.id, skill, sessionId, isCreating])

  const clearSession = useCallback(() => {
    if (!user?.id) return
    localStorage.removeItem(`${STORAGE_KEY}:${user.id}:${skill}`)
    setSessionId(null)
  }, [user?.id, skill])

  return { sessionId, isCreating, createSession, clearSession }
}
