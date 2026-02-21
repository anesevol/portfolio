'use client'

import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory management and payment integration.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
    links: { github: '#', live: '#' },
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates and team collaboration features.',
    tags: ['React', 'Node.js', 'MongoDB', 'WebSockets'],
    links: { github: '#', live: '#' },
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Data visualization dashboard for tracking metrics and insights with interactive charts.',
    tags: ['Next.js', 'TypeScript', 'D3.js', 'Recharts'],
    links: { github: '#', live: '#' },
  },
  {
    id: 4,
    title: 'Social Network API',
    description: 'RESTful API for a social networking platform with authentication and data validation.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
    links: { github: '#', live: '#' },
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-10">
          Projects
        </h2>

        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-6 border border-border rounded hover:border-accent transition-colors"
            >
              <h3 className="text-xl font-medium text-foreground mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.links.github}
                  className="inline-flex items-center gap-2 text-accent hover:opacity-80 transition-opacity text-sm font-medium"
                >
                  <Github className="w-4 h-4" />
                  Code
                </a>
                <a
                  href={project.links.live}
                  className="inline-flex items-center gap-2 text-accent hover:opacity-80 transition-opacity text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
