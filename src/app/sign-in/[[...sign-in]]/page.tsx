import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary">JobStack</h1>
          <p className="text-ink-secondary mt-2 text-sm">
            AI 취업 코칭 플랫폼에 오신 것을 환영해요
          </p>
        </div>
        <SignIn
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'shadow-card border border-gray-100 rounded-2xl',
              headerTitle: '로그인',
              headerSubtitle: '계속하려면 로그인하세요',
            },
          }}
        />
      </div>
    </div>
  )
}
