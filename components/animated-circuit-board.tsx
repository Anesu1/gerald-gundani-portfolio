"use client"

import { motion } from "framer-motion"

export function AnimatedCircuitBoard() {
  return (
    <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Circuit Paths */}
      <motion.path
        d="M20 80 H60 V40 H100"
        stroke="#10b981"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 1.5 }}
      />
      <motion.path
        d="M100 40 H140 V80 H100"
        stroke="#10b981"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />
      <motion.path
        d="M100 80 V120 H60"
        stroke="#10b981"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 1.5, delay: 0.6 }}
      />

      {/* Circuit Components */}
      {/* Resistors */}
      <rect x="55" y="75" width="10" height="10" fill="currentColor" opacity="0.8" />
      <rect x="95" y="75" width="10" height="10" fill="currentColor" opacity="0.8" />

      {/* Capacitors */}
      <g>
        <line x1="98" y1="35" x2="98" y2="45" stroke="currentColor" strokeWidth="2" />
        <line x1="102" y1="35" x2="102" y2="45" stroke="currentColor" strokeWidth="2" />
      </g>

      {/* LEDs (pulsing) */}
      {[
        [60, 40],
        [100, 80],
        [60, 120],
      ].map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="6"
          fill="#10b981"
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Connection Points */}
      {[
        [20, 80],
        [60, 40],
        [100, 40],
        [140, 80],
        [100, 120],
        [60, 120],
      ].map(([x, y], i) => (
        <motion.circle
          key={`point-${i}`}
          cx={x}
          cy={y}
          r="4"
          fill="#10b981"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.2 }}
        />
      ))}
    </svg>
  )
}
