import { Target, Brain, Zap } from 'lucide-react'

export default function About() {
  const highlights = [
    {
      icon: Brain,
      title: 'Deep Learning Expert',
      description: 'Specialized in CNN, YOLO, EfficientNet, and computer vision applications',
    },
    {
      icon: Zap,
      title: 'Edge Optimization',
      description: 'Deployed models on Raspberry Pi with 50% latency reduction',
    },
    {
      icon: Target,
      title: 'Real-World Impact',
      description: '95%+ accuracy in production-ready AI solutions',
    },
  ]

  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          About Me
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12 rounded-full"></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="tech-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <item.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="tech-card max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <Target className="text-primary flex-shrink-0 mt-1" size={28} />
            <div>
              <h3 className="text-2xl font-bold mb-4">Objective</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Seeking a role as an AI/ML Engineer/Data Scientist where I can leverage my 
                experience in deep learning, computer vision, LLM integration, and edge-based 
                model deployment to develop scalable, high-performance AI solutions that deliver 
                real-world impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
