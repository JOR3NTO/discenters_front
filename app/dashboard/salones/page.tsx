import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, MapPin, Clock } from "lucide-react"

const classrooms = [
  {
    id: 1,
    name: "Aula Magna",
    capacity: 50,
    available: true,
    floor: "Piso 1",
    equipment: ["Proyector", "Pizarra Digital", "Audio"],
    image: "/modern-classroom-projector.png",
  },
  {
    id: 2,
    name: "Laboratorio de Computación",
    capacity: 30,
    available: true,
    floor: "Piso 2",
    equipment: ["30 Computadoras", "Proyector", "Aire Acondicionado"],
    image: "/computer-lab-with-modern-computers.jpg",
  },
  {
    id: 3,
    name: "Sala de Conferencias",
    capacity: 25,
    available: false,
    floor: "Piso 3",
    equipment: ["Video Conferencia", "Pizarra", "WiFi"],
    image: "/modern-conference-room.png",
  },
  {
    id: 4,
    name: "Aula 101",
    capacity: 35,
    available: true,
    floor: "Piso 1",
    equipment: ["Proyector", "Pizarra", "WiFi"],
    image: "/classroom-with-desks-and-whiteboard.jpg",
  },
  {
    id: 5,
    name: "Taller Práctico",
    capacity: 20,
    available: true,
    floor: "Piso 2",
    equipment: ["Mesas de Trabajo", "Herramientas", "Ventilación"],
    image: "/practical-workshop-room.jpg",
  },
  {
    id: 6,
    name: "Sala Multimedia",
    capacity: 40,
    available: false,
    floor: "Piso 3",
    equipment: ["Sistema de Audio", "Proyector 4K", "Iluminación"],
    image: "/multimedia-room-with-modern-equipment.jpg",
  },
]

export default function SalonesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">Salones Disponibles</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Explora nuestras instalaciones modernas y equipadas para tu aprendizaje
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">6</p>
                <p className="text-sm text-gray-600">Salones Totales</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">4</p>
                <p className="text-sm text-gray-600">Disponibles Ahora</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">210</p>
                <p className="text-sm text-gray-600">Capacidad Total</p>
              </div>
            </div>
          </div>
        </div>

        {/* Classrooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classrooms.map((classroom) => (
            <div
              key={classroom.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={classroom.image || "/placeholder.svg"}
                  alt={classroom.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge
                    variant={classroom.available ? "default" : "secondary"}
                    className={`${
                      classroom.available ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                    } text-white`}
                  >
                    {classroom.available ? "Disponible" : "Ocupado"}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">{classroom.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{classroom.floor}</span>
                  </div>
                </div>

                {/* Capacity */}
                <div className="flex items-center gap-2 text-gray-700">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold">{classroom.capacity} personas</span>
                </div>

                {/* Equipment */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700">Equipamiento:</p>
                  <div className="flex flex-wrap gap-2">
                    {classroom.equipment.map((item, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  className="w-full rounded-xl"
                  disabled={!classroom.available}
                  variant={classroom.available ? "default" : "secondary"}
                >
                  {classroom.available ? "Reservar Ahora" : "No Disponible"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
