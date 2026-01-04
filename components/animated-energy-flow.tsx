"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function AnimatedEnergyFlow() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 opacity-20">
      <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Energy Particles flowing through circuits */}
        {[...Array(20)].map((_, i) => (
          <motion.circle
            key={i}
            r="3"
            fill="#10b981"
            initial={{ offsetDistance: "0%", opacity: 0 }}
            animate={{
              offsetDistance: "100%",
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.3,
              ease: "linear",
            }}
            style={{
              offsetPath: `path('M ${100 + i * 50} 400 Q ${300 + i * 30} ${200 + Math.random() * 400} ${900 + i * 20} ${
                300 + Math.random() * 200
              }')`,
            }}
          />
        ))}

        {/* Circuit Board Lines */}
        <motion.path
          d="M 100 400 L 300 400 L 300 200 L 600 200"
          stroke="#10b981"
          strokeWidth="2"
          strokeOpacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.path
          d="M 600 200 L 900 200 L 900 500 L 1100 500"
          stroke="#10b981"
          strokeWidth="2"
          strokeOpacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
        />
        <motion.path
          d="M 100 600 L 400 600 L 400 400 L 700 400"
          stroke="#10b981"
          strokeWidth="2"
          strokeOpacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
        />

        {/* Connection Nodes */}
        {[
          [300, 200],
          [600, 200],
          [900, 500],
          [400, 600],
        ].map(([x, y], i) => (
          <motion.circle
            key={`node-${i}`}
            cx={x}
            cy={y}
            r="6"
            fill="#10b981"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.2, 1],
              opacity: 1,
            }}
            transition={{
              duration: 0.6,
              delay: i * 0.3,
            }}
          />
        ))}
      </svg>
    </div>
  )
}
