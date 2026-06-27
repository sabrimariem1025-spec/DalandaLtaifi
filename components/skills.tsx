import { Star, Code } from 'lucide-react'

export default function Skills() {
  const skills = [
    'Capacité d&apos;apprentissage',
    'Communication',
    'Sérieuse et Motivée',
    'Gestion des relations',
    'Respect du travail en groupe',
    'Agilité et adaptabilité',
    'Gestion de projet',
    'Animation'
  ]

  const technicalSkills = ['HTML-CSS']

  return (
    <section id="skills" className="border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Star size={24} className="text-primary" />
          <h3 className="text-2xl font-semibold text-foreground">Compétences</h3>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Star size={20} className="text-primary" />
              <h4 className="font-semibold text-foreground">Compétences Générales</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-block rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code size={20} className="text-primary" />
              <h4 className="font-semibold text-foreground">Compétences Techniques</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-block rounded-full bg-primary px-3 py-1 text-sm text-primary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
