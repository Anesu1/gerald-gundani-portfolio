"use client"

import { motion } from "framer-motion"

export function AnimatedPowerGrid() {
  return (
    <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Power Lines */}
      <motion.path
        d="M0 40 Q50 30, 100 40 T200 40"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.path
        d="M0 60 Q50 50, 100 60 T200 60"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
      />

      {/* Energy Pulses */}
      {[...Array(8)].map((_, i) => (
        <motion.circle
          key={i}
          r="4"
          fill="#10b981"
          initial={{ x: 0, opacity: 0 }}
          animate={{
            x: 200,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.4,
            ease: "linear",
          }}
          cy={i % 2 === 0 ? 40 : 60}
        />
      ))}

      {/* Transmission Towers */}
      {[40, 100, 160].map((x, i) => (
        <g key={i}>
          {/* Tower Structure */}
          <path d={`M${x} 80 L${x - 10} 110 L${x + 10} 110 Z`} fill="currentColor" opacity="0.6" />
          <line x1={x} y1="40" x2={x} y2="80" stroke="currentColor" strokeWidth="2" opacity="0.6" />

          {/* Insulators */}
          <motion.circle
            cx={x}
            cy="40"
            r="4"
            fill="#10b981"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.3,
            }}
          />
        </g>
      ))}
    </svg>
  )
}
