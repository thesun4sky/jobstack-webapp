import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Main } from '@/components/layout/Main'
import { FileText, Download, MessageSquare } from 'lucide-react'
import Link from 'next/link'

export default async function ReportsPage() {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  return (
    <>
      <Header
        title="문서함"
        description="저장된 자소서, 이력서, 코칭 리포트를 확인하세요"
      />
      <Main>
        {/* Empty state */}
        <div className="bg-white rounded-xl p-12 shadow-card border border-gray-100 text-center">
          <div className="w-14 h-14 bg-surface rounded-xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-7 h-7 text-ink-muted" />
          </div>
          <h3 className="font-semibold text-ink mb-2">아직 저장된 문서가 없어요</h3>
          <p className="text-ink-secondary text-sm mb-6 max-w-sm mx-auto">
            AI 코칭 세션을 진행하면 자소서, 이력서, 분석 리포트가 여기에 저장됩니다.
          </p>
          <Link
            href="/coach"
            className="inline-flex items-center gap-2 bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            코칭 시작하기
          </Link>
        </div>

        {/* How it works */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: '1',
              title: '코칭 세션 진행',
              desc: '자소서, 이력서, 기업분석 등 원하는 코칭을 받으세요',
            },
            {
              step: '2',
              title: '결과 자동 저장',
              desc: '코칭 결과물이 문서함에 자동으로 저장됩니다',
            },
            {
              step: '3',
              title: 'PDF 다운로드',
              desc: '언제든지 문서를 확인하고 PDF로 다운로드하세요',
            },
          ].map((item) => (
            <div key={item.step} className="bg-white rounded-xl p-5 shadow-card border border-gray-100">
              <div className="w-8 h-8 bg-accent/10 text-accent rounded-lg flex items-center justify-center text-sm font-bold mb-3">
                {item.step}
              </div>
              <h4 className="font-semibold text-ink text-sm mb-1">{item.title}</h4>
              <p className="text-ink-secondary text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </Main>
    </>
  )
}
