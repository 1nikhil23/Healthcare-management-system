"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { PatientManagement } from "@/components/patient-management"
import { DoctorManagement } from "@/components/doctor-management"
import { MedicalRecords } from "@/components/medical-records"
import { AiAssistant } from "@/components/ai-assistant"
import { AppointmentManagement } from "@/components/appointment-management"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import {
  Users,
  UserCheck,
  FileText,
  Calendar,
  Activity,
  LogOut,
  Stethoscope,
  Shield,
  Brain,
  BarChart3,
} from "lucide-react"

interface DashboardProps {
  userRole: "doctor" | "receptionist"
  onLogout: () => void
}

export function Dashboard({ userRole, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const stats = [
    {
      title: "Total Patients",
      value: "1,234",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Doctors",
      value: "45",
      change: "+2%",
      icon: UserCheck,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Today's Appointments",
      value: "28",
      change: "+8%",
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Medical Records",
      value: "5,678",
      change: "+15%",
      icon: FileText,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 relative overflow-x-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -right-10 sm:-top-40 sm:-right-40 w-20 h-20 sm:w-80 sm:h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-xl sm:blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-10 -left-10 sm:-bottom-40 sm:-left-40 w-20 h-20 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-xl sm:blur-3xl animate-pulse delay-1000"></div>
      </div>

      <header className="border-b bg-white/95 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <Stethoscope className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent truncate">
                  HealthCare AI
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">AI-powered Medical Dashboard</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <Badge
                variant="secondary"
                className="gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-0 text-xs sm:text-sm"
              >
                {userRole === "doctor" ? <Stethoscope className="w-3 h-3" /> : <Shield className="w-3 h-3" />}
                <span className="hidden sm:inline">{userRole === "doctor" ? "Doctor" : "Receptionist"}</span>
                <span className="sm:hidden">{userRole === "doctor" ? "Dr" : "Rec"}</span>
              </Badge>
              <Button
                variant="outline"
                onClick={onLogout}
                className="gap-1 sm:gap-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-200 bg-transparent px-2 sm:px-4 h-8 sm:h-10 min-w-[36px] sm:min-w-[44px]"
              >
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline text-sm">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 relative z-10 overflow-x-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
          <div className="relative">
            <TabsList className="w-full bg-white/90 backdrop-blur-sm border shadow-sm p-0.5 sm:p-1 h-auto">
              <div className="flex w-full overflow-x-auto scrollbar-hide gap-0.5 sm:gap-1 pb-0.5">
                <TabsTrigger
                  value="overview"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white whitespace-nowrap px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm min-w-[60px] sm:min-w-[80px] flex-shrink-0 rounded-md"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="analytics"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white gap-1 sm:gap-2 whitespace-nowrap px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm min-w-[60px] sm:min-w-[90px] flex-shrink-0 rounded-md"
                >
                  <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Analytics</span>
                  <span className="sm:hidden">Stats</span>
                </TabsTrigger>
                <TabsTrigger
                  value="appointments"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white whitespace-nowrap px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm min-w-[70px] sm:min-w-[100px] flex-shrink-0 rounded-md"
                >
                  Appointments
                </TabsTrigger>
                <TabsTrigger
                  value="patients"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white whitespace-nowrap px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm min-w-[60px] sm:min-w-[80px] flex-shrink-0 rounded-md"
                >
                  Patients
                </TabsTrigger>
                <TabsTrigger
                  value="doctors"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white whitespace-nowrap px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm min-w-[60px] sm:min-w-[80px] flex-shrink-0 rounded-md"
                >
                  Doctors
                </TabsTrigger>
                <TabsTrigger
                  value="records"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white whitespace-nowrap px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm min-w-[60px] sm:min-w-[80px] flex-shrink-0 rounded-md"
                >
                  Records
                </TabsTrigger>
                <TabsTrigger
                  value="ai-assistant"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white gap-1 sm:gap-2 whitespace-nowrap px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm min-w-[50px] sm:min-w-[100px] flex-shrink-0 rounded-md"
                >
                  <Brain className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">AI Assistant</span>
                  <span className="sm:hidden">AI</span>
                </TabsTrigger>
              </div>
            </TabsList>
          </div>

          <TabsContent
            value="overview"
            className="space-y-4 sm:space-y-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-500"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg sm:hover:shadow-xl transition-all duration-300 transform hover:scale-[1.01] sm:hover:scale-[1.02] active:scale-[0.98] bg-white/95 backdrop-blur-sm border-0 shadow-md sm:shadow-lg animate-in fade-in-0 slide-in-from-bottom-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1 sm:space-y-2 flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-600 leading-tight">{stat.title}</p>
                        <p className="text-lg sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-gray-500">
                          <span className="text-green-600 font-semibold">{stat.change}</span> from last month
                        </p>
                      </div>
                      <div
                        className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${stat.bgColor} ${stat.color} shadow-sm ml-2 flex-shrink-0`}
                      >
                        <stat.icon className="w-4 h-4 sm:w-6 sm:h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-md sm:shadow-lg animate-in fade-in-0 slide-in-from-left-2 delay-300">
                <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
                  <CardTitle className="flex items-center gap-2 sm:gap-3 text-lg sm:text-xl">
                    <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg">
                      <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    Recent Activity
                  </CardTitle>
                  <CardDescription className="text-sm">Latest system activities</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4 px-4 sm:px-6">
                  {[
                    {
                      action: "New patient registered",
                      time: "2 minutes ago",
                      type: "patient",
                      color: "bg-green-100 text-green-700",
                    },
                    {
                      action: "Medical record updated",
                      time: "15 minutes ago",
                      type: "record",
                      color: "bg-blue-100 text-blue-700",
                    },
                    {
                      action: "Appointment scheduled",
                      time: "1 hour ago",
                      type: "appointment",
                      color: "bg-purple-100 text-purple-700",
                    },
                    {
                      action: "Doctor profile updated",
                      time: "2 hours ago",
                      type: "doctor",
                      color: "bg-orange-100 text-orange-700",
                    },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="space-y-0.5 sm:space-y-1 flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                      <Badge className={`text-xs border-0 ${activity.color} ml-2 shrink-0`}>{activity.type}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-md sm:shadow-lg animate-in fade-in-0 slide-in-from-right-2 delay-400">
                <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
                  <CardTitle className="flex items-center gap-2 sm:gap-3 text-lg sm:text-xl">
                    <div className="p-1.5 sm:p-2 bg-purple-100 rounded-lg">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                    </div>
                    Today's Schedule
                  </CardTitle>
                  <CardDescription className="text-sm">Upcoming appointments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4 px-4 sm:px-6">
                  {[
                    {
                      patient: "John Doe",
                      time: "09:00 AM",
                      doctor: "Dr. Smith",
                      status: "confirmed",
                      statusColor: "bg-green-100 text-green-700",
                    },
                    {
                      patient: "Jane Smith",
                      time: "10:30 AM",
                      doctor: "Dr. Johnson",
                      status: "pending",
                      statusColor: "bg-yellow-100 text-yellow-700",
                    },
                    {
                      patient: "Mike Wilson",
                      time: "02:00 PM",
                      doctor: "Dr. Brown",
                      status: "confirmed",
                      statusColor: "bg-green-100 text-green-700",
                    },
                    {
                      patient: "Sarah Davis",
                      time: "03:30 PM",
                      doctor: "Dr. Smith",
                      status: "confirmed",
                      statusColor: "bg-green-100 text-green-700",
                    },
                  ].map((appointment, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="space-y-0.5 sm:space-y-1 flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{appointment.patient}</p>
                        <p className="text-xs text-gray-500 truncate">
                          {appointment.time} - {appointment.doctor}
                        </p>
                      </div>
                      <Badge className={`border-0 ${appointment.statusColor} ml-2 shrink-0 text-xs`}>
                        {appointment.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>

          <TabsContent value="appointments">
            <AppointmentManagement userRole={userRole} />
          </TabsContent>

          <TabsContent value="patients">
            <PatientManagement userRole={userRole} />
          </TabsContent>

          <TabsContent value="doctors">
            <DoctorManagement userRole={userRole} />
          </TabsContent>

          <TabsContent value="records">
            <MedicalRecords userRole={userRole} />
          </TabsContent>

          <TabsContent value="ai-assistant">
            <AiAssistant userRole={userRole} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
