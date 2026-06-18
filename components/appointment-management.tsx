"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { PaymentSystem } from "@/components/payment-system"
import { Calendar, Clock, User, CheckCircle, AlertCircle, Timer, Pill, FileText, CreditCard } from "lucide-react"

interface Appointment {
  id: string
  patientName: string
  patientId: string
  doctorName: string
  date: string
  time: string
  status: "scheduled" | "active" | "completed" | "expired" | "payment_pending"
  tokenNumber: string
  problem: string
  advice?: string
  medicines?: string[]
  consultationFee: number
  paymentStatus?: "pending" | "paid" | "failed"
  paymentId?: string
}

interface AppointmentManagementProps {
  userRole: "doctor" | "receptionist"
}

export function AppointmentManagement({ userRole }: AppointmentManagementProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "1",
      patientName: "John Doe",
      patientId: "P001",
      doctorName: "Dr. Sarah Johnson",
      date: "2024-01-15",
      time: "08:30",
      status: "payment_pending",
      tokenNumber: "T001",
      problem: "Fever and headache",
      consultationFee: 500,
      paymentStatus: "pending",
    },
    {
      id: "2",
      patientName: "Jane Smith",
      patientId: "P002",
      doctorName: "Dr. Michael Chen",
      date: "2024-01-15",
      time: "09:00",
      status: "scheduled",
      tokenNumber: "T002",
      problem: "Chest pain",
      consultationFee: 800,
      paymentStatus: "paid",
      paymentId: "PAY_1234567890",
    },
  ])

  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)
  const [advice, setAdvice] = useState("")
  const [medicines, setMedicines] = useState("")
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)

  // Auto-expire tokens after appointment time
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      setAppointments((prev) =>
        prev.map((apt) => {
          const appointmentTime = new Date(`${apt.date}T${apt.time}:00`)
          const expireTime = new Date(appointmentTime.getTime() + 30 * 60000) // 30 minutes after appointment

          if (now > expireTime && apt.status === "scheduled") {
            return { ...apt, status: "expired" as const }
          }
          return apt
        }),
      )
    }, 60000) // Check every minute

    return () => clearInterval(timer)
  }, [])

  const handlePaymentComplete = (appointmentId: string, paymentId: string) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId
          ? {
              ...apt,
              status: "scheduled" as const,
              paymentStatus: "paid" as const,
              paymentId,
            }
          : apt,
      ),
    )
  }

  const handleStartConsultation = (appointment: Appointment) => {
    setAppointments((prev) => prev.map((apt) => (apt.id === appointment.id ? { ...apt, status: "active" } : apt)))
  }

  const handleCompleteConsultation = () => {
    if (selectedAppointment && advice) {
      const medicineList = medicines.split("\n").filter((m) => m.trim())
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === selectedAppointment.id
            ? {
                ...apt,
                status: "completed" as const,
                advice,
                medicines: medicineList.length > 0 ? medicineList : undefined,
              }
            : apt,
        ),
      )
      setIsConsultationOpen(false)
      setAdvice("")
      setMedicines("")
      setSelectedAppointment(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "expired":
        return "bg-red-100 text-red-800"
      case "payment_pending":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
      case "active":
        return <Timer className="w-3 h-3 sm:w-4 sm:h-4" />
      case "completed":
        return <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
      case "expired":
        return <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />
      case "payment_pending":
        return <CreditCard className="w-3 h-3 sm:w-4 sm:h-4" />
      default:
        return <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "payment_pending":
        return "Payment Pending"
      default:
        return status.charAt(0).toUpperCase() + status.slice(1)
    }
  }

  const todayAppointments = appointments.filter((apt) => apt.date === new Date().toISOString().split("T")[0])

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader className="px-4 sm:px-6 pb-3 sm:pb-4">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            Today's Appointments
          </CardTitle>
          <CardDescription className="text-sm">Manage patient appointments and consultations</CardDescription>
        </CardHeader>
        <CardContent className="px-4 sm:px-6">
          <div className="space-y-3 sm:space-y-4">
            {todayAppointments.length === 0 ? (
              <p className="text-center text-gray-500 py-8 text-sm sm:text-base">No appointments scheduled for today</p>
            ) : (
              todayAppointments.map((appointment, index) => (
                <div
                  key={appointment.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg hover:bg-gray-50 transition-all duration-200 space-y-3 sm:space-y-0 animate-in fade-in-0 slide-in-from-bottom-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-sm sm:text-base truncate">{appointment.patientName}</h3>
                      <p className="text-xs sm:text-sm text-gray-600">ID: {appointment.patientId}</p>
                      <p className="text-xs sm:text-sm text-gray-600">
                        {appointment.time} - Token: {appointment.tokenNumber}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 line-clamp-2">Problem: {appointment.problem}</p>
                      <p className="text-xs sm:text-sm font-medium text-green-600">
                        Fee: ₹{appointment.consultationFee}
                        {appointment.paymentStatus === "paid" && appointment.paymentId && (
                          <span className="ml-2 text-gray-500">({appointment.paymentId})</span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
                    <Badge className={`${getStatusColor(appointment.status)} flex items-center gap-1 text-xs shrink-0`}>
                      {getStatusIcon(appointment.status)}
                      <span className="hidden sm:inline">{getStatusText(appointment.status)}</span>
                      <span className="sm:hidden">{appointment.status.charAt(0).toUpperCase()}</span>
                    </Badge>

                    {appointment.status === "payment_pending" && (
                      <PaymentSystem
                        appointmentId={appointment.id}
                        doctorName={appointment.doctorName}
                        appointmentDate={`${appointment.date} at ${appointment.time}`}
                        consultationFee={appointment.consultationFee}
                        onPaymentComplete={(paymentId) => handlePaymentComplete(appointment.id, paymentId)}
                      />
                    )}

                    {userRole === "doctor" && appointment.status === "scheduled" && (
                      <Button
                        size="sm"
                        onClick={() => handleStartConsultation(appointment)}
                        className="bg-green-600 hover:bg-green-700 h-8 px-3 text-xs sm:text-sm min-w-[60px]"
                      >
                        Start
                      </Button>
                    )}

                    {userRole === "doctor" && appointment.status === "active" && (
                      <Dialog open={isConsultationOpen} onOpenChange={setIsConsultationOpen}>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            onClick={() => setSelectedAppointment(appointment)}
                            className="bg-blue-600 hover:bg-blue-700 h-8 px-3 text-xs sm:text-sm min-w-[70px]"
                          >
                            Complete
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-lg sm:text-xl">Complete Consultation</DialogTitle>
                            <DialogDescription className="text-sm">
                              Add consultation notes and prescriptions for {appointment.patientName}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="problem" className="text-sm sm:text-base">
                                Patient's Problem
                              </Label>
                              <Input value={appointment.problem} disabled className="text-sm" />
                            </div>
                            <div>
                              <Label htmlFor="advice" className="text-sm sm:text-base">
                                Doctor's Advice *
                              </Label>
                              <Textarea
                                id="advice"
                                placeholder="Enter your medical advice and recommendations..."
                                value={advice}
                                onChange={(e) => setAdvice(e.target.value)}
                                rows={4}
                                className="text-sm resize-none"
                              />
                            </div>
                            <div>
                              <Label htmlFor="medicines" className="text-sm sm:text-base">
                                Prescribed Medicines
                              </Label>
                              <Textarea
                                id="medicines"
                                placeholder="Enter medicines (one per line)&#10;e.g., Paracetamol 500mg - Take twice daily&#10;Vitamin C tablets - Once daily"
                                value={medicines}
                                onChange={(e) => setMedicines(e.target.value)}
                                rows={4}
                                className="text-sm resize-none"
                              />
                            </div>
                            <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-2">
                              <Button
                                variant="outline"
                                onClick={() => setIsConsultationOpen(false)}
                                className="w-full sm:w-auto h-10 sm:h-9"
                              >
                                Cancel
                              </Button>
                              <Button
                                onClick={handleCompleteConsultation}
                                disabled={!advice.trim()}
                                className="bg-green-600 hover:bg-green-700 w-full sm:w-auto h-10 sm:h-9"
                              >
                                Complete Consultation
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}

                    {appointment.status === "completed" && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 bg-transparent">
                            <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-[95vw] sm:max-w-lg max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-lg sm:text-xl">Consultation Details</DialogTitle>
                            <DialogDescription className="text-sm">
                              Medical record for {appointment.patientName}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label className="text-sm sm:text-base">Problem</Label>
                              <p className="text-xs sm:text-sm text-gray-600">{appointment.problem}</p>
                            </div>
                            {appointment.advice && (
                              <div>
                                <Label className="text-sm sm:text-base">Doctor's Advice</Label>
                                <p className="text-xs sm:text-sm text-gray-600">{appointment.advice}</p>
                              </div>
                            )}
                            {appointment.medicines && appointment.medicines.length > 0 && (
                              <div>
                                <Label className="flex items-center gap-1 text-sm sm:text-base">
                                  <Pill className="w-3 h-3 sm:w-4 sm:h-4" />
                                  Prescribed Medicines
                                </Label>
                                <ul className="text-xs sm:text-sm text-gray-600 list-disc list-inside space-y-1">
                                  {appointment.medicines.map((medicine, index) => (
                                    <li key={index}>{medicine}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            <div>
                              <Label className="text-sm sm:text-base">Payment Information</Label>
                              <p className="text-xs sm:text-sm text-gray-600">
                                Consultation Fee: ₹{appointment.consultationFee}
                              </p>
                              {appointment.paymentId && (
                                <p className="text-xs sm:text-sm text-green-600">Payment ID: {appointment.paymentId}</p>
                              )}
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Scheduled</p>
                <p className="text-xl sm:text-2xl font-bold text-blue-600">
                  {appointments.filter((apt) => apt.status === "scheduled").length}
                </p>
              </div>
              <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 shrink-0 ml-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Active</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600">
                  {appointments.filter((apt) => apt.status === "active").length}
                </p>
              </div>
              <Timer className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 shrink-0 ml-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Completed</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-600">
                  {appointments.filter((apt) => apt.status === "completed").length}
                </p>
              </div>
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-gray-600 shrink-0 ml-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Payment Pending</p>
                <p className="text-xl sm:text-2xl font-bold text-orange-600">
                  {appointments.filter((apt) => apt.status === "payment_pending").length}
                </p>
              </div>
              <CreditCard className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 shrink-0 ml-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Expired</p>
                <p className="text-xl sm:text-2xl font-bold text-red-600">
                  {appointments.filter((apt) => apt.status === "expired").length}
                </p>
              </div>
              <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 shrink-0 ml-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
