import { type NextRequest, NextResponse } from "next/server"

interface Notification {
  id: string
  type: "appointment_booked" | "appointment_started" | "appointment_completed" | "token_expired"
  title: string
  message: string
  timestamp: string
  read: boolean
  userRole: "doctor" | "receptionist" | "patient"
  appointmentId?: string
}

// Mock notifications storage
const notifications: Notification[] = []

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const userRole = searchParams.get("userRole") as "doctor" | "receptionist" | "patient"

  const userNotifications = notifications.filter((n) => n.userRole === userRole)

  return NextResponse.json({ notifications: userNotifications })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, title, message, userRole, appointmentId } = body

    const newNotification: Notification = {
      id: Date.now().toString(),
      type,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false,
      userRole,
      ...(appointmentId && { appointmentId }),
    }

    notifications.push(newNotification)

    return NextResponse.json({
      success: true,
      notification: newNotification,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to create notification" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, read } = body

    const notificationIndex = notifications.findIndex((n) => n.id === id)
    if (notificationIndex === -1) {
      return NextResponse.json({ success: false, message: "Notification not found" }, { status: 404 })
    }

    notifications[notificationIndex].read = read

    return NextResponse.json({
      success: true,
      notification: notifications[notificationIndex],
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update notification" }, { status: 500 })
  }
}
