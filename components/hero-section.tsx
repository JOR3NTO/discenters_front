export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/30 to-background py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="space-y-6">
            <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-balance">
              Discenter's
            </h1>
            <p className="text-xl md:text-2xl text-primary font-medium text-pretty">
              El centro del diseño y los sistemas
            </p>
            <div className="flex gap-2 pt-4">
              <div className="h-2 w-2 rounded-full bg-primary"></div>
              <div className="h-2 w-2 rounded-full bg-muted"></div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/isometric-illustration-of-person-working-with-comp.jpg"
              alt="Ilustración de diseño y sistemas"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
