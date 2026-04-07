'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@clerk/nextjs'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MessageSquare, FileText, BarChart2, ArrowRight } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Main } from '@/components/layout/Main'
import { StaggerContainer, StaggerItem } from '@/components/ui/FadeUpSection'

const quickActions = [
  {
    href: '/coach',
    icon: MessageSquare,
    title: 'AI 코칭 시작',
    description: '자소서, 면접 준비를 AI 튜터와 함께',
    color: 'bg-primary',
  },
  {
    href: '/reports',
    icon: FileText,
    title: '내 문서 보기',
    description: '저장된 자소서와 이력서 확인',
    color: 'bg-accent',
  },
  {
    href: '/billing',
    icon: BarChart2,
    title: '구독 관리',
    description: '플랜 확인 및 업그레이드',
    color: 'bg-success',
  },
]

export default function DashboardPage() {
  const { isLoaded, isSignedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.replace('/sign-in')
    }
  }, [isLoaded, isSignedIn, router])

  if (!isLoaded || !isSignedIn) return null

  return (
    <>
      <Header
        title="대시보드"
        description="오늘의 취업 준비 현황을 확인하세요"
      />
      <Main>
        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="text-base font-semibold text-ink mb-4">빠른 시작</h2>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerDelay={0.08}>
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <StaggerItem key={action.href}>
                  <Link href={action.href}>
                    <motion.div
                      whileHover={{ y: -4, boxShadow: '0 8px 30px 0 rgba(26, 26, 46, 0.15)' }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="group bg-white rounded-xl p-5 shadow-card cursor-pointer border border-gray-100"
                    >
                      <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-3`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-semibold text-ink mb-1">{action.title}</h3>
                      <p className="text-sm text-ink-secondary">{action.description}</p>
                      <div className="flex items-center gap-1 mt-3 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        시작하기 <ArrowRight className="w-3 h-3" />
                      </div>
                    </motion.div>
                  </Link>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </section>

        {/* Recent Activity placeholder */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
        >
          <h2 className="text-base font-semibold text-ink mb-4">최근 활동</h2>
          <div className="bg-white rounded-xl p-8 shadow-card border border-gray-100 text-center">
            <MessageSquare className="w-10 h-10 text-ink-muted mx-auto mb-3" />
            <p className="text-ink-secondary text-sm">아직 활동 내역이 없어요</p>
            <p className="text-ink-muted text-xs mt-1">AI 코칭을 시작해보세요!</p>
          </div>
        </motion.section>
      </Main>
    </>
  )
}
