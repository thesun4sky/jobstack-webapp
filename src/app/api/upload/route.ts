import { auth } from '@clerk/nextjs/server'
import { NextRequest } from 'next/server'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const { userId } = await auth()
  if (!userId) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const formData = await req.formData()
  const file = formData.get('file') as File | null

  if (!file) {
    return Response.json({ error: '파일이 없습니다' }, { status: 400 })
  }

  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/plain',
  ]

  if (!allowedTypes.includes(file.type)) {
    return Response.json({ error: 'PDF, DOCX, TXT 파일만 지원합니다' }, { status: 400 })
  }

  const maxSize = 5 * 1024 * 1024 // 5MB
  if (file.size > maxSize) {
    return Response.json({ error: '파일 크기는 5MB 이하여야 합니다' }, { status: 400 })
  }

  try {
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    let text = ''

    if (file.type === 'application/pdf') {
      const pdfParse = (await import('pdf-parse')).default
      const data = await pdfParse(buffer)
      text = data.text
    } else if (
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.type === 'application/msword'
    ) {
      const mammoth = await import('mammoth')
      const result = await mammoth.extractRawText({ buffer })
      text = result.value
    } else {
      text = buffer.toString('utf-8')
    }

    // Truncate to 8000 chars to fit in context
    const truncated = text.length > 8000
    const content = text.slice(0, 8000)

    return Response.json({
      content,
      truncated,
      fileName: file.name,
      charCount: content.length,
    })
  } catch (error) {
    console.error('File parsing error:', error)
    return Response.json({ error: '파일 파싱에 실패했습니다' }, { status: 500 })
  }
}
