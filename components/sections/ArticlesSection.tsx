'use client'

import { ArrowRight } from 'lucide-react'

const articles = [
  {
    id: 1,
    title: 'Mastering React Performance Optimization',
    excerpt: 'Learn practical techniques for optimizing React applications and improving rendering performance.',
    date: '2024-02-10',
    category: 'Frontend',
    readTime: '5 min',
  },
  {
    id: 2,
    title: 'Building Scalable API Architecture',
    excerpt: 'A guide to designing APIs that can scale with your growing user base and traffic demands.',
    date: '2024-02-03',
    category: 'Backend',
    readTime: '8 min',
  },
  {
    id: 3,
    title: 'CSS Grid vs Flexbox: When to Use Each',
    excerpt: 'Understanding the differences and best use cases for CSS Grid and Flexbox in modern layouts.',
    date: '2024-01-28',
    category: 'CSS',
    readTime: '4 min',
  },
]

export function ArticlesSection() {
  return (
    <section id="articles" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-10">
          Articles
        </h2>

        <div className="space-y-6">
          {articles.map((article) => (
            <a
              key={article.id}
              href="#"
              className="block p-6 border border-border rounded hover:border-accent hover:bg-secondary/50 transition-all group"
            >
              <div className="flex justify-between items-start gap-4 mb-3">
                <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                  {article.category}
                </span>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{article.date}</span>
              </div>

              <h3 className="text-lg font-medium text-foreground mb-2 group-hover:text-accent transition-colors">
                {article.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">{article.excerpt}</p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{article.readTime} read</span>
                <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
