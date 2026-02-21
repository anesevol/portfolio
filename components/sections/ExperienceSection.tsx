'use client'

const experiences = [
  {
    id: 1,
    role: 'Senior Frontend Engineer',
    company: 'Tech Company',
    period: '2022 - Present',
    description:
      'Leading frontend architecture and mentoring engineers. Improved performance by 40% and established design system standards.',
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'Digital Agency',
    period: '2020 - 2022',
    description:
      'Built production applications using modern web technologies. Led migration to Next.js resulting in improved SEO and performance.',
  },
  {
    id: 3,
    role: 'Junior Developer',
    company: 'Software Startup',
    period: '2018 - 2020',
    description:
      'Developed and maintained web applications. Contributed to code reviews and participated in agile development process.',
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-10">
          Experience
        </h2>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="border-l-2 border-accent pl-6">
              <div className="space-y-1 mb-2">
                <h3 className="text-lg font-medium text-foreground">{exp.role}</h3>
                <p className="text-sm text-accent font-medium">{exp.company}</p>
              </div>
              <p className="text-xs text-muted-foreground mb-3">{exp.period}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
