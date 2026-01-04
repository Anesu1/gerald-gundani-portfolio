"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Collenso / Safeside Farm",
    subtitle: "100 kW Ground Mount Solar System",
    description:
      "Large-scale commercial solar installation delivering sustainable power for agricultural operations across Zimbabwe.",
    image: "/solar-farm-sunset-africa-landscape.jpg",
    capacity: "100 kW",
    type: "Commercial",
    size: "large",
  },
  {
    title: "Sandton Residential",
    subtitle: "12kVA Solar Systems",
    description: "Critical load support with advanced battery storage and intelligent grid integration.",
    image: "/modern-architecture-solar-panels-luxury-home.jpg",
    capacity: "12 kVA",
    type: "Residential",
    size: "medium",
  },
  {
    title: "Industrial Power Solutions",
    subtitle: "Energy Infrastructure",
    description: "Custom power distribution and renewable integration for industrial facilities.",
    capacity: "50+ kW",
    type: "Industrial",
    size: "medium",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-32 px-6 lg:px-8 bg-muted/30" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">Featured Projects</h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
            Delivering sustainable energy solutions across Africa
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${project.size === "large" ? "md:col-span-2" : ""} group cursor-pointer`}
            >
              <div
                className={`relative overflow-hidden rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 ${project.size === "large" ? "h-[600px]" : "h-[500px]"}`}
              >
                <div className="absolute inset-0">
                  <img
                    src={project.image || "/placeholder.svg?height=600&width=1200"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                </div>
                <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-sm text-primary text-sm font-medium border border-primary/30">
                      {project.capacity}
                    </span>
                    <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-lg text-white/90 uppercase tracking-wider font-medium mb-4">{project.subtitle}</p>
                  <p className="text-base md:text-lg text-white/80 leading-relaxed mb-6 max-w-2xl">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary">
                    <span className="text-base font-semibold">Learn More</span>
                    <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
