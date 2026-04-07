'use client'

import { motion } from 'framer-motion'

interface CoachAvatarProps {
  size?: number
  isThinking?: boolean
}

export function CoachAvatar({ size = 48, isThinking = false }: CoachAvatarProps) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <motion.div
        animate={isThinking ? { scale: [1, 1.05, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="w-full h-full rounded-full overflow-hidden"
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Background */}
          <rect width="48" height="48" rx="24" fill="#1A1A2E" />

          {/* Body / Suit */}
          <path
            d="M10 48C10 38 16 34 24 34C32 34 38 38 38 48"
            fill="#2E2E55"
          />

          {/* Shirt collar */}
          <path
            d="M22 34L24 38L26 34"
            fill="#FAFAF8"
          />
          <path
            d="M20 33L22 34L24 33L26 34L28 33"
            fill="#FAFAF8"
            opacity="0.8"
          />

          {/* Neck */}
          <rect x="21" y="27" width="6" height="7" rx="2" fill="#E8C49D" />

          {/* Head */}
          <ellipse cx="24" cy="21" rx="9" ry="10" fill="#E8C49D" />

          {/* Hair */}
          <path
            d="M15 20C15 12 18 11 24 11C30 11 33 12 33 20C33 18 31 16 24 16C17 16 15 18 15 20Z"
            fill="#2D1B0E"
          />

          {/* Eyes */}
          <ellipse cx="20.5" cy="21" rx="1.5" ry="1.5" fill="#1A1A2E" />
          <ellipse cx="27.5" cy="21" rx="1.5" ry="1.5" fill="#1A1A2E" />

          {/* Eye shine */}
          <circle cx="21" cy="20.5" r="0.5" fill="white" opacity="0.8" />
          <circle cx="28" cy="20.5" r="0.5" fill="white" opacity="0.8" />

          {/* Smile */}
          <path
            d="M21 24.5C21.5 25.5 22.5 26 24 26C25.5 26 26.5 25.5 27 24.5"
            stroke="#1A1A2E"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />

          {/* Gold accent dot (badge) */}
          <circle cx="34" cy="34" r="5" fill="#F59E0B" />
          <text x="34" y="37" textAnchor="middle" fontSize="6" fill="white" fontWeight="bold">J</text>
        </svg>
      </motion.div>

      {isThinking && (
        <motion.div
          className="absolute -bottom-1 -right-1 flex gap-0.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 bg-accent rounded-full"
              animate={{ y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 0.8,
                delay: i * 0.15,
              }}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}
