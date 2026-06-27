import { Award } from 'lucide-react'

export default function Education() {
  const education = [
    {
      degree: 'Licence Appliquée en Réseau Informatique',
      school: 'Faculté des Sciences / Gabès',
      year: '2015-2016'
    },
    {
      degree: 'Baccalauréat en Science Technique',
      school: 'Lycée Ibn Khaldoun / Médenine',
      year: '2011-2012'
    }
  ]

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Award size={24} className="text-primary" />
          <h3 className="text-2xl font-semibold text-foreground">Formation</h3>
        </div>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="border-l-2 border-primary pl-6">
              <div className="absolute -left-4 mt-1 h-6 w-6 rounded-full border-2 border-primary bg-background"></div>
              <h4 className="font-semibold text-foreground">{edu.degree}</h4>
              <p className="text-sm text-primary">{edu.school}</p>
              <p className="text-xs text-muted-foreground">{edu.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
