"use client"

import { motion } from "framer-motion"

export function AnimatedWindTurbine() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Tower */}
      <path d="M58 60 L58 110 L62 110 L62 60 Z" fill="currentColor" opacity="0.7" />

      {/* Rotating Blades */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{ originX: "60px", originY: "60px" }}
      >
        {/* Blade 1 */}
        <path d="M60 60 L60 20 L62 20 L62 60 Z" fill="currentColor" />
        <ellipse cx="61" cy="15" rx="8" ry="15" fill="currentColor" opacity="0.8" />

        {/* Blade 2 */}
        <g transform="rotate(120 60 60)">
          <path d="M60 60 L60 20 L62 20 L62 60 Z" fill="currentColor" />
          <ellipse cx="61" cy="15" rx="8" ry="15" fill="currentColor" opacity="0.8" />
        </g>

        {/* Blade 3 */}
        <g transform="rotate(240 60 60)">
          <path d="M60 60 L60 20 L62 20 L62 60 Z" fill="currentColor" />
          <ellipse cx="61" cy="15" rx="8" ry="15" fill="currentColor" opacity="0.8" />
        </g>

        {/* Center Hub */}
        <circle cx="60" cy="60" r="6" fill="currentColor" />
      </motion.g>
    </svg>
  )
}
