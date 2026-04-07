import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, ArrowRight, CheckCircle } from 'lucide-react'

const features = [
  '자소서 작성 + AI 피드백',
  '면접 질문 예상 + 실전 연습',
  '기업 분석 & 맞춤 전략',
  '이력서 최적화',
]

export default async function LandingPage() {
  const { userId } = await auth()
  if (userId) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-primary text-white flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-semibold">JobStack</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="text-sm text-white/70 hover:text-white transition-colors"
          >
            로그인
          </Link>
          <Link
            href="/sign-up"
            className="bg-accent text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-accent-dark transition-colors"
          >
            무료 시작
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full mb-6 border border-white/20">
            <Sparkles className="w-3 h-3 text-accent" />
            4년간 60건+ 자소서 첨삭 경험을 AI로
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            취업 준비,
            <br />
            <span className="text-accent">혼자 하지 마세요</span>
          </h1>

          <p className="text-white/70 text-lg mb-8 leading-relaxed">
            전문 취업 튜터에게 1:1 코칭 받는 경험을 AI로.
            <br />
            자소서부터 면접까지 함께합니다.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center mb-10">
            <Link
              href="/sign-up"
              className="flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-xl hover:bg-accent-dark transition-colors text-sm"
            >
              무료로 시작하기
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/sign-in"
              className="text-white/70 hover:text-white text-sm transition-colors"
            >
              이미 계정이 있어요
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-left">
                <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-white/70 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
