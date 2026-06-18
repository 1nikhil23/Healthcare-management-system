"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Calendar,
  Clock,
  User,
  FileText,
  Bell,
  LogOut,
  Heart,
  Stethoscope,
  CheckCircle,
  AlertCircle,
  Pill,
} from "lucide-react"

interface PatientDashboardProps {
  onLogout: () => void
}

interface Appointment {
  id: string
  doctorName: string
  date: string
  time: string
  status: "scheduled" | "active" | "completed" | "expired"
  tokenNumber: string
  problem?: string
  advice?: string
  medicines?: string[]
}

interface Doctor {
  id: string
  name: string
  specialization: string
  available: boolean
  nextSlot?: string
}

export function PatientDashboard({ onLogout }: PatientDashboardProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "1",
      doctorName: "Dr. Sarah Johnson",
      date: "2024-01-15",
      time: "08:30",
      status: "completed",
      tokenNumber: "T001",
      problem: "Fever and headache",
      advice: "Take rest and drink plenty of fluids",
      medicines: ["Paracetamol 500mg", "Vitamin C tablets"],
    },
  ])

  const [doctors] = useState<Doctor[]>([
    { id: "1", name: "Dr. Sarah Johnson", specialization: "General Medicine", available: true, nextSlot: "08:00" },
    { id: "2", name: "Dr. Michael Chen", specialization: "Cardiology", available: false, nextSlot: "16:30" },
    { id: "3", name: "Dr. Emily Davis", specialization: "Pediatrics", available: true, nextSlot: "08:15" },
  ])

  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("")
  const [problem, setProblem] = useState("")
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  // Check if current time is within appointment hours
  const isAppointmentHours = () => {
    const hour = currentTime.getHours()
    return (hour >= 6 && hour < 9) || (hour >= 16 && hour < 18)
  }

  // Generate available time slots
  const getAvailableSlots = () => {
    const slots = []
    // Morning slots (6-9 AM)
    for (let hour = 6; hour < 9; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
        slots.push(timeString)
      }
    }
    // Evening slots (4-6 PM)
    for (let hour = 16; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
        slots.push(timeString)
      }
    }
    return slots
  }

  const handleBookAppointment = () => {
    if (selectedDoctor && selectedTimeSlot && problem) {
      const newAppointment: Appointment = {
        id: Date.now().toString(),
        doctorName: doctors.find((d) => d.id === selectedDoctor)?.name || "",
        date: new Date().toISOString().split("T")[0],
        time: selectedTimeSlot,
        status: "scheduled",
        tokenNumber: `T${(appointments.length + 1).toString().padStart(3, "0")}`,
        problem,
      }
      setAppointments([...appointments, newAppointment])
      setIsBookingOpen(false)
      setSelectedDoctor("")
      setSelectedTimeSlot("")
      setProblem("")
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
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Clock className="w-4 h-4" />
      case "active":
        return <CheckCircle className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "expired":
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-br from-blue-400/15 to-purple-400/15 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-400/15 to-pink-400/15 rounded-full blur-2xl sm:blur-3xl animate-pulse delay-1000"></div>
      </div>

      <header className="bg-white/95 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Patient Portal</h1>
                <p className="text-sm text-gray-600 hidden sm:block">Welcome back, John Doe</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600 hidden sm:block">{currentTime.toLocaleTimeString()}</div>
              <Button
                variant="outline"
                onClick={onLogout}
                className="flex items-center gap-2 bg-transparent px-4 h-10 min-w-[44px]"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        {!isAppointmentHours() && (
          <Alert className="mb-6 border-amber-200 bg-amber-50/95 backdrop-blur-sm animate-in fade-in-0 slide-in-from-top-2">
            <Bell className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <span className="block sm:hidden">Booking: 6-9 AM & 4-6 PM</span>
              <span className="hidden sm:block">
                Appointment booking is available during: 6:00 AM - 9:00 AM and 4:00 PM - 6:00 PM
              </span>
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="appointments" className="space-y-6">
          <div className="relative">
            <TabsList className="w-full bg-white/90 backdrop-blur-sm border shadow-sm p-1">
              <div className="flex w-full overflow-x-auto scrollbar-hide gap-1">
                <TabsTrigger
                  value="appointments"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white whitespace-nowrap px-4 py-2 text-sm min-w-[100px] flex-shrink-0"
                >
                  Appointments
                </TabsTrigger>
                <TabsTrigger
                  value="book"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white whitespace-nowrap px-4 py-2 text-sm min-w-[80px] flex-shrink-0"
                >
                  Book
                </TabsTrigger>
                <TabsTrigger
                  value="doctors"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white whitespace-nowrap px-4 py-2 text-sm min-w-[80px] flex-shrink-0"
                >
                  Doctors
                </TabsTrigger>
                <TabsTrigger
                  value="records"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white whitespace-nowrap px-4 py-2 text-sm min-w-[80px] flex-shrink-0"
                >
                  Records
                </TabsTrigger>
              </div>
            </TabsList>
          </div>

          <TabsContent
            value="appointments"
            className="space-y-4 sm:space-y-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-500"
          >
            <div className="grid gap-4 sm:gap-6">
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    My Appointments
                  </CardTitle>
                  <CardDescription className="text-sm">View and track your appointment history</CardDescription>
                </CardHeader>
                <CardContent className="px-4 sm:px-6">
                  <div className="space-y-3 sm:space-y-4">
                    {appointments.map((appointment, index) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-3 sm:p-4 border rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99] animate-in fade-in-0 slide-in-from-left-2"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                            <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-sm sm:text-base truncate">{appointment.doctorName}</h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                              {appointment.date} at {appointment.time}
                            </p>
                            <p className="text-xs text-gray-500">Token: {appointment.tokenNumber}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 ml-2">
                          <Badge className={`${getStatusColor(appointment.status)} flex items-center gap-1 text-xs`}>
                            {getStatusIcon(appointment.status)}
                            <span className="hidden sm:inline">
                              {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                            </span>
                            <span className="sm:hidden">{appointment.status.charAt(0).toUpperCase()}</span>
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent
            value="book"
            className="space-y-4 sm:space-y-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-500"
          >
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                  Book New Appointment
                </CardTitle>
                <CardDescription className="text-sm">Schedule your appointment with available doctors</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="doctor" className="text-sm sm:text-base">
                      Select Doctor
                    </Label>
                    <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                      <SelectTrigger className="h-11 sm:h-12">
                        <SelectValue placeholder="Choose a doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors
                          .filter((d) => d.available)
                          .map((doctor) => (
                            <SelectItem key={doctor.id} value={doctor.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{doctor.name}</span>
                                <span className="text-xs text-gray-500">{doctor.specialization}</span>
                              </div>
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-sm sm:text-base">
                      Select Time Slot
                    </Label>
                    <Select
                      value={selectedTimeSlot}
                      onValueChange={setSelectedTimeSlot}
                      disabled={!isAppointmentHours()}
                    >
                      <SelectTrigger className="h-11 sm:h-12">
                        <SelectValue placeholder="Choose time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {getAvailableSlots().map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="problem" className="text-sm sm:text-base">
                    Describe Your Problem
                  </Label>
                  <Textarea
                    id="problem"
                    placeholder="Please describe your symptoms or health concern..."
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    rows={3}
                    className="text-base resize-none"
                  />
                </div>

                <Button
                  onClick={handleBookAppointment}
                  disabled={!selectedDoctor || !selectedTimeSlot || !problem || !isAppointmentHours()}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-12 sm:h-14 text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
                >
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent
            value="doctors"
            className="space-y-4 sm:space-y-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-500"
          >
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  Available Doctors
                </CardTitle>
                <CardDescription className="text-sm">View doctor availability and specializations</CardDescription>
              </CardHeader>
              <CardContent className="px-4 sm:px-6">
                <div className="grid gap-3 sm:gap-4">
                  {doctors.map((doctor, index) => (
                    <div
                      key={doctor.id}
                      className="flex items-center justify-between p-3 sm:p-4 border rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-[1.01] animate-in fade-in-0 slide-in-from-right-2"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                          <User className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-sm sm:text-base truncate">{doctor.name}</h3>
                          <p className="text-xs sm:text-sm text-gray-600 truncate">{doctor.specialization}</p>
                          {doctor.nextSlot && <p className="text-xs text-gray-500">Next: {doctor.nextSlot}</p>}
                        </div>
                      </div>
                      <div className="shrink-0 ml-2">
                        <Badge
                          className={`text-xs ${doctor.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                        >
                          <span className="hidden sm:inline">{doctor.available ? "Available" : "Busy"}</span>
                          <span className="sm:hidden">{doctor.available ? "✓" : "✗"}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent
            value="records"
            className="space-y-4 sm:space-y-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-500"
          >
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  Medical Records
                </CardTitle>
                <CardDescription className="text-sm">Your consultation history and prescriptions</CardDescription>
              </CardHeader>
              <CardContent className="px-4 sm:px-6">
                <div className="space-y-3 sm:space-y-4">
                  {appointments
                    .filter((apt) => apt.status === "completed")
                    .map((appointment, index) => (
                      <div
                        key={appointment.id}
                        className="border rounded-lg p-3 sm:p-4 space-y-3 hover:bg-gray-50 transition-all duration-200 animate-in fade-in-0 slide-in-from-bottom-2"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm sm:text-base truncate">{appointment.doctorName}</h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                              {appointment.date} at {appointment.time}
                            </p>
                          </div>
                          <Badge className="bg-gray-100 text-gray-800 text-xs self-start">Completed</Badge>
                        </div>

                        {appointment.problem && (
                          <div>
                            <h4 className="font-medium text-xs sm:text-sm text-gray-700">Problem:</h4>
                            <p className="text-xs sm:text-sm text-gray-600">{appointment.problem}</p>
                          </div>
                        )}

                        {appointment.advice && (
                          <div>
                            <h4 className="font-medium text-xs sm:text-sm text-gray-700">Doctor's Advice:</h4>
                            <p className="text-xs sm:text-sm text-gray-600">{appointment.advice}</p>
                          </div>
                        )}

                        {appointment.medicines && appointment.medicines.length > 0 && (
                          <div>
                            <h4 className="font-medium text-xs sm:text-sm text-gray-700 flex items-center gap-1">
                              <Pill className="w-3 h-3 sm:w-4 sm:h-4" />
                              Prescribed Medicines:
                            </h4>
                            <ul className="text-xs sm:text-sm text-gray-600 list-disc list-inside space-y-1">
                              {appointment.medicines.map((medicine, index) => (
                                <li key={index}>{medicine}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
