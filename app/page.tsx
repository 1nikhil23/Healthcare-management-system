"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { LoginForm } from "@/components/login-form"
import { Dashboard } from "@/components/dashboard"
import { PatientDashboard } from "@/components/patient-dashboard"
import { RegisterForm } from "@/components/register-form"

export default function HomePage() {
  const [currentView, setCurrentView] = useState<"landing" | "login" | "register" | "dashboard">("landing")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userRole, setUserRole] = useState<"doctor" | "receptionist" | "patient">("doctor")
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null)

  const handleShowLogin = (role?: "doctor" | "receptionist" | "patient", doctorId?: string) => {
    if (doctorId) {
      setSelectedDoctor(doctorId)
    }
    setCurrentView("login")
  }

  const handleShowRegister = () => {
    setCurrentView("register")
  }

  const handleBackToLanding = () => {
    setCurrentView("landing")
    setSelectedDoctor(null)
  }

  const handleLogin = (role: "doctor" | "receptionist" | "patient") => {
    setUserRole(role)
    setIsAuthenticated(true)
    setCurrentView("dashboard")
  }

  const handleRegister = (role: "doctor" | "receptionist" | "patient") => {
    setUserRole(role)
    setIsAuthenticated(true)
    setCurrentView("dashboard")
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentView("landing")
    setSelectedDoctor(null)
  }

  if (currentView === "landing") {
    return <LandingPage onShowLogin={handleShowLogin} />
  }

  if (currentView === "register") {
    return (
      <RegisterForm
        onRegister={handleRegister}
        onBackToLogin={() => setCurrentView("login")}
        onBackToLanding={handleBackToLanding}
      />
    )
  }

  if (currentView === "login") {
    return (
      <LoginForm
        onLogin={handleLogin}
        onShowRegister={handleShowRegister}
        onBackToLanding={handleBackToLanding}
        selectedDoctor={selectedDoctor}
      />
    )
  }

  if (isAuthenticated) {
    if (userRole === "patient") {
      return <PatientDashboard onLogout={handleLogout} selectedDoctor={selectedDoctor} />
    }
    return <Dashboard userRole={userRole} onLogout={handleLogout} />
  }

  return <LandingPage onShowLogin={handleShowLogin} />
}
