'use client'

import { useRef, useEffect, useState } from 'react'
import { useChat } from 'ai/react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, RotateCcw, Zap } from 'lucide-react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { CoachAvatar } from './CoachAvatar'
import { FileUpload } from './FileUpload'
import { SkillType, SKILL_METADATA } from '@/lib/skills/systemPrompts'
import { cn } from '@/lib/utils'

interface ChatInterfaceProps {
  skill: SkillType
  sessionId?: string
}

export function ChatInterface({ skill }: ChatInterfaceProps) {
  const meta = SKILL_METADATA[skill]
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [fileContent, setFileContent] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | undefined>()

  const [usageLimitExceeded, setUsageLimitExceeded] = useState(false)

  const { messages, input, handleSubmit, handleInputChange, isLoading, reload, setMessages } =
    useChat({
      api: '/api/coach',
      body: { skill, fileContent },
      initialMessages: [
        {
          id: 'welcome',
          role: 'assistant',
          content: meta.welcomeMessage,
        },
      ],
      onError: (error) => {
        if (error.message.includes('429') || error.message.includes('usage_limit')) {
          setUsageLimitExceeded(true)
        }
      },
    })

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'
  }, [input])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (input.trim() && !isLoading) {
        handleSubmit(e as unknown as React.FormEvent)
      }
    }
  }

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: meta.welcomeMessage,
      },
    ])
    setFileContent(null)
    setFileName(undefined)
  }

  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Coach Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <CoachAvatar size={40} isThinking={isLoading} />
          <div>
            <p className="text-sm font-semibold text-ink">김민준 코치</p>
            <p className="text-xs text-ink-muted">
              {isLoading ? '답변 작성 중...' : meta.description}
            </p>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink px-3 py-1.5 rounded-lg hover:bg-surface transition-colors"
          title="대화 초기화"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          초기화
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i === 0 ? 0 : 0.05 }}
              className={cn(
                'flex gap-3',
                msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              )}
            >
              {/* Avatar */}
              {msg.role === 'assistant' && (
                <div className="flex-shrink-0 mt-1">
                  <CoachAvatar
                    size={32}
                    isThinking={isLoading && i === messages.length - 1}
                  />
                </div>
              )}

              {/* Bubble */}
              <div
                className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-br-sm'
                    : 'bg-white border border-gray-100 shadow-card text-ink rounded-bl-sm'
                )}
              >
                {msg.role === 'assistant' ? (
                  <div className="prose prose-sm max-w-none prose-p:my-1 prose-headings:text-ink prose-headings:font-semibold prose-code:text-primary prose-code:bg-surface prose-code:px-1 prose-code:rounded prose-pre:bg-surface prose-pre:border prose-pre:border-gray-100 prose-strong:text-ink">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                    {isLoading && i === messages.length - 1 && (
                      <span className="typing-cursor" />
                    )}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading indicator when waiting for first token */}
        <AnimatePresence>
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3"
            >
              <CoachAvatar size={32} isThinking />
              <div className="bg-white border border-gray-100 shadow-card rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 bg-ink-muted rounded-full"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* File context indicator */}
      <AnimatePresence>
        {fileContent && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-6 py-2 bg-amber-50 border-t border-amber-100 text-xs text-amber-700 flex items-center gap-1.5"
          >
            <span className="font-medium">{fileName}</span>이 첨부된 상태로 대화합니다.
            코치가 문서를 참고하여 답변을 드립니다.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Usage limit exceeded banner */}
      <AnimatePresence>
        {usageLimitExceeded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-6 py-3 bg-accent/10 border-t border-accent/20 flex items-center justify-between gap-3"
          >
            <div className="text-xs text-amber-800">
              <span className="font-semibold">이번 달 무료 코칭을 모두 사용했어요.</span>
              <span className="ml-1 text-amber-700">프리미엄으로 계속하세요.</span>
            </div>
            <Link
              href="/billing"
              className="flex items-center gap-1 bg-accent text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-accent-dark transition-colors whitespace-nowrap flex-shrink-0"
            >
              <Zap className="w-3 h-3" />
              업그레이드
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Area */}
      <div className="flex-shrink-0 px-6 py-4 bg-white border-t border-gray-100">
        <div className="flex items-end gap-2 bg-surface rounded-xl border border-gray-200 px-3 py-2 focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/10 transition-all">
          <FileUpload
            onFileContent={(content, name) => {
              setFileContent(content)
              setFileName(name)
            }}
            onClear={() => {
              setFileContent(null)
              setFileName(undefined)
            }}
            hasFile={!!fileContent}
            fileName={fileName}
          />

          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder={meta.placeholder}
            rows={1}
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted resize-none outline-none py-1.5 max-h-40"
          />

          <button
            onClick={(e) => {
              if (input.trim() && !isLoading) {
                handleSubmit(e as unknown as React.FormEvent)
              }
            }}
            disabled={!input.trim() || isLoading}
            className={cn(
              'flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg transition-all',
              input.trim() && !isLoading
                ? 'bg-primary text-white hover:bg-primary/90 shadow-sm'
                : 'bg-gray-100 text-ink-muted cursor-not-allowed'
            )}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-center text-xs text-ink-muted mt-2">
          Enter로 전송, Shift+Enter로 줄바꿈
        </p>
      </div>

      {/* Retry on error */}
      <AnimatePresence>
        {!isLoading && messages.length > 1 && messages[messages.length - 1]?.role === 'user' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center pb-2"
          >
            <button
              onClick={() => reload()}
              className="text-xs text-ink-muted hover:text-ink underline"
            >
              다시 시도
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
