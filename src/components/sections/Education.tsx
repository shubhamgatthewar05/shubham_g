import { GraduationCap, MapPin, Calendar } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          Education
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12 rounded-full"></div>

        <div className="max-w-3xl mx-auto">
          <div className="tech-card">
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-full bg-primary/10">
                <GraduationCap className="text-primary" size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Bachelor of Technology</h3>
                <p className="text-xl text-primary font-semibold mb-3">Information Technology</p>
                <p className="text-lg font-semibold mb-3">MGM's College Of Engineering</p>
                <div className="flex flex-wrap gap-4 text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <MapPin size={16} />
                    Nanded, India
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={16} />
                    Aug. 2021 – July 2025
                  </span>
                </div>
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-lg">
                  <span className="text-primary font-bold text-lg">CGPA: 8.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
