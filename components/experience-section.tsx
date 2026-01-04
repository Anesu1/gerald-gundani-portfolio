"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    company: "Enrapower PLC",
    role: "Graduate Trainee Engineer",
    period: "2024 — Present",
    description:
      "Involved in renewable energy project implementation, system design, and commissioning of solar installations across commercial and residential sectors.",
  },
  {
    company: "SFQ",
    role: "Graduate Trainee",
    period: "2024",
    description:
      "Contributed to energy audits, load calculations, and technical documentation for sustainable power solutions.",
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-32 px-6 lg:px-8 bg-transparent" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">Experience</h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
            Building expertise in renewable energy implementation and sustainable solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-border p-8 md:p-10 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 bg-transparent"
            >
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <h3 className="text-3xl md:text-4xl font-bold">{exp.company}</h3>
                  <p className="text-lg text-primary font-medium">{exp.role}</p>
                  <span className="text-base text-muted-foreground font-light">{exp.period}</span>
                </div>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
