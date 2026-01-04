"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Zap, Sun, Cpu, Battery, LineChart, Code2 } from "lucide-react"
import { SparklesCore } from "./ui/sparkles"

const skills = [
  {
    title: "Power Systems Design",
    description: "Advanced circuit design and power distribution networks",
    icon: Zap,
    size: "large",
  },
  {
    title: "Solar Integration",
    description: "PVSyst modeling and renewable energy systems",
    icon: Sun,
    size: "medium",
  },
  {
    title: "Energy Storage",
    description: "Battery systems and load management",
    icon: Battery,
    size: "medium",
  },
  {
    title: "CAD & Modeling",
    description: "PROTEUS, KiCAD, AutoCAD expertise",
    icon: Cpu,
    size: "small",
  },
  {
    title: "Data Analysis",
    description: "Python, MATLAB, performance optimization",
    icon: LineChart,
    size: "small",
  },
  {
    title: "Programming",
    description: "Embedded systems and automation",
    icon: Code2,
    size: "small",
  },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-32 px-6 lg:px-8 bg-transparent" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">Expertise</h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
            Comprehensive skills across renewable energy, engineering design, and systems analysis
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 lg:gap-6">
          {skills.map((skill, index) => {
            const sizes = {
              large: "md:col-span-3 md:row-span-2",
              medium: "md:col-span-3",
              small: "md:col-span-2",
            }

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${sizes[skill.size]} group relative overflow-hidden rounded-3xl border border-border p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 bg-white dark:bg-black`}
              >
                {/* Sparkles background */}
                <div className="absolute inset-0 pointer-events-none z-0">
                  <SparklesCore
                    background="transparent"
                    minSize={0.4}
                    maxSize={1}
                    particleDensity={120}
                    className="w-full h-full"
                    particleColor="#A3A3A3"
                  />
                </div>
                <div className="flex flex-col h-full justify-between relative z-10">
                  <div className="mb-6">
                    <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-6">
                      <skill.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-semibold mb-3">{skill.title}</h3>
                    <p className="text-muted-foreground text-lg">{skill.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
