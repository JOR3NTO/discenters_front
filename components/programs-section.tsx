import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const programs = [
  {
    title: "Auxiliar Clínico-Veterinaria",
    image: "/veterinary-student-studying-with-laptop-outdoors.jpg",
  },
  {
    title: "Asistente Administrativo",
    image: "/administrative-assistant-working-on-laptop-with-co.jpg",
  },
  {
    title: "Sistemas Informáticos",
    image: "/computer-science-student-coding-on-laptop.jpg",
  },
  {
    title: "Seguridad Ocupacional",
    image: "/occupational-safety-student-with-laptop-outdoors.jpg",
  },
  {
    title: "Atención Integral a la Primera Infancia",
    image: "/early-childhood-education-student-working-on-lapto.jpg",
  },
  {
    title: "Diseño Gráfico",
    image: "/graphic-design-student-working-on-laptop-with-crea.jpg",
  },
]

export function ProgramsSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary text-balance">
            Técnicos laborales
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
            ea commodo consequat.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <img
                  src={program.image || "/placeholder.svg"}
                  alt={program.title}
                  className="w-full h-48 object-cover"
                />
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-3 p-6">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-lg text-balance">
                  {program.title}
                </h3>
                <a href="#" className="text-primary hover:underline flex items-center gap-1 text-sm font-medium">
                  Readmore <ArrowRight className="h-4 w-4" />
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
