'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, Zap, Crown, Sparkles, AlertCircle, ExternalLink } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Main } from '@/components/layout/Main'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StaggerContainer, StaggerItem } from '@/components/ui/FadeUpSection'
import { cn } from '@/lib/utils'

interface UsageData {
  plan: 'free' | 'premium' | 'premium_plus'
  used: number
  limit: number
}

const plans = [
  {
    id: 'free' as const,
    name: 'Free',
    price: 0,
    priceLabel: '무료',
    period: '',
    icon: Sparkles,
    color: 'border-gray-200',
    headerColor: 'bg-gray-50',
    features: [
      '월 5회 AI 코칭',
      '13가지 기본 스킬',
      '자소서·이력서·면접 준비',
      '파일 업로드 (PDF/DOCX)',
    ],
    cta: '현재 플랜',
    priceId: null,
  },
  {
    id: 'premium' as const,
    name: 'Premium',
    price: 19900,
    priceLabel: '19,900원',
    period: '/월',
    icon: Zap,
    color: 'border-primary/30',
    headerColor: 'bg-primary/5',
    badge: '인기',
    features: [
      '월 50회 AI 코칭',
      '13가지 전문 스킬 무제한',
      '우선 응답 처리',
      '세션 히스토리 저장',
      '월간 리포트',
    ],
    cta: '시작하기',
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PREMIUM,
  },
  {
    id: 'premium_plus' as const,
    name: 'Premium+',
    price: 39900,
    priceLabel: '39,900원',
    period: '/월',
    icon: Crown,
    color: 'border-accent/30',
    headerColor: 'bg-accent/5',
    features: [
      '무제한 AI 코칭',
      '모든 Premium 기능',
      '전략 컨설팅 스킬',
      '기업 맞춤 분석',
      '우선 지원',
    ],
    cta: '시작하기',
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PREMIUM_PLUS,
  },
]

export default function BillingPage() {
  const searchParams = useSearchParams()
  const [usage, setUsage] = useState<UsageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null)
  const [portalLoading, setPortalLoading] = useState(false)

  const successParam = searchParams.get('success')
  const canceledParam = searchParams.get('canceled')

  useEffect(() => {
    fetch('/api/billing/usage')
      .then((r) => r.json())
      .then((data) => setUsage(data))
      .catch(() => setUsage({ plan: 'free', used: 0, limit: 5 }))
      .finally(() => setLoading(false))
  }, [])

  const handleCheckout = async (priceId: string) => {
    if (!priceId) return
    setCheckoutLoading(priceId)
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (err) {
      console.error('Checkout error:', err)
    } finally {
      setCheckoutLoading(null)
    }
  }

  const handlePortal = async () => {
    setPortalLoading(true)
    try {
      const res = await fetch('/api/billing/portal', { method: 'POST' })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (err) {
      console.error('Portal error:', err)
    } finally {
      setPortalLoading(false)
    }
  }

  const currentPlan = usage?.plan || 'free'
  const usagePercent = usage && usage.limit > 0 ? (usage.used / usage.limit) * 100 : 0

  return (
    <>
      <Header
        title="구독 관리"
        description="플랜을 선택하고 AI 코칭을 마음껏 활용하세요"
      />
      <Main>
        {/* Toast notifications */}
        {successParam && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 bg-success/10 text-success border border-success/20 rounded-xl p-4 mb-6 text-sm"
          >
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            구독이 시작되었습니다! AI 코칭을 마음껏 활용하세요.
          </motion.div>
        )}
        {canceledParam && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 bg-error/10 text-error border border-error/20 rounded-xl p-4 mb-6 text-sm"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            결제가 취소되었습니다.
          </motion.div>
        )}

        {/* Current Usage */}
        {!loading && usage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 shadow-card border border-gray-100 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-ink">이번 달 사용량</h2>
                <p className="text-sm text-ink-secondary mt-0.5">
                  현재 플랜:{' '}
                  <span className="font-medium text-primary">
                    {currentPlan === 'free' ? 'Free' : currentPlan === 'premium' ? 'Premium' : 'Premium+'}
                  </span>
                </p>
              </div>
              {currentPlan !== 'free' && (
                <button
                  onClick={handlePortal}
                  disabled={portalLoading}
                  className="flex items-center gap-1.5 text-xs text-ink-secondary hover:text-ink border border-gray-200 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {portalLoading ? '로딩...' : '구독 관리'}
                </button>
              )}
            </div>

            <div className="flex items-end gap-2 mb-2">
              <span className="text-2xl font-bold text-ink">{usage.used}</span>
              <span className="text-ink-secondary text-sm mb-0.5">
                / {usage.limit === -1 ? '무제한' : `${usage.limit}회`}
              </span>
            </div>

            {usage.limit !== -1 && (
              <>
                <ProgressBar
                  value={usagePercent}
                  barClassName={usagePercent >= 80 ? 'bg-error' : usagePercent >= 60 ? 'bg-warning' : 'bg-primary'}
                />
                <p className="text-xs text-ink-muted mt-2">
                  {usage.limit - usage.used > 0
                    ? `${usage.limit - usage.used}회 남았어요`
                    : '이번 달 한도를 모두 사용했어요. 업그레이드하면 계속 이용하실 수 있습니다.'}
                </p>
              </>
            )}
          </motion.div>
        )}

        {/* Plans */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5" staggerDelay={0.08}>
          {plans.map((plan) => {
            const Icon = plan.icon
            const isCurrent = currentPlan === plan.id

            return (
              <StaggerItem key={plan.id}>
                <motion.div
                  whileHover={!isCurrent ? { y: -4, boxShadow: '0 12px 32px 0 rgba(26, 26, 46, 0.12)' } : {}}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'bg-white rounded-2xl border-2 overflow-hidden shadow-card',
                    plan.color,
                    isCurrent && 'ring-2 ring-primary ring-offset-2'
                  )}
                >
                  {/* Header */}
                  <div className={cn('p-5', plan.headerColor)}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-semibold text-ink">{plan.name}</span>
                      </div>
                      {plan.badge && (
                        <span className="bg-primary text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                          {plan.badge}
                        </span>
                      )}
                      {isCurrent && (
                        <span className="bg-success/15 text-success text-xs font-semibold px-2 py-0.5 rounded-full">
                          현재
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-ink">{plan.priceLabel}</span>
                      {plan.period && (
                        <span className="text-ink-secondary text-sm">{plan.period}</span>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="p-5">
                    <ul className="space-y-2.5 mb-5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-ink-secondary">
                          <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {isCurrent ? (
                      <div className="w-full py-2.5 text-center text-sm font-medium text-ink-muted bg-gray-50 rounded-xl border border-gray-100">
                        현재 사용 중
                      </div>
                    ) : (
                      <button
                        onClick={() => plan.priceId && handleCheckout(plan.priceId)}
                        disabled={!plan.priceId || checkoutLoading === plan.priceId}
                        className={cn(
                          'w-full py-2.5 rounded-xl text-sm font-semibold transition-colors',
                          plan.id === 'premium'
                            ? 'bg-primary text-white hover:bg-primary/90'
                            : plan.id === 'premium_plus'
                            ? 'bg-accent text-white hover:bg-accent-dark'
                            : 'bg-gray-100 text-ink-secondary'
                        )}
                      >
                        {checkoutLoading === plan.priceId ? '처리 중...' : plan.cta}
                      </button>
                    )}
                  </div>
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        <p className="text-center text-xs text-ink-muted mt-6">
          언제든지 취소 가능 · 구독 변경은 즉시 적용 · 미사용 기간 비례 환불
        </p>
      </Main>
    </>
  )
}
