'use client'

import { Github, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 mb-8">
          <div>
            <h3 className="text-lg font-light text-foreground mb-1">Sena Meseret</h3>
            <p className="text-sm text-muted-foreground">Software Engineer</p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/anesevol"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-border rounded hover:bg-secondary hover:border-accent transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:sena32533@gmail.com"
              className="p-2 border border-border rounded hover:bg-secondary hover:border-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-xs text-muted-foreground">
            © {currentYear} Sena Meseret. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
