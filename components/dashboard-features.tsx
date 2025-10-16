import { Button } from "@/components/ui/button"
import { BookOpen, Brain, Calendar, CreditCard } from "lucide-react"
import Link from "next/link"

const features = [
  {
    title: "Salones Disponibles",
    icon: BookOpen,
    color: "from-teal-400 to-teal-500",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
    href: "/dashboard/salones",
  },
  {
    title: "Quiz Game",
    icon: Brain,
    color: "from-yellow-400 to-orange-500",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    href: "/dashboard/quiz",
  },
  {
    title: "Horarios De Clase",
    icon: Calendar,
    color: "from-pink-400 to-red-500",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-600",
    href: "/dashboard/horarios",
  },
  {
    title: "Pagos",
    icon: CreditCard,
    color: "from-blue-400 to-blue-600",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    href: "/dashboard/pagos",
  },
]

export function DashboardFeatures() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                ></div>

                <div className="relative p-8 flex flex-col items-center text-center space-y-6">
                  {/* Icon Container */}
                  <div
                    className={`w-24 h-24 ${feature.iconBg} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                  >
                    <feature.icon className={`w-12 h-12 ${feature.iconColor}`} strokeWidth={2} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 font-heading">{feature.title}</h3>

                  {/* Button */}
                  <Link href={feature.href} className="w-full">
                    <Button
                      className="w-full rounded-xl font-semibold group-hover:scale-105 transition-transform duration-300"
                      size="lg"
                    >
                      Ver
                    </Button>
                  </Link>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br ${feature.color} rounded-bl-full`}></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
