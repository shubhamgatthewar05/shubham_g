import { Code, Wrench, Brain, Cloud, Database, Award } from 'lucide-react'

export default function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: 'Programming Languages',
      skills: ['Python', 'HTML', 'C', 'SQL'],
    },
    {
      icon: Wrench,
      title: 'Frameworks & Tools',
      skills: ['Flask', 'FastAPI', 'Docker', 'LangChain', 'Git', 'GitHub'],
    },
    {
      icon: Brain,
      title: 'Machine Learning & AI',
      skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'OpenCV', 'Hugging Face', 'GeminiAI', 'DeepSORT'],
    },
    {
      icon: Award,
      title: 'Deep Learning',
      skills: ['CNN', 'YOLO', 'EfficientNet', 'EfficientDet', 'ResNet'],
    },
    {
      icon: Cloud,
      title: 'Cloud Platforms',
      skills: ['AWS (Basics)', 'Lambda', 'DynamoDB', 'S3'],
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MySQL', 'MongoDB', 'ChromaDB', 'DynamoDB'],
    },
  ]

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          Technical Skills
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12 rounded-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="tech-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-primary/10">
                  <category.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-background rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default transform hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Fundamentals */}
        <div className="tech-card max-w-4xl mx-auto mt-8">
          <h3 className="text-xl font-bold mb-4">Fundamentals</h3>
          <div className="flex flex-wrap gap-2">
            {['Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'].map((item, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default transform hover:scale-105"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
