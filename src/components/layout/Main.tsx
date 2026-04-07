'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface MainProps {
  children: ReactNode
}

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

export function Main({ children }: MainProps) {
  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="flex-1 overflow-auto bg-surface"
    >
      <div className="max-w-7xl mx-auto px-8 py-6">
        {children}
      </div>
    </motion.main>
  )
}
