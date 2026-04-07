'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value?: number // 0-100, undefined = indeterminate
  className?: string
  barClassName?: string
}

export function ProgressBar({ value, className, barClassName }: ProgressBarProps) {
  const isIndeterminate = value === undefined

  return (
    <div className={cn('w-full h-1 bg-gray-100 rounded-full overflow-hidden', className)}>
      {isIndeterminate ? (
        <motion.div
          className={cn('h-full w-1/3 rounded-full bg-primary', barClassName)}
          animate={{ x: ['0%', '300%', '0%'] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      ) : (
        <motion.div
          className={cn('h-full rounded-full bg-primary', barClassName)}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      )}
    </div>
  )
}
