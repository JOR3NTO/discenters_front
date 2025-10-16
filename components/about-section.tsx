import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="/modern-educational-building-exterior.jpg"
              alt="Edificio Discenter's"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary text-balance">
              Quiénes somos
            </h2>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur.
            </p>
            <Button className="mt-4">Más</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
