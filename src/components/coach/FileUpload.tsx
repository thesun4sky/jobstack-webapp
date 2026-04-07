'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Paperclip, X, FileText, Loader2, AlertCircle } from 'lucide-react'

interface FileUploadProps {
  onFileContent: (content: string, fileName: string) => void
  onClear: () => void
  hasFile: boolean
  fileName?: string
}

export function FileUpload({ onFileContent, onClear, hasFile, fileName }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setError(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || '업로드 실패')
        return
      }

      onFileContent(data.content, data.fileName)
    } catch {
      setError('파일 처리 중 오류가 발생했습니다')
    } finally {
      setIsUploading(false)
      // Reset input so same file can be re-selected
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        className="hidden"
        id="file-upload"
      />

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute bottom-full left-0 mb-2 flex items-center gap-1.5 bg-red-50 text-error text-xs px-3 py-1.5 rounded-lg border border-red-100 whitespace-nowrap"
          >
            <AlertCircle className="w-3 h-3 flex-shrink-0" />
            {error}
            <button onClick={() => setError(null)} className="ml-1 hover:text-red-700">
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {hasFile ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 px-3 py-1.5 bg-primary/8 border border-primary/20 rounded-lg text-xs text-primary"
        >
          <FileText className="w-3.5 h-3.5 text-accent" />
          <span className="max-w-[120px] truncate">{fileName}</span>
          <button
            onClick={onClear}
            className="ml-0.5 text-ink-muted hover:text-ink transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </motion.div>
      ) : (
        <label
          htmlFor="file-upload"
          className="flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-primary hover:bg-surface transition-colors cursor-pointer"
          title="PDF, DOCX, TXT 파일 첨부"
        >
          {isUploading ? (
            <Loader2 className="w-4 h-4 animate-spin text-accent" />
          ) : (
            <Paperclip className="w-4 h-4" />
          )}
        </label>
      )}
    </div>
  )
}
