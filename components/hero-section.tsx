"use client"


import { Button } from "./ui/button"
import { ArrowRight, Download } from "lucide-react"
import { motion } from "framer-motion"
import { SparklesCore } from "@/components/ui/sparkles"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20 relative overflow-hidden bg-transparent">
      {/* Sparkles background effect */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <SparklesCore
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
          speed={1}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none z-10" />

      <div className="container mx-auto max-w-7xl relative z-20">
        <div className="text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight pt-[10%]">Gerald Gundani</h1>
            <p className="text-2xl md:text-4xl lg:text-5xl text-muted-foreground font-light max-w-5xl mx-auto leading-tight">
              Powering Africa with renewable energy solutions
            </p>
            <p className="font-light">Motivated Energy and Power Systems Engineer passionate about advancing renewable energy integration and sustainable power solutions across Africa.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Button
              size="lg"
              className="gap-2 text-lg h-14 px-8 rounded-full"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Projects <ArrowRight className="h-5 w-5" />
            </Button>
            <a
              href="./Gerald Gundani Curriculum Vitae.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="gap-2 text-lg h-14 px-8 rounded-full bg-transparent inline-flex items-center justify-center border border-input hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <Download className="h-5 w-5" /> Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
