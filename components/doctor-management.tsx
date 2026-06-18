"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, Plus, Edit, Eye, Phone, Mail, Stethoscope, Calendar } from "lucide-react"

interface DoctorManagementProps {
  userRole: "doctor" | "receptionist"
}

export function DoctorManagement({ userRole }: DoctorManagementProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const doctors = [
    {
      id: "D001",
      name: "Dr. Sarah Smith",
      specialization: "Cardiology",
      phone: "+1 234-567-8900",
      email: "sarah.smith@hospital.com",
      experience: "15 years",
      qualification: "MD, FACC",
      schedule: "Mon-Fri 9AM-5PM",
      status: "Available",
      patientsToday: 12,
    },
    {
      id: "D002",
      name: "Dr. Michael Johnson",
      specialization: "Neurology",
      phone: "+1 234-567-8901",
      email: "michael.johnson@hospital.com",
      experience: "12 years",
      qualification: "MD, PhD",
      schedule: "Mon-Wed 10AM-6PM",
      status: "Busy",
      patientsToday: 8,
    },
    {
      id: "D003",
      name: "Dr. Emily Brown",
      specialization: "Pediatrics",
      phone: "+1 234-567-8902",
      email: "emily.brown@hospital.com",
      experience: "8 years",
      qualification: "MD, FAAP",
      schedule: "Tue-Sat 8AM-4PM",
      status: "Available",
      patientsToday: 15,
    },
  ]

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const DoctorForm = ({ doctor, onClose }: { doctor?: any; onClose: () => void }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" defaultValue={doctor?.name.split(" ")[1]} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" defaultValue={doctor?.name.split(" ")[2]} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="specialization">Specialization</Label>
          <Select defaultValue={doctor?.specialization}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Cardiology">Cardiology</SelectItem>
              <SelectItem value="Neurology">Neurology</SelectItem>
              <SelectItem value="Pediatrics">Pediatrics</SelectItem>
              <SelectItem value="Orthopedics">Orthopedics</SelectItem>
              <SelectItem value="Dermatology">Dermatology</SelectItem>
              <SelectItem value="General Medicine">General Medicine</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="experience">Experience</Label>
          <Input id="experience" defaultValue={doctor?.experience} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="qualification">Qualification</Label>
        <Input id="qualification" defaultValue={doctor?.qualification} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" defaultValue={doctor?.phone} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" defaultValue={doctor?.email} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="schedule">Schedule</Label>
        <Input id="schedule" defaultValue={doctor?.schedule} />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={onClose}>Save Doctor</Button>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Doctor Management</h2>
          <p className="text-muted-foreground">Manage doctor profiles and schedules</p>
        </div>
        {userRole === "receptionist" && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Doctor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Doctor</DialogTitle>
                <DialogDescription>Enter doctor information to create a new profile</DialogDescription>
              </DialogHeader>
              <DoctorForm onClose={() => setIsAddDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search doctors by name, specialization, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{doctor.name}</CardTitle>
                    <CardDescription>{doctor.specialization}</CardDescription>
                  </div>
                </div>
                <Badge variant={doctor.status === "Available" ? "default" : "secondary"}>{doctor.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  {doctor.phone}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  {doctor.email}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  {doctor.schedule}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <div>
                  <p className="text-sm font-medium">Today's Patients</p>
                  <p className="text-2xl font-bold text-accent">{doctor.patientsToday}</p>
                </div>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Doctor Details</DialogTitle>
                        <DialogDescription>Complete doctor information</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-sm font-medium">Full Name</Label>
                            <p className="text-sm text-muted-foreground">{doctor.name}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Doctor ID</Label>
                            <p className="text-sm text-muted-foreground">{doctor.id}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-sm font-medium">Specialization</Label>
                            <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Experience</Label>
                            <p className="text-sm text-muted-foreground">{doctor.experience}</p>
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Qualification</Label>
                          <p className="text-sm text-muted-foreground">{doctor.qualification}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Schedule</Label>
                          <p className="text-sm text-muted-foreground">{doctor.schedule}</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  {userRole === "receptionist" && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Edit Doctor</DialogTitle>
                          <DialogDescription>Update doctor information</DialogDescription>
                        </DialogHeader>
                        <DoctorForm doctor={doctor} onClose={() => {}} />
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
