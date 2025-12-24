import { Github, ExternalLink } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: 'AI-Driven Recruitment Test Generator',
      description: 'Developed a full-stack Streamlit app integrating Gemini (Flash Model) with LangChain for dynamic recruitment test generation and automated feedback.',
      highlights: [
        'Implemented secure Admin/Student RBAC with MongoDB',
        'Built end-to-end automated assessment pipeline',
        'Reduced manual test creation efforts by 70%',
      ],
      tags: ['Gemini AI', 'LangChain', 'Streamlit', 'MongoDB', 'RBAC'],
      github: '#',
    },
    {
      title: 'AI-Powered Data Extractor System',
      description: 'Built an AI-powered data extraction tool using Hugging Face Transformers and Google APIs, achieving 90% accuracy on unstructured text.',
      highlights: [
        'Automated multi-step data workflows',
        'Reduced manual data collection time by 80%',
        'Implemented regex-enhanced NLP pipelines with 95% email extraction accuracy',
      ],
      tags: ['Hugging Face', 'Transformers', 'NLP', 'Google APIs', 'Regex'],
      github: '#',
    },
    {
      title: 'CNN-Based Crop Disease Classifier',
      description: 'Developed a CNN model using TensorFlow and Keras achieving 82% accuracy for plant disease classification with image preprocessing and augmentation.',
      highlights: [
        'Developed interactive Streamlit app',
        'Integrated LLM for disease insights',
        'Provided treatment suggestions',
      ],
      tags: ['TensorFlow', 'Keras', 'CNN', 'Streamlit', 'Computer Vision'],
      github: '#',
    },
  ]

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          Featured Projects
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12 rounded-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="tech-card group h-full flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <ul className="space-y-2 mb-4">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full hover:bg-primary/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={18} />
                    Code
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
