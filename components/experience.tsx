import { Briefcase } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'Responsable Administratif',
      company: 'Projet Éduquer Ensemble / HELVETAS',
      date: 'Février 2024 - Aujourd&apos;hui',
      description: 'Gestion administrative et coordination de projets éducatifs'
    },
    {
      title: 'Coordinatrice d&apos;initiative 9ODWA-TEK',
      company: 'Projet Égalité pour les Changement / EQUITAS',
      date: 'Mars 2023 - Mars 2024',
      description: 'Coordination et mise en œuvre d&apos;initiatives communautaires'
    },
    {
      title: 'Formatrice en Droits Humains (Femmes)',
      company: 'Projet Égalité pour les Changement / EQUITAS',
      date: 'Novembre 2023',
      description: 'Formation et sensibilisation aux droits des femmes'
    },
    {
      title: 'Animation du Club d&apos;Éducation à la Citoyenneté',
      company: 'Projet Espaces de Citoyenneté et Arts / AVER',
      date: 'Janvier 2023 - Juin 2023',
      description: 'Animation et coordination d&apos;activités citoyennes'
    },
    {
      title: 'Assistante Administrative',
      company: 'Projet IRI / L&apos;Association Voix de l&apos;Enfant Rural - Médenine',
      date: 'Octobre 2022 - Décembre 2022',
      description: 'Rédaction de rapports et gestion administrative'
    },
    {
      title: 'Assistante Administrative',
      company: 'Projet MISAHAT (DCS) / L&apos;Association Voix de l&apos;Enfant Rural - Médenine',
      date: 'Mai 2022 - Août 2022',
      description: 'Rédaction de rapports et suivi de projets'
    }
  ]

  return (
    <section id="experience" className="border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase size={24} className="text-primary" />
          <h3 className="text-2xl font-semibold text-foreground">Expérience Professionnelle</h3>
        </div>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
                      <div key={index} className="relative border-l-4 border-primary pl-8">
              <div className="absolute -left-4 top-0 h-8 w-8 rounded-full border-4 border-primary bg-background flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
              </div>
              <h4 className="font-semibold text-foreground">{exp.title}</h4>
              <p className="text-sm text-primary">{exp.company}</p>
              <p className="text-xs text-muted-foreground">{exp.date}</p>
              <p className="mt-2 text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
