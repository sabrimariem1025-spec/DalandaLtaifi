export default function Training() {
  const trainings = [
    {
      title: 'MORAINE (Méthode originale de Recherche Active d&apos;idées Nouvelles et d&apos;initiatives Entrepreneuriales)',
      organization: 'ANETI Médenine / Espace Entreprendre',
      date: 'Août 2025'
    },
    {
      title: 'Les Modalités et les Techniques d&apos;Inclusion des Élèves Ayant des Difficultés d&apos;Apprentissage',
      organization: 'Projet Éduquer Ensemble / L&apos;Association Voix de l&apos;Enfant Rural - Médenine',
      date: 'Mai 2025'
    },
    {
      title: 'Les Techniques d&apos;Identification et d&apos;Intégration des Élèves Ayant des Difficultés d&apos;Apprentissage',
      organization: 'Projet Éduquer Ensemble / L&apos;Association Voix de l&apos;Enfant Rural - Médenine',
      date: 'Septembre 2024'
    },
    {
      title: 'Camp de Formation en Médias pour le Changement Social',
      organization: 'Projet Médias Communautaires pour le Changement Social / Institut Arabe des Droits de l&apos;Homme',
      date: 'Juin 2023'
    },
    {
      title: 'Pilotage d&apos;une Initiative Communautaire pour la Promotion et la Mise en Œuvre des Droits des Femmes',
      organization: 'Projet Égalité pour les Changement / EQUITAS',
      date: 'Mars 2023'
    },
    {
      title: 'Création de Projets - Pépinière d&apos;Entreprises',
      organization: 'Djerba Création à Innovation',
      date: 'Décembre 2022'
    },
    {
      title: 'HTML-CSS',
      organization: 'ILEF INFO SERVICES / Médenine',
      date: 'Octobre 2022'
    },
    {
      title: 'Formateurs (TOT) en Éducation aux Médias et Citoyenneté Numérique',
      organization: 'Projet Global Digital Youth Academy / AVER',
      date: 'Juin 2022'
    },
    {
      title: 'Formateurs (TOT) en Citoyenneté Mondiale',
      organization: 'Projet Global Digital Youth Academy / AVER',
      date: 'Mai 2022'
    },
    {
      title: 'Journalisme Constructif, Droits de l&apos;Homme et Médias d&apos;Intérêt Public',
      organization: 'Projet Médias Communautaires pour le Changement Social / Institut Arabe des Droits de l&apos;Homme',
      date: 'Mars - Avril 2022'
    },
    {
      title: 'Management Culturel',
      organization: 'Festival Hors-Lits / Al Badil',
      date: 'Janvier - Février 2022'
    },
    {
      title: 'Création de Texte Théâtral et Fabrication de Marionnettes',
      organization: 'Projet Marionnettes en Chemin 2 / AVER',
      date: 'Octobre 2021'
    },
    {
      title: 'Montage des Vidéos',
      organization: 'Club 7assil / AVER',
      date: 'Janvier 2021'
    },
    {
      title: 'Conception et Gestion d&apos;Initiatives Communautaires',
      organization: 'Pérenniser la Paix en Tunisie / PNUD-ONU-UNESCO-Ministère des Affaires Locales',
      date: 'Octobre - Décembre 2020'
    },
    {
      title: 'Éducation Financière',
      organization: 'Mercy Corps / AVER',
      date: 'Novembre 2020'
    }
  ]

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h3 className="mb-8 text-2xl font-semibold text-foreground">Formations Professionnelles</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {trainings.map((training, index) => (
            <div key={index} className="rounded-lg border border-border bg-card p-4">
              <h4 className="font-semibold text-foreground">{training.title}</h4>
              <p className="text-xs text-primary">{training.organization}</p>
              <p className="text-xs text-muted-foreground">{training.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
