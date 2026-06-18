"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Stethoscope, Shield, User, Lock, Heart, ArrowLeft } from "lucide-react"

interface LoginFormProps {
  onLogin: (role: "doctor" | "receptionist" | "patient") => void
  onShowRegister?: () => void
  onBackToLanding?: () => void
  selectedDoctor?: string | null
}

export function LoginForm({ onLogin, onShowRegister, onBackToLanding, selectedDoctor }: LoginFormProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"doctor" | "receptionist" | "patient">(selectedDoctor ? "patient" : "doctor")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (username && password) {
      onLogin(role)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden flex items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -right-10 sm:-top-40 sm:-right-40 w-20 h-20 sm:w-80 sm:h-80 bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-full blur-xl sm:blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-10 -left-10 sm:-bottom-40 sm:-left-40 w-20 h-20 sm:w-80 sm:h-80 bg-gradient-to-br from-green-600/20 to-green-400/20 rounded-full blur-xl sm:blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-96 sm:h-96 bg-gradient-to-br from-green-400/10 to-green-600/10 rounded-full blur-xl sm:blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="w-full max-w-xs sm:max-w-sm mx-auto space-y-4 sm:space-y-6 relative z-10 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
        <div className="text-center space-y-3 sm:space-y-4">
          {onBackToLanding && (
            <div className="flex justify-start mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBackToLanding}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>
          )}

          <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-all duration-500 animate-in zoom-in-0 delay-200 hover:rotate-3 animate-pulse-glow">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-white animate-pulse" />
          </div>
          <div className="animate-in fade-in-0 slide-in-from-top-2 delay-300">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent animate-in slide-in-from-left-2 delay-400">
              HealthCare Plus
            </h1>
            <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base animate-in slide-in-from-right-2 delay-500">
              {selectedDoctor ? "Book your appointment" : "Professional medical management"}
            </p>
          </div>
        </div>

        <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-lg animate-in fade-in-0 slide-in-from-bottom-4 delay-400 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.01] sm:hover:scale-[1.02] hover:-translate-y-0.5 sm:hover:-translate-y-1 border-green-100">
          <CardHeader className="space-y-1 sm:space-y-2 pb-4 sm:pb-6 px-4 sm:px-6 pt-4 sm:pt-6">
            <CardTitle className="text-xl sm:text-2xl text-center animate-in fade-in-0 delay-600 text-gray-800">
              Sign In
            </CardTitle>
            <CardDescription className="text-center text-sm animate-in fade-in-0 delay-700 text-gray-600">
              {selectedDoctor ? "Sign in to book your appointment" : "Enter your credentials to access the system"}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {!selectedDoctor && (
                <div className="space-y-1.5 sm:space-y-2 animate-in slide-in-from-left-2 delay-800">
                  <Label htmlFor="role" className="text-sm sm:text-base font-medium text-gray-700">
                    Role
                  </Label>
                  <Select value={role} onValueChange={(value: "doctor" | "receptionist" | "patient") => setRole(value)}>
                    <SelectTrigger className="h-10 sm:h-12 text-sm sm:text-base border-2 focus:border-green-500 transition-all duration-300 hover:border-green-300 border-green-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="doctor">
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-3 h-3 sm:w-4 sm:h-4" />
                          Doctor
                        </div>
                      </SelectItem>
                      <SelectItem value="receptionist">
                        <div className="flex items-center gap-2">
                          <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
                          Receptionist
                        </div>
                      </SelectItem>
                      <SelectItem value="patient">
                        <div className="flex items-center gap-2">
                          <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                          Patient
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-1.5 sm:space-y-2 animate-in slide-in-from-left-2 delay-900">
                <Label htmlFor="username" className="text-sm sm:text-base font-medium text-gray-700">
                  {role === "patient" ? "Email" : "Username"}
                </Label>
                <div className="relative group">
                  <User className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-green-500 group-focus-within:text-green-600 transition-colors duration-300" />
                  <Input
                    id="username"
                    type={role === "patient" ? "email" : "text"}
                    placeholder={role === "patient" ? "Enter your email" : "Enter your username"}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-8 sm:pl-10 h-10 sm:h-12 text-sm sm:text-base border-2 focus:border-green-500 transition-all duration-300 hover:border-green-300 border-green-200"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2 animate-in slide-in-from-left-2 delay-1000">
                <Label htmlFor="password" className="text-sm sm:text-base font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative group">
                  <Lock className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-green-500 group-focus-within:text-green-600 transition-colors duration-300" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-8 sm:pl-10 h-10 sm:h-12 text-sm sm:text-base border-2 focus:border-green-500 transition-all duration-300 hover:border-green-300 border-green-200"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 sm:py-4 h-11 sm:h-14 rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-[1.01] sm:hover:scale-[1.02] active:scale-[0.98] text-base sm:text-lg shadow-lg hover:shadow-xl animate-in slide-in-from-bottom-2 delay-1100 hover:-translate-y-0.5 group"
              >
                <span className="flex items-center justify-center gap-2">
                  Sign In
                  <div className="w-0 h-0 border-l-2 border-l-transparent border-r-2 border-r-transparent border-b-2 border-b-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1"></div>
                </span>
              </Button>

              {onShowRegister && (
                <div className="text-center animate-in fade-in-0 delay-1200">
                  <p className="text-sm text-gray-600">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      onClick={onShowRegister}
                      className="text-green-600 hover:text-green-700 font-semibold hover:underline transition-colors duration-300"
                    >
                      Create it here
                    </button>
                  </p>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        <div className="text-center text-xs sm:text-sm text-gray-500 animate-in fade-in-0 delay-1200 space-y-0.5 sm:space-y-1 px-2">
          <p>Secure healthcare management system</p>
          <p>© 2024 HealthCare Plus. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
