import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Mail size={24} className="text-primary" />
          <h3 className="text-2xl font-semibold text-foreground">Contact</h3>
        </div>
        <div className="space-y-4">
          <p className="text-muted-foreground">N&apos;hésitez pas à me contacter pour discuter de vos projets ou simplement pour dire bonjour.</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail size={20} className="text-primary flex-shrink-0" />
              <a
                href="mailto:dalandaltaifi93@gmail.com"
                className="text-primary hover:underline font-medium"
              >
                dalandaltaifi93@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={20} className="text-primary flex-shrink-0" />
              <a
                href="tel:+21627583624"
                className="text-primary hover:underline font-medium"
              >
                +216 27 583 624
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={20} className="text-primary flex-shrink-0" />
              <a
                href="tel:+21699005588"
                className="text-primary hover:underline font-medium"
              >
                +216 99 005 588
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-primary flex-shrink-0" />
              <p className="text-muted-foreground">Médenine, Tunisie</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
