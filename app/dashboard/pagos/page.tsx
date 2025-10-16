import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Download, Calendar, CheckCircle2, Clock, AlertCircle, Wallet, TrendingUp } from "lucide-react"

const paymentHistory = [
  {
    id: "PAY-001",
    concept: "Matrícula Semestre 2025-1",
    amount: 1500000,
    date: "2025-01-15",
    status: "completed",
    method: "Tarjeta de Crédito",
  },
  {
    id: "PAY-002",
    concept: "Material de Estudio - Sistemas",
    amount: 250000,
    date: "2025-01-20",
    status: "completed",
    method: "Transferencia",
  },
  {
    id: "PAY-003",
    concept: "Mensualidad Febrero 2025",
    amount: 500000,
    date: "2025-02-05",
    status: "pending",
    method: "Pendiente",
  },
]

const upcomingPayments = [
  {
    concept: "Mensualidad Marzo 2025",
    amount: 500000,
    dueDate: "2025-03-05",
    priority: "high",
  },
  {
    concept: "Certificación Técnica",
    amount: 350000,
    dueDate: "2025-03-15",
    priority: "medium",
  },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(amount)
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default function PagosPage() {
  const totalPaid = paymentHistory.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0)

  const totalPending = paymentHistory.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">Gestión de Pagos</h1>
          <p className="text-lg text-gray-600">Administra tus pagos y consulta tu historial financiero</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(totalPaid)}</p>
            <p className="text-sm text-gray-600">Total Pagado</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(totalPending)}</p>
            <p className="text-sm text-gray-600">Pagos Pendientes</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-blue-600" />
              </div>
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{paymentHistory.length}</p>
            <p className="text-sm text-gray-600">Transacciones</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment History */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 font-heading">Historial de Pagos</h2>
              </div>

              <div className="divide-y divide-gray-100">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{payment.concept}</h3>
                          <Badge
                            variant={payment.status === "completed" ? "default" : "secondary"}
                            className={
                              payment.status === "completed"
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                            }
                          >
                            {payment.status === "completed" ? "Completado" : "Pendiente"}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(payment.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <CreditCard className="w-4 h-4" />
                            {payment.method}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900">{formatCurrency(payment.amount)}</p>
                        <Button variant="ghost" size="sm" className="mt-2">
                          <Download className="w-4 h-4 mr-2" />
                          Recibo
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">ID: {payment.id}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Payments */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 font-heading">Próximos Pagos</h3>
              <div className="space-y-4">
                {upcomingPayments.map((payment, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-gray-900 text-sm">{payment.concept}</p>
                      <Badge
                        variant="outline"
                        className={
                          payment.priority === "high"
                            ? "border-red-300 text-red-700"
                            : "border-yellow-300 text-yellow-700"
                        }
                      >
                        {payment.priority === "high" ? "Urgente" : "Próximo"}
                      </Badge>
                    </div>
                    <p className="text-lg font-bold text-gray-900 mb-2">{formatCurrency(payment.amount)}</p>
                    <p className="text-xs text-gray-600 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Vence: {formatDate(payment.dueDate)}
                    </p>
                    <Button size="sm" className="w-full mt-3 rounded-lg">
                      Pagar Ahora
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 font-heading">Métodos de Pago</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-xl border-2 border-blue-200 bg-blue-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">Tarjeta •••• 4242</p>
                      <p className="text-xs text-gray-600">Vence 12/26</p>
                    </div>
                    <Badge>Principal</Badge>
                  </div>
                </div>
                <Button variant="outline" className="w-full rounded-xl bg-transparent">
                  Agregar Método de Pago
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
