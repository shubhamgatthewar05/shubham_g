import { ArrowDown, Github, Linkedin, Mail, FileText } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <div className="space-y-6 animate-slide-in-left">
          <div className="space-y-2">
            <p className="text-muted-foreground text-lg font-medium">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl font-bold gradient-text">
              Shubham Gatthewar
            </h1>
            <h2 className="text-2xl md:text-3xl text-foreground/80 font-semibold">
              AI/ML Engineer
            </h2>
          </div>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Specializing in Computer Vision, Deep Learning, and LLM Integration. 
            Passionate about developing scalable, high-performance AI solutions 
            that deliver real-world impact.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              View Projects
            </a>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href="https://github.com/shubhamgatthewar"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/shubham-gatthewar/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:gatthewarshubham0@gmail.com"
              className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <Mail size={24} />
            </a>
            <a
              href="#"
              className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <FileText size={24} />
            </a>
          </div>
        </div>

        {/* Right side - Profile image */}
        <div className="flex justify-center lg:justify-end animate-slide-in-right">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse-glow"></div>
            <div className="relative">
              <img
                src="https://cdn-ai.onspace.ai/onspace/project/uploads/e2ahXGUs6tZHVuaCzF8cSy/WhatsApp_Image_2025-08-26_at_23.00.03_ba2bcef8.jpg"
                alt="Shubham Gatthewar"
                className="relative rounded-2xl w-full max-w-md shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="text-primary" size={32} />
      </a>
    </section>
  )
}
