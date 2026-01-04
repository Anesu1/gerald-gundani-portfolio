"use client"

import { motion } from "framer-motion"

export function AnimatedSolarPanel() {
  return (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Panel Grid */}
      <rect
        x="10"
        y="10"
        width="100"
        height="60"
        fill="currentColor"
        opacity="0.2"
        stroke="currentColor"
        strokeWidth="2"
      />

      {/* Grid Lines */}
      <line x1="40" y1="10" x2="40" y2="70" stroke="currentColor" opacity="0.4" />
      <line x1="70" y1="10" x2="70" y2="70" stroke="currentColor" opacity="0.4" />
      <line x1="10" y1="30" x2="110" y2="30" stroke="currentColor" opacity="0.4" />
      <line x1="10" y1="50" x2="110" y2="50" stroke="currentColor" opacity="0.4" />

      {/* Sun Rays (animated) */}
      {[...Array(6)].map((_, i) => (
        <motion.line
          key={i}
          x1="60"
          y1="0"
          x2="60"
          y2="10"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${i * 60} 60 40)`}
          initial={{ opacity: 0.3 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            strokeWidth: [1, 2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.2,
          }}
          style={{ transformOrigin: "60px 40px" }}
        />
      ))}

      {/* Energy Particles */}
      {[20, 50, 80].map((x, i) => (
        <motion.circle
          key={i}
          cx={x}
          cy="70"
          r="3"
          fill="#10b981"
          initial={{ cy: 70, opacity: 1 }}
          animate={{ cy: 90, opacity: 0 }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.4,
          }}
        />
      ))}

      {/* Support Stand */}
      <path d="M55 70 L50 90 L70 90 L65 70 Z" fill="currentColor" opacity="0.6" />
    </svg>
  )
}
