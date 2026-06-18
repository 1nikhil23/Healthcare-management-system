import { type NextRequest, NextResponse } from "next/server"

interface Appointment {
  id: string
  patientName: string
  patientId: string
  doctorName: string
  date: string
  time: string
  status: "scheduled" | "active" | "completed" | "expired"
  tokenNumber: string
  problem: string
  advice?: string
  medicines?: string[]
}

// Mock database - in real app, this would be a proper database
const appointments: Appointment[] = [
  {
    id: "1",
    patientName: "John Doe",
    patientId: "P001",
    doctorName: "Dr. Sarah Johnson",
    date: "2024-01-15",
    time: "08:30",
    status: "scheduled",
    tokenNumber: "T001",
    problem: "Fever and headache",
  },
]

export async function GET() {
  return NextResponse.json({ appointments })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { patientName, patientId, doctorName, date, time, problem } = body

    // Generate token number
    const tokenNumber = `T${(appointments.length + 1).toString().padStart(3, "0")}`

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      patientName,
      patientId,
      doctorName,
      date,
      time,
      status: "scheduled",
      tokenNumber,
      problem,
    }

    appointments.push(newAppointment)

    return NextResponse.json({
      success: true,
      appointment: newAppointment,
      message: "Appointment booked successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to book appointment" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, advice, medicines } = body

    const appointmentIndex = appointments.findIndex((apt) => apt.id === id)
    if (appointmentIndex === -1) {
      return NextResponse.json({ success: false, message: "Appointment not found" }, { status: 404 })
    }

    appointments[appointmentIndex] = {
      ...appointments[appointmentIndex],
      status,
      ...(advice && { advice }),
      ...(medicines && { medicines }),
    }

    return NextResponse.json({
      success: true,
      appointment: appointments[appointmentIndex],
      message: "Appointment updated successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update appointment" }, { status: 500 })
  }
}
