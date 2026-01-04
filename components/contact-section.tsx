"use client"

import { Mail, Phone, Linkedin, Twitter } from "lucide-react"
import { Button } from "./ui/button"
import { Download } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "X (Twitter)" },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-32 px-6 lg:px-8 bg-muted/30" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
            Interested in collaborating on renewable energy projects or discussing sustainable power solutions?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <motion.a
            href="mailto:gerald210gundani@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative overflow-hidden rounded-3xl bg-card border border-border p-8 md:p-10 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="flex flex-col gap-6">
              <div className="inline-flex p-5 rounded-2xl bg-primary/10 self-start">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-2 uppercase tracking-wider font-medium">Email</div>
                <div className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors">
                  gerald210gundani@gmail.com
                </div>
              </div>
            </div>
          </motion.a>

          <motion.a
            href="tel:+263714735268"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative overflow-hidden rounded-3xl bg-card border border-border p-8 md:p-10 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="flex flex-col gap-6">
              <div className="inline-flex p-5 rounded-2xl bg-primary/10 self-start">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-2 uppercase tracking-wider font-medium">Phone</div>
                <div className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors">
                  +263 714 735 268
                </div>
              </div>
            </div>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center items-center gap-4"
        >
          <Link href="./Gerald Gundani Curriculum Vitae.pdf"  className="gap-2 flex items-center gap-2 text-lg h-14 px-8 rounded-full">
            <Download className="h-5 w-5" />
            Download Resume
          </Link>
          {socialLinks.map((social, index) => (
            <Button
              key={index}
              size="lg"
              variant="outline"
              className="h-14 w-14 p-0 bg-transparent rounded-full"
              asChild
            >
              <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                <social.icon className="h-5 w-5" />
              </a>
            </Button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
