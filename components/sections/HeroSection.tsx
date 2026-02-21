'use client'

import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-foreground text-balance">
              Sena Meseret
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground font-light">
              Software Engineer
            </p>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            I design and build elegant digital solutions. Specialized in modern web development with a focus on clean code, user experience, and scalable architecture.
          </p>

          <div className="flex flex-wrap gap-3 pt-6">
            <Link
              href="#projects"
              className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:opacity-90 transition-opacity"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="px-6 py-2.5 border border-border text-sm font-medium rounded hover:bg-secondary transition-colors"
            >
              Get In Touch
            </Link>
          </div>

          <div className="flex gap-4 pt-8">
            <a
              href="https://github.com/anesevol"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:sena32533@gmail.com"
              className="w-10 h-10 rounded-full border border-border hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
