export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-foreground">Dalanda Ltaifi</h1>
          <div className="hidden gap-8 md:flex">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              À propos
            </a>
            <a href="#experience" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Expérience
            </a>
            <a href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Compétences
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
