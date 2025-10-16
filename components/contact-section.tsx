import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-balance">
            Solicita más información
          </h2>
          <Button size="lg" className="mt-6">
            Enviar →
          </Button>
        </div>
      </div>
    </section>
  )
}
