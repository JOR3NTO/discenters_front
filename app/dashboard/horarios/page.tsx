import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, User, ChevronLeft, ChevronRight, Download } from "lucide-react"
import Link from "next/link"

const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"]

const schedule = [
  {
    day: "Lunes",
    classes: [
      {
        subject: "Sistemas Informáticos",
        teacher: "Prof. García Martínez",
        time: "08:00 - 10:00",
        room: "Lab 301",
        color: "from-blue-500 to-blue-600",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
      },
      {
        subject: "Diseño Gráfico",
        teacher: "Prof. Ana López",
        time: "10:30 - 12:30",
        room: "Aula 205",
        color: "from-purple-500 to-purple-600",
        bgColor: "bg-purple-50",
        borderColor: "border-purple-200",
      },
    ],
  },
  {
    day: "Martes",
    classes: [
      {
        subject: "Asistente Administrativo",
        teacher: "Prof. Carlos Ruiz",
        time: "08:00 - 10:00",
        room: "Aula 102",
        color: "from-green-500 to-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
      },
      {
        subject: "Seguridad Ocupacional",
        teacher: "Prof. María Torres",
        time: "14:00 - 16:00",
        room: "Aula 304",
        color: "from-orange-500 to-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200",
      },
    ],
  },
  {
    day: "Miércoles",
    classes: [
      {
        subject: "Auxiliar Clínico-Veterinaria",
        teacher: "Prof. Roberto Díaz",
        time: "09:00 - 11:00",
        room: "Lab 401",
        color: "from-teal-500 to-teal-600",
        bgColor: "bg-teal-50",
        borderColor: "border-teal-200",
      },
      {
        subject: "Sistemas Informáticos",
        teacher: "Prof. García Martínez",
        time: "11:30 - 13:30",
        room: "Lab 301",
        color: "from-blue-500 to-blue-600",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
      },
    ],
  },
  {
    day: "Jueves",
    classes: [
      {
        subject: "Atención Primera Infancia",
        teacher: "Prof. Laura Sánchez",
        time: "08:00 - 10:00",
        room: "Aula 201",
        color: "from-pink-500 to-pink-600",
        bgColor: "bg-pink-50",
        borderColor: "border-pink-200",
      },
      {
        subject: "Diseño Gráfico",
        teacher: "Prof. Ana López",
        time: "15:00 - 17:00",
        room: "Aula 205",
        color: "from-purple-500 to-purple-600",
        bgColor: "bg-purple-50",
        borderColor: "border-purple-200",
      },
    ],
  },
  {
    day: "Viernes",
    classes: [
      {
        subject: "Asistente Administrativo",
        teacher: "Prof. Carlos Ruiz",
        time: "10:00 - 12:00",
        room: "Aula 102",
        color: "from-green-500 to-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
      },
    ],
  },
]

export default function HorariosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4 font-medium transition-colors"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Volver al Dashboard
          </Link>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2 font-heading">Horarios de Clase</h1>
              <p className="text-gray-600 text-lg">Semana del 16 - 20 de Octubre, 2025</p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="gap-2 bg-transparent">
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Download className="w-4 h-4" />
                Descargar
              </Button>
            </div>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {schedule.map((daySchedule, dayIndex) => (
            <div key={dayIndex} className="space-y-4">
              {/* Day Header */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 text-center font-heading">{daySchedule.day}</h2>
              </div>

              {/* Classes */}
              <div className="space-y-3">
                {daySchedule.classes.map((classItem, classIndex) => (
                  <div
                    key={classIndex}
                    className={`${classItem.bgColor} ${classItem.borderColor} border-2 rounded-xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group`}
                  >
                    {/* Time Badge */}
                    <div
                      className={`inline-flex items-center gap-1 bg-gradient-to-r ${classItem.color} text-white px-3 py-1 rounded-lg text-sm font-semibold mb-3`}
                    >
                      <Clock className="w-3 h-3" />
                      {classItem.time}
                    </div>

                    {/* Subject */}
                    <h3 className="font-bold text-gray-900 mb-3 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                      {classItem.subject}
                    </h3>

                    {/* Details */}
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{classItem.teacher}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{classItem.room}</span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty State */}
                {daySchedule.classes.length === 0 && (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                    <Calendar className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">Sin clases programadas</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4 font-heading">Programas Técnicos</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Sistemas Informáticos", color: "from-blue-500 to-blue-600" },
              { name: "Diseño Gráfico", color: "from-purple-500 to-purple-600" },
              { name: "Asistente Administrativo", color: "from-green-500 to-green-600" },
              { name: "Seguridad Ocupacional", color: "from-orange-500 to-orange-600" },
              { name: "Auxiliar Clínico-Veterinaria", color: "from-teal-500 to-teal-600" },
              { name: "Atención Primera Infancia", color: "from-pink-500 to-pink-600" },
            ].map((program, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded bg-gradient-to-r ${program.color}`}></div>
                <span className="text-sm text-gray-600">{program.name}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
