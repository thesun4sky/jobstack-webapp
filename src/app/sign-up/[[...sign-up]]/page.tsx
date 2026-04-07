import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary">JobStack</h1>
          <p className="text-ink-secondary mt-2 text-sm">
            4년간 60건+ 자소서 첨삭 경험을 AI로 만나보세요
          </p>
        </div>
        <SignUp
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'shadow-card border border-gray-100 rounded-2xl',
              headerTitle: '시작하기',
              headerSubtitle: '무료로 시작해보세요',
            },
          }}
        />
      </div>
    </div>
  )
}
