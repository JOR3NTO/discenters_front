"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  BookOpen,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Laptop,
  Stethoscope,
  Calendar,
  Users,
  Palette,
  FileText,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const technicalPrograms = [
  {
    id: "auxiliar-clinico",
    name: "Auxiliar Clínico-Veterinaria",
    icon: Stethoscope,
    duration: "6 meses",
    price: 1200000,
    description: "Aprende cuidado y asistencia veterinaria profesional",
  },
  {
    id: "asistente-admin",
    name: "Asistente Administrativo",
    icon: FileText,
    duration: "4 meses",
    price: 950000,
    description: "Domina la gestión administrativa empresarial",
  },
  {
    id: "sistemas-informaticos",
    name: "Sistemas Informáticos",
    icon: Laptop,
    duration: "8 meses",
    price: 1500000,
    description: "Conviértete en experto en tecnología y programación",
  },
  {
    id: "seguridad-ocupacional",
    name: "Seguridad Ocupacional",
    icon: ShieldCheck,
    duration: "5 meses",
    price: 1100000,
    description: "Especialízate en prevención de riesgos laborales",
  },
  {
    id: "primera-infancia",
    name: "Atención Integral a la Primera Infancia",
    icon: Users,
    duration: "6 meses",
    price: 1000000,
    description: "Cuida y educa a los más pequeños profesionalmente",
  },
  {
    id: "diseno-grafico",
    name: "Diseño Gráfico",
    icon: Palette,
    duration: "7 meses",
    price: 1350000,
    description: "Crea diseños impactantes y profesionales",
  },
]

export function PaymentGateway() {
  const router = useRouter()
  const [selectedPrograms, setSelectedPrograms] = useState<string[]>([])
  const [registrationData, setRegistrationData] = useState<any>(null)
  const [paymentMethod, setPaymentMethod] = useState<"card" | "transfer" | null>(null)

  useEffect(() => {
    // Get registration data from sessionStorage
    const data = sessionStorage.getItem("registrationData")
    if (data) {
      setRegistrationData(JSON.parse(data))
    } else {
      // If no registration data, redirect to registration
      router.push("/registro")
    }
  }, [router])

  const handleProgramToggle = (programId: string) => {
    setSelectedPrograms((prev) =>
      prev.includes(programId) ? prev.filter((id) => id !== programId) : [...prev, programId],
    )
  }

  const calculateTotal = () => {
    return technicalPrograms
      .filter((program) => selectedPrograms.includes(program.id))
      .reduce((total, program) => total + program.price, 0)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const handlePayment = () => {
    if (selectedPrograms.length === 0) {
      alert("Por favor selecciona al menos un programa técnico")
      return
    }
    if (!paymentMethod) {
      alert("Por favor selecciona un método de pago")
      return
    }

    // Here you would integrate with a real payment gateway
    alert("¡Pago procesado exitosamente! Bienvenido a Discenter's")
    router.push("/dashboard")
  }

  if (!registrationData) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/registro">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Registro
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            Selecciona tus <span className="text-primary">Programas Técnicos</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Hola {registrationData.nombre}, elige los programas que deseas cursar
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Programs Selection */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Programas Disponibles
                </CardTitle>
                <CardDescription>Selecciona uno o más programas técnicos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {technicalPrograms.map((program) => {
                  const Icon = program.icon
                  const isSelected = selectedPrograms.includes(program.id)

                  return (
                    <div
                      key={program.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                        isSelected ? "border-primary bg-primary/5 shadow-sm" : "border-border"
                      }`}
                      onClick={() => handleProgramToggle(program.id)}
                    >
                      <div className="flex items-start gap-4">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => handleProgramToggle(program.id)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg mb-1">{program.name}</h3>
                                <p className="text-sm text-muted-foreground mb-2">{program.description}</p>
                                <div className="flex items-center gap-4 text-sm">
                                  <span className="flex items-center gap-1 text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                    {program.duration}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-primary">{formatCurrency(program.price)}</p>
                              <p className="text-xs text-muted-foreground">Matrícula + Curso</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Método de Pago
                </CardTitle>
                <CardDescription>Selecciona cómo deseas pagar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                    paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox checked={paymentMethod === "card"} />
                    <div className="flex-1">
                      <h3 className="font-semibold">Tarjeta de Crédito/Débito</h3>
                      <p className="text-sm text-muted-foreground">Pago seguro con tarjeta</p>
                    </div>
                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                    paymentMethod === "transfer" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setPaymentMethod("transfer")}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox checked={paymentMethod === "transfer"} />
                    <div className="flex-1">
                      <h3 className="font-semibold">Transferencia Bancaria</h3>
                      <p className="text-sm text-muted-foreground">Pago mediante transferencia</p>
                    </div>
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-4 pt-4 border-t">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Fecha de Expiración</Label>
                        <Input id="expiry" placeholder="MM/AA" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Resumen del Pedido</CardTitle>
                <CardDescription>Detalles de tu inscripción</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Student Info */}
                <div className="space-y-2 pb-4 border-b">
                  <h3 className="font-semibold text-sm text-muted-foreground">Estudiante</h3>
                  <p className="font-medium">
                    {registrationData.nombre} {registrationData.apellido}
                  </p>
                  <p className="text-sm text-muted-foreground">{registrationData.email}</p>
                </div>

                {/* Selected Programs */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-muted-foreground">Programas Seleccionados</h3>
                  {selectedPrograms.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">No has seleccionado ningún programa</p>
                  ) : (
                    <div className="space-y-2">
                      {technicalPrograms
                        .filter((p) => selectedPrograms.includes(p.id))
                        .map((program) => (
                          <div key={program.id} className="flex justify-between text-sm">
                            <span>{program.name}</span>
                            <span className="font-semibold">{formatCurrency(program.price)}</span>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="pt-4 border-t space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>{formatCurrency(calculateTotal())}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Descuento</span>
                    <span className="text-green-600">-{formatCurrency(0)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">{formatCurrency(calculateTotal())}</span>
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-primary/5 rounded-lg p-4 space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-xs">Certificación oficial incluida</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-xs">Material de estudio digital</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-xs">Acceso a plataforma 24/7</span>
                  </div>
                </div>

                {/* Payment Button */}
                <Button onClick={handlePayment} size="lg" className="w-full" disabled={selectedPrograms.length === 0}>
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Procesar Pago Seguro
                </Button>

                <p className="text-xs text-center text-muted-foreground">Pago 100% seguro y encriptado</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
