import Image from 'next/image'
import { MapPin, Mail, Phone } from 'lucide-react'

export default function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12 items-start">
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
              Dalanda Ltaifi
            </h2>
            <p className="text-xl text-primary font-medium">
              Responsable Administratif de Projet
            </p>
            <p className="max-w-2xl text-muted-foreground leading-relaxed">
              Spécialisée en réseaux informatiques, passionnée par les technologies numériques et la gestion de projets. Personnalité dynamique et rigoureuse, dotée d&apos;un bon esprit d&apos;équipe, avec une expérience diversifiée dans des environnements techniques et associatifs.
            </p>
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={18} className="text-primary" />
                <a href="tel:+21627583624" className="text-primary hover:underline font-medium">
                  +216 27 583 624
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={18} className="text-primary" />
                <a href="mailto:dalandaltaifi93@gmail.com" className="text-primary hover:underline font-medium">
                  dalandaltaifi93@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="text-primary" />
                <span>Médenine, Tunisie</span>
              </div>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative w-48 h-48 md:w-56 md:h-56">
              <Image
                src="/profile.png"
                alt="Dalanda Ltaifi"
                fill
                className="rounded-lg object-cover shadow-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
