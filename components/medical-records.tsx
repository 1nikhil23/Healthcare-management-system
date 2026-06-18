"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search, Plus, FileText, Calendar, User, Stethoscope, Pill } from "lucide-react"

interface MedicalRecordsProps {
  userRole: "doctor" | "receptionist"
}

export function MedicalRecords({ userRole }: MedicalRecordsProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState("all")

  const medicalRecords = [
    {
      id: "MR001",
      patientId: "P001",
      patientName: "John Doe",
      doctorName: "Dr. Sarah Smith",
      date: "2024-01-15",
      type: "Consultation",
      diagnosis: "Hypertension",
      symptoms: "Headache, dizziness, chest pain",
      treatment: "Prescribed ACE inhibitors, lifestyle changes",
      prescription: "Lisinopril 10mg daily, Amlodipine 5mg daily",
      followUp: "2024-02-15",
      status: "Active",
    },
    {
      id: "MR002",
      patientId: "P002",
      patientName: "Jane Smith",
      doctorName: "Dr. Emily Brown",
      date: "2024-01-20",
      type: "Follow-up",
      diagnosis: "Asthma",
      symptoms: "Shortness of breath, wheezing",
      treatment: "Inhaler therapy, allergy management",
      prescription: "Albuterol inhaler, Fluticasone nasal spray",
      followUp: "2024-03-20",
      status: "Active",
    },
    {
      id: "MR003",
      patientId: "P003",
      patientName: "Mike Wilson",
      doctorName: "Dr. Sarah Smith",
      date: "2024-01-10",
      type: "Emergency",
      diagnosis: "Chest Pain",
      symptoms: "Severe chest pain, sweating, nausea",
      treatment: "ECG, blood tests, cardiac monitoring",
      prescription: "Aspirin 81mg daily, Metoprolol 50mg twice daily",
      followUp: "2024-01-17",
      status: "Completed",
    },
  ]

  const patients = [
    { id: "P001", name: "John Doe" },
    { id: "P002", name: "Jane Smith" },
    { id: "P003", name: "Mike Wilson" },
  ]

  const filteredRecords = medicalRecords.filter((record) => {
    const matchesSearch =
      record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPatient = selectedPatient === "all" || record.patientId === selectedPatient
    return matchesSearch && matchesPatient
  })

  const RecordForm = ({ record, onClose }: { record?: any; onClose: () => void }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="patientId">Patient</Label>
          <Select defaultValue={record?.patientId}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {patients.map((patient) => (
                <SelectItem key={patient.id} value={patient.id}>
                  {patient.name} ({patient.id})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Visit Type</Label>
          <Select defaultValue={record?.type}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Consultation">Consultation</SelectItem>
              <SelectItem value="Follow-up">Follow-up</SelectItem>
              <SelectItem value="Emergency">Emergency</SelectItem>
              <SelectItem value="Routine Check">Routine Check</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="symptoms">Symptoms</Label>
        <Textarea id="symptoms" defaultValue={record?.symptoms} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="diagnosis">Diagnosis</Label>
        <Input id="diagnosis" defaultValue={record?.diagnosis} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="treatment">Treatment</Label>
        <Textarea id="treatment" defaultValue={record?.treatment} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="prescription">Prescription</Label>
        <Textarea id="prescription" defaultValue={record?.prescription} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="followUp">Follow-up Date</Label>
        <Input id="followUp" type="date" defaultValue={record?.followUp} />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={onClose}>Save Record</Button>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Medical Records</h2>
          <p className="text-muted-foreground">Patient medical history and treatment records</p>
        </div>
        {userRole === "doctor" && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Record
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add Medical Record</DialogTitle>
                <DialogDescription>Create a new medical record for patient visit</DialogDescription>
              </DialogHeader>
              <RecordForm onClose={() => setIsAddDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient name, diagnosis, or record ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                {patients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {/* Records */}
      <div className="space-y-4">
        {filteredRecords.map((record) => (
          <Card key={record.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <FileText className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{record.patientName}</CardTitle>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {record.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Stethoscope className="w-3 h-3" />
                        {record.doctorName}
                      </span>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{record.type}</Badge>
                  <Badge variant={record.status === "Active" ? "default" : "secondary"}>{record.status}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                <AccordionItem value="details">
                  <AccordionTrigger>View Details</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium flex items-center gap-1">
                            <User className="w-3 h-3" />
                            Patient ID
                          </Label>
                          <p className="text-sm text-muted-foreground">{record.patientId}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Record ID</Label>
                          <p className="text-sm text-muted-foreground">{record.id}</p>
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Symptoms</Label>
                        <p className="text-sm text-muted-foreground">{record.symptoms}</p>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Diagnosis</Label>
                        <p className="text-sm text-muted-foreground font-medium text-foreground">{record.diagnosis}</p>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Treatment</Label>
                        <p className="text-sm text-muted-foreground">{record.treatment}</p>
                      </div>

                      <div>
                        <Label className="text-sm font-medium flex items-center gap-1">
                          <Pill className="w-3 h-3" />
                          Prescription
                        </Label>
                        <p className="text-sm text-muted-foreground">{record.prescription}</p>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Follow-up Date</Label>
                        <p className="text-sm text-muted-foreground">{record.followUp}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No Records Found</h3>
            <p className="text-muted-foreground">No medical records match your search criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
