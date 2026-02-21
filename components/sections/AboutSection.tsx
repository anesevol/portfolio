'use client'

export function AboutSection() {
  const stats = [
    { label: 'Years Experience', value: '6+' },
    { label: 'Projects Shipped', value: '30+' },
    { label: 'Technologies', value: '15+' },
  ]

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-10">
          About
        </h2>

        <div className="space-y-8">
          <div className="grid grid-cols-3 gap-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-light text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-muted-foreground">
            <p className="text-base leading-relaxed">
              I'm a full-stack engineer passionate about creating beautiful, functional digital products. With expertise in modern web development, I focus on writing clean, maintainable code and delivering exceptional user experiences.
            </p>
            <p className="text-base leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sharing knowledge with the developer community.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
