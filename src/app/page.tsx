'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingUp,
  Users,
  FileText,
  MessageSquare,
  Target,
  Building2,
} from 'lucide-react'
import { TypewriterText } from '@/components/ui/TypewriterText'
import { FadeUpSection, StaggerContainer, StaggerItem } from '@/components/ui/FadeUpSection'

const skills = [
  { icon: FileText, label: '자기소개서 코칭', desc: '결이요 프레임워크 + 7가지 실수 진단' },
  { icon: FileText, label: '이력서 최적화', desc: 'ATS 키워드 + 수치화' },
  { icon: MessageSquare, label: '모의면접', desc: '인성/기술/PT 실전 연습' },
  { icon: Target, label: '취업 전략', desc: '맞춤형 로드맵 설계' },
  { icon: Building2, label: '기업 분석', desc: '"이미 팀원처럼" 준비' },
  { icon: Sparkles, label: 'NCS · 연봉협상 · 포트폴리오', desc: '취업 준비의 모든 것' },
]

const beforeAfterExamples = [
  {
    label: '자기소개서 첫 문장',
    before: '저는 어릴 때부터 IT에 관심이 많아 개발자가 되고 싶었습니다.',
    after: '3개월 만에 MAU 2만을 달성한 사이드 프로젝트로 카카오 해커톤 최우수상을 받았습니다.',
    tag: '결론부터',
  },
  {
    label: '성과 서술',
    before: '팀원들과 협력하여 좋은 결과를 냈습니다.',
    after: '4인 팀에서 API 응답속도를 2.1초→0.8초로 개선, 이탈률 34% 감소에 기여했습니다.',
    tag: '수치화',
  },
]

const stats = [
  { value: '60건+', label: '자소서 첨삭 경험' },
  { value: '4년', label: '커리어 코칭 경력' },
  { value: '13가지', label: '전문 코칭 스킬' },
]

const testimonials = [
  {
    quote: '자소서 첫 문장부터 달라졌어요. 면접관이 궁금해할 내용을 배치하는 방법을 처음 배웠습니다.',
    name: '박○○',
    result: '카카오 서버 개발자 합격',
  },
  {
    quote: '"결이요" 프레임워크로 쓰니까 서류 통과율이 올랐어요. 막막했던 자소서가 방향이 잡혔습니다.',
    name: '김○○',
    result: '네이버 기획자 최종합격',
  },
  {
    quote: '기업 분석 리포트를 보고 면접에서 팀의 고민을 언급했더니 면접관이 깜짝 놀랐다고 했어요.',
    name: '이○○',
    result: '토스 PM 면접 합격',
  },
]

const typewriterTexts = [
  '자기소개서 첫 문장',
  '면접 답변 구조',
  '이력서 수치화',
  '기업 분석 리포트',
  '연봉 협상 전략',
]

export default function LandingPage() {
  const router = useRouter()

  // Redirect if already signed in (client-side check)
  useEffect(() => {
    // Clerk auth check happens server-side in middleware
    // If user is authenticated, they'll be redirected by middleware
  }, [router])

  return (
    <div className="min-h-screen bg-primary text-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex items-center justify-between px-6 md:px-8 py-5 max-w-6xl mx-auto"
      >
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
      </motion.header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 md:px-8">
        <section className="pt-16 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full mb-6 border border-white/20"
          >
            <Sparkles className="w-3 h-3 text-accent" />
            4년간 60건+ 자소서 첨삭 경험을 AI로
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-5"
          >
            취업 준비,
            <br />
            <span className="text-accent">혼자 하지 마세요</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="text-white/60 text-base md:text-lg mb-4"
          >
            <TypewriterText
              texts={typewriterTexts}
              speed={55}
              className="text-accent font-semibold"
            />
            <span className="ml-2">지금 바로 코칭 받기</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.45 }}
            className="text-white/70 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            전문 취업 튜터에게 1:1 코칭 받는 경험을 AI로.
            <br />
            자소서부터 면접까지, 검증된 프레임워크로 함께합니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-center gap-3 justify-center mb-16"
          >
            <Link
              href="/sign-up"
              className="flex items-center gap-2 bg-accent text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-accent-dark transition-colors text-sm"
            >
              무료로 시작하기
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/sign-in"
              className="text-white/60 hover:text-white text-sm transition-colors"
            >
              이미 계정이 있어요
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-12"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-accent mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Before / After */}
        <FadeUpSection className="pb-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">이런 차이가 납니다</h2>
            <p className="text-white/60 text-sm">실제 첨삭 사례 기반</p>
          </div>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.12}>
            {beforeAfterExamples.map((ex) => (
              <StaggerItem key={ex.label}>
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/60 text-sm font-medium">{ex.label}</span>
                    <span className="bg-accent/20 text-accent text-xs font-semibold px-2.5 py-1 rounded-full">
                      {ex.tag}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                      <div className="text-red-400 text-xs font-semibold mb-1.5 flex items-center gap-1">
                        <span>✕</span> Before
                      </div>
                      <p className="text-white/70 text-sm leading-relaxed">{ex.before}</p>
                    </div>
                    <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                      <div className="text-green-400 text-xs font-semibold mb-1.5 flex items-center gap-1">
                        <span>✓</span> After
                      </div>
                      <p className="text-white text-sm leading-relaxed font-medium">{ex.after}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeUpSection>

        {/* Skills */}
        <FadeUpSection className="pb-20" delay={0.05}>
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">취업 준비의 모든 영역</h2>
            <p className="text-white/60 text-sm">13가지 전문 코칭 스킬</p>
          </div>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" staggerDelay={0.07}>
            {skills.map((skill) => {
              const Icon = skill.icon
              return (
                <StaggerItem key={skill.label}>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: '0 8px 30px 0 rgba(245, 158, 11, 0.15)' }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="bg-white/5 rounded-xl p-5 border border-white/10 hover:border-accent/40 transition-colors cursor-default"
                  >
                    <div className="w-9 h-9 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{skill.label}</h3>
                    <p className="text-white/50 text-xs">{skill.desc}</p>
                  </motion.div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </FadeUpSection>

        {/* Testimonials */}
        <FadeUpSection className="pb-20" delay={0.05}>
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">실제 합격자 후기</h2>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-accent fill-accent" />
              ))}
            </div>
          </div>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5" staggerDelay={0.1}>
            {testimonials.map((t) => (
              <StaggerItem key={t.name}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white/5 rounded-2xl p-6 border border-white/10"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="border-t border-white/10 pt-4">
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-accent text-xs flex items-center gap-1 mt-0.5">
                      <TrendingUp className="w-3 h-3" />
                      {t.result}
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeUpSection>

        {/* CTA */}
        <FadeUpSection className="pb-24 text-center" delay={0.05}>
          <div className="bg-white/5 rounded-3xl p-10 md:p-14 border border-white/10">
            <Users className="w-10 h-10 text-accent mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              지금 시작하면 무료입니다
            </h2>
            <p className="text-white/60 text-sm mb-2">
              기본 스킬 월 5회 무료 · 신용카드 불필요
            </p>
            <p className="text-white/40 text-xs mb-8">
              프리미엄은 월 19,900원부터 (무제한 코칭)
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-accent-dark transition-colors"
              >
                무료로 시작하기
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <div className="mt-6 flex items-center justify-center gap-4 text-white/40 text-xs">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> 가입 1분
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> 바로 코칭 시작
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> 언제든 해지
              </span>
            </div>
          </div>
        </FadeUpSection>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-white/30 text-xs">
        <p>© 2026 JobStack. 취업 준비의 모든 것.</p>
      </footer>
    </div>
  )
}
