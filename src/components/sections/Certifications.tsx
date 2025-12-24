import { Award, ExternalLink } from 'lucide-react'

export default function Certifications() {
  const certifications = [
    {
      title: 'SQL Intermediate Certification',
      issuer: 'HackerRank',
      icon: '💻',
    },
    {
      title: 'Data Science Certification',
      issuer: 'IBM',
      icon: '📊',
    },
    {
      title: 'Artificial Intelligence Primer Certification',
      issuer: 'Infosys Springboard',
      icon: '🤖',
    },
  ]

  return (
    <section id="certifications" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          Certifications
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12 rounded-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="tech-card group text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{cert.icon}</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>
              <p className="text-muted-foreground mb-4">{cert.issuer}</p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors"
              >
                View Certificate
                <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
