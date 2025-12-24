import { Briefcase, MapPin, Calendar } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'Associate AI/ML Engineer',
      company: 'Date-Engine Pvt Ltd, Pune',
      location: 'Pune',
      period: 'Mar 2025 – Present',
      achievements: [
        'Designed and implemented a scalable real-time Footfall Analytics System using Person Detection (YOLO), DeepSORT-based multi-object tracking, and person re-identification (Re-ID) models; optimized inference pipelines to achieve 95% footfall counting accuracy and 90% reidentification reliability, even under challenging lighting and crowd scenarios.',
        'Deployed optimized deep learning pipelines on edge devices (Raspberry Pi 4B/5), reducing inference latency by 50% through model quantization and architecture tuning; integrated the system with AWS DynamoDB using secure role-based access control (RBAC) and conducted end-to-end functional testing for real-time, production-ready performance.',
        'Developed and fine-tuned EfficientNet-based CNN and binary classification models using TensorFlow with transfer learning, advanced data augmentation, and the Adam optimizer; achieved 96% accuracy on real-world camera data and consistently delivered over 95% precision and recall across validation sets.',
      ],
    },
    {
      title: 'Python Developer Intern',
      company: 'Neolen',
      location: 'Remote',
      period: 'Dec 2024 – Mar 2025',
      achievements: [
        'Built 5+ AI agents with LangChain and techniques like CoT, RAG, ReFLex to automate workflows.',
        'Developed Facebook Ads Library scrapers with 85% accuracy, cutting manual data collection by 80%.',
        'Created an AI agent for automated backlink listing with secure authentication, boosting SEO outreach by 60%.',
      ],
    },
  ]

  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          Experience
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12 rounded-full"></div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-2 md:-translate-x-2 top-8 hidden md:block">
                  <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75"></div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="tech-card">
                    <div className="flex items-start gap-4 mb-4">
                      <Briefcase className="text-primary flex-shrink-0 mt-1" size={24} />
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                        <p className="text-lg font-semibold text-primary mb-2">{exp.company}</p>
                        <div className="flex flex-wrap gap-4 text-muted-foreground text-sm">
                          <span className="flex items-center gap-1">
                            <MapPin size={16} />
                            {exp.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={16} />
                            {exp.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-3 text-left">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary mt-1.5">•</span>
                          <span className="text-muted-foreground">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for timeline */}
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
