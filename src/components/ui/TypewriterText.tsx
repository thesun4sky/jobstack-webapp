'use client'

import { useState, useEffect } from 'react'

interface TypewriterTextProps {
  texts: string[]
  speed?: number
  pauseDuration?: number
  className?: string
}

export function TypewriterText({
  texts,
  speed = 60,
  pauseDuration = 1800,
  className,
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) {
      const timeout = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pauseDuration)
      return () => clearTimeout(timeout)
    }

    const currentText = texts[textIndex]

    if (!isDeleting) {
      if (charIndex < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, charIndex + 1))
          setCharIndex((c) => c + 1)
        }, speed)
        return () => clearTimeout(timeout)
      } else {
        setIsPaused(true)
      }
    } else {
      if (charIndex > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, charIndex - 1))
          setCharIndex((c) => c - 1)
        }, speed / 2)
        return () => clearTimeout(timeout)
      } else {
        setIsDeleting(false)
        setTextIndex((i) => (i + 1) % texts.length)
      }
    }
  }, [charIndex, isDeleting, isPaused, textIndex, texts, speed, pauseDuration])

  return (
    <span className={className}>
      {displayText}
      <span className="animate-blink border-r-2 border-current ml-0.5">&nbsp;</span>
    </span>
  )
}
