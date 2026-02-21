'use client'

import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg text-foreground hover:text-accent transition-colors">
          Portfolio
        </Link>
        
        <div className="flex items-center gap-6">
          <ul className="hidden sm:flex items-center gap-6">
            <li>
              <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Skills
              </Link>
            </li>
            <li>
              <Link href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Projects
              </Link>
            </li>
            <li>
              <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </li>
          </ul>
          
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
