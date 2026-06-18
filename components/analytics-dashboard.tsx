"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Users, DollarSign, Calendar, Activity } from "lucide-react"

const patientGrowthData = [
  { month: "Jan", patients: 850, revenue: 42500 },
  { month: "Feb", patients: 920, revenue: 46000 },
  { month: "Mar", patients: 1050, revenue: 52500 },
  { month: "Apr", patients: 1180, revenue: 59000 },
  { month: "May", patients: 1234, revenue: 61700 },
]

const appointmentData = [
  { day: "Mon", appointments: 28, completed: 25 },
  { day: "Tue", appointments: 32, completed: 30 },
  { day: "Wed", appointments: 25, completed: 23 },
  { day: "Thu", appointments: 35, completed: 33 },
  { day: "Fri", appointments: 30, completed: 28 },
  { day: "Sat", appointments: 20, completed: 18 },
  { day: "Sun", appointments: 15, completed: 14 },
]

const revenueData = [
  { name: "Consultation", value: 45000, color: "#10b981" },
  { name: "Surgery", value: 25000, color: "#3b82f6" },
  { name: "Tests", value: 15000, color: "#8b5cf6" },
  { name: "Medicine", value: 8000, color: "#f59e0b" },
]

export function AnalyticsDashboard() {
  const totalRevenue = revenueData.reduce((sum, item) => sum + item.value, 0)
  const growthRate = (((1234 - 1180) / 1180) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Total Patients</p>
                <p className="text-3xl font-bold text-green-900">1,234</p>
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />+{growthRate}% growth
                </p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <Users className="w-6 h-6 text-green-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-cyan-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Monthly Revenue</p>
                <p className="text-3xl font-bold text-blue-900">₹{(totalRevenue / 1000).toFixed(0)}K</p>
                <p className="text-sm text-blue-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +12.5% from last month
                </p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <DollarSign className="w-6 h-6 text-blue-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-violet-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">Today's Appointments</p>
                <p className="text-3xl font-bold text-purple-900">28</p>
                <p className="text-sm text-purple-600 flex items-center gap-1">
                  <Activity className="w-4 h-4" />
                  25 completed
                </p>
              </div>
              <div className="p-3 bg-purple-200 rounded-full">
                <Calendar className="w-6 h-6 text-purple-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700">Success Rate</p>
                <p className="text-3xl font-bold text-orange-900">94.2%</p>
                <p className="text-sm text-orange-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +2.1% improvement
                </p>
              </div>
              <div className="p-3 bg-orange-200 rounded-full">
                <Activity className="w-6 h-6 text-orange-700" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Patient Growth & Revenue
            </CardTitle>
            <CardDescription>Monthly patient registration and revenue trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={patientGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="patients"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Patients"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Revenue (₹)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Weekly Appointments
            </CardTitle>
            <CardDescription>Scheduled vs completed appointments this week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={appointmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="appointments" fill="#3b82f6" name="Scheduled" />
                <Bar dataKey="completed" fill="#10b981" name="Completed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            Revenue Breakdown
          </CardTitle>
          <CardDescription>Revenue distribution by service type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {revenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, "Revenue"]} />
              </PieChart>
            </ResponsiveContainer>

            <div className="space-y-4">
              {revenueData.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{item.value.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">{((item.value / totalRevenue) * 100).toFixed(1)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
