'use client'

import { Mail, Linkedin, Github } from 'lucide-react'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    url: 'mailto:sena32533@gmail.com',
    text: 'sena32533@gmail.com',
  },
  {
    icon: Github,
    label: 'GitHub',
    url: 'https://github.com/anesevol',
    text: 'github.com/anesevol',
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-light text-foreground">
              Let's Work Together
            </h2>
            <p className="text-muted-foreground text-base">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {contactLinks.map((contact) => {
              const Icon = contact.icon
              return (
                <a
                  key={contact.label}
                  href={contact.url}
                  target={contact.url.startsWith('http') ? '_blank' : undefined}
                  rel={contact.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 p-4 border border-border rounded hover:bg-secondary hover:border-accent transition-all group"
                >
                  <Icon className="w-5 h-5 text-accent flex-shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-foreground uppercase tracking-wide">
                      {contact.label}
                    </span>
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {contact.text}
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
