'use client'

import { useUser } from '@clerk/nextjs'
import { Bell } from 'lucide-react'

interface HeaderProps {
  title?: string
  description?: string
}

export function Header({ title = '대시보드', description }: HeaderProps) {
  const { user } = useUser()

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return '좋은 아침이에요'
    if (hour < 18) return '안녕하세요'
    return '좋은 저녁이에요'
  }

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
      <div>
        <h1 className="text-xl font-semibold text-ink">{title}</h1>
        {description && (
          <p className="text-sm text-ink-secondary mt-0.5">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-surface transition-colors">
          <Bell className="w-5 h-5 text-ink-secondary" />
        </button>
        <div className="text-right">
          <p className="text-sm font-medium text-ink">
            {greeting()}, {user?.firstName || '사용자'}님
          </p>
          <p className="text-xs text-ink-muted">오늘도 함께 준비해요</p>
        </div>
      </div>
    </header>
  )
}
