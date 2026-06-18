"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Stethoscope,
  Brain,
  Eye,
  Bone,
  Activity,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  Users,
  Award,
  ChevronRight,
} from "lucide-react"

interface Doctor {
  id: string
  name: string
  specialty: string
  education: string
  experience: string
  research: string
  thoughts: string
  image: string
  rating: number
  patients: number
  awards: string[]
}

const doctors: Doctor[] = [
  {
    id: "dr-smith",
    name: "Dr. Sarah Smith",
    specialty: "Cardiologist",
    education: "Harvard Medical School, MD",
    experience: "15+ years",
    research: "Pioneering research in minimally invasive cardiac procedures and heart disease prevention",
    thoughts:
      "Every heartbeat matters. My mission is to ensure each patient receives personalized cardiac care that extends and enhances their quality of life.",
    image: "/professional-female-cardiologist-doctor.jpg",
    rating: 4.9,
    patients: 2500,
    awards: ["Best Cardiologist 2023", "Medical Excellence Award", "Research Innovation Prize"],
  },
  {
    id: "dr-johnson",
    name: "Dr. Michael Johnson",
    specialty: "Neurologist",
    education: "Johns Hopkins University, MD, PhD",
    experience: "12+ years",
    research: "Advanced studies in neurodegenerative diseases and brain imaging technologies",
    thoughts:
      "The brain is our most complex organ. I'm dedicated to unlocking its mysteries to provide hope and healing for neurological conditions.",
    image: "/professional-male-neurologist-doctor.jpg",
    rating: 4.8,
    patients: 1800,
    awards: ["Neurology Excellence Award", "Research Publication Honor", "Patient Care Recognition"],
  },
  {
    id: "dr-williams",
    name: "Dr. Emily Williams",
    specialty: "Pediatrician",
    education: "Stanford Medical School, MD",
    experience: "10+ years",
    research: "Child development and preventive pediatric care methodologies",
    thoughts:
      "Children are our future. I believe in creating a comfortable, caring environment where young patients feel safe and families feel supported.",
    image: "/professional-female-pediatrician-doctor.jpg",
    rating: 4.9,
    patients: 3200,
    awards: ["Pediatric Care Excellence", "Family Choice Award", "Community Service Recognition"],
  },
]

const specialties = [
  { icon: Heart, name: "Cardiology", description: "Heart and cardiovascular care" },
  { icon: Brain, name: "Neurology", description: "Brain and nervous system" },
  { icon: Eye, name: "Ophthalmology", description: "Eye and vision care" },
  { icon: Bone, name: "Orthopedics", description: "Bone and joint treatment" },
  { icon: Stethoscope, name: "General Medicine", description: "Primary healthcare" },
  { icon: Activity, name: "Emergency Care", description: "24/7 urgent medical care" },
]

interface LandingPageProps {
  onShowLogin: (role?: "doctor" | "receptionist" | "patient", doctorId?: string) => void
}

export function LandingPage({ onShowLogin }: LandingPageProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)

  const handleBookAppointment = (doctorId: string) => {
    onShowLogin("patient", doctorId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 animate-gradient-shift">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-green-200 shadow-lg animate-slide-down">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 animate-fade-in-left">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center animate-bounce-gentle shadow-lg">
              <Heart className="w-7 h-7 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                HealthCare Plus
              </h1>
              <p className="text-xs text-gray-600 animate-fade-in">Excellence in Medical Care</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6 animate-fade-in-right">
            <a
              href="#doctors"
              className="text-gray-700 hover:text-green-600 transition-all duration-300 hover:scale-105"
            >
              Doctors
            </a>
            <a
              href="#specialties"
              className="text-gray-700 hover:text-emerald-600 transition-all duration-300 hover:scale-105"
            >
              Specialties
            </a>
            <a href="#about" className="text-gray-700 hover:text-teal-600 transition-all duration-300 hover:scale-105">
              About
            </a>
            <Button
              onClick={() => onShowLogin()}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Staff Login
            </Button>
          </nav>
        </div>
      </header>

      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-100/30 via-emerald-100/30 to-teal-100/30 animate-gradient-shift"></div>
        <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-green-300 to-emerald-400 rounded-full opacity-20 animate-float-slow"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-gradient-to-br from-emerald-300 to-teal-400 rounded-full opacity-20 animate-float-reverse"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-gradient-to-br from-teal-300 to-green-400 rounded-full opacity-20 animate-bounce-gentle shadow-lg"></div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-scale-in mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-rainbow shadow-2xl">
                <Stethoscope className="w-12 h-12 text-white animate-wiggle" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 text-balance animate-fade-in-up">
              Your Health, Our{" "}
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent animate-gradient-text">
                Priority
              </span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 text-pretty max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              Experience world-class healthcare with our team of expert doctors, cutting-edge technology, and
              personalized patient care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl animate-bounce-gentle"
                onClick={() => onShowLogin("patient")}
              >
                Book Appointment
                <ChevronRight className="w-5 h-5 ml-2 animate-pulse" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-green-400 text-green-600 hover:bg-green-50 text-lg px-8 py-4 bg-white/80 backdrop-blur-sm transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={() => document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" })}
              >
                Meet Our Doctors
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-white via-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center animate-fade-in-up group hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2 animate-count-up">
                50+
              </div>
              <div className="text-gray-700 group-hover:text-green-600 transition-colors">Expert Doctors</div>
            </div>
            <div className="text-center animate-fade-in-up animation-delay-100 group hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent mb-2 animate-count-up">
                10K+
              </div>
              <div className="text-gray-700 group-hover:text-emerald-600 transition-colors">Happy Patients</div>
            </div>
            <div className="text-center animate-fade-in-up animation-delay-200 group hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-500 to-green-500 bg-clip-text text-transparent mb-2 animate-count-up">
                15+
              </div>
              <div className="text-gray-700 group-hover:text-teal-600 transition-colors">Years Experience</div>
            </div>
            <div className="text-center animate-fade-in-up animation-delay-300 group hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2 animate-count-up">
                24/7
              </div>
              <div className="text-gray-700 group-hover:text-green-600 transition-colors">Emergency Care</div>
            </div>
          </div>
        </div>
      </section>

      <section id="doctors" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Meet Our Expert Doctors</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto text-pretty">
              Our team of highly qualified medical professionals is dedicated to providing exceptional healthcare
              services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <Card
                key={doctor.id}
                className={`group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm border-2 border-green-200 hover:border-green-300 animate-fade-in-up`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className="relative mx-auto mb-4 animate-scale-in">
                    <img
                      src={doctor.image || "/placeholder.svg"}
                      alt={doctor.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-green-300 group-hover:border-green-400 transition-all duration-300 group-hover:scale-105"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full p-2 animate-bounce-gentle">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                  </div>
                  <CardTitle className="text-xl text-gray-800 group-hover:text-green-700 transition-colors">
                    {doctor.name}
                  </CardTitle>
                  <CardDescription className="text-green-600 font-semibold">{doctor.specialty}</CardDescription>

                  <div className="flex items-center justify-center gap-4 mt-2 text-sm text-gray-700">
                    <div className="flex items-center gap-1 animate-fade-in">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 animate-twinkle" />
                      <span>{doctor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 animate-fade-in animation-delay-100">
                      <Users className="w-4 h-4 text-green-500" />
                      <span>{doctor.patients}+ patients</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Education</h4>
                    <p className="text-sm text-gray-700">{doctor.education}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Experience</h4>
                    <p className="text-sm text-gray-700">{doctor.experience}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Research Focus</h4>
                    <p className="text-sm text-gray-700 text-pretty">{doctor.research}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Philosophy</h4>
                    <p className="text-sm text-gray-700 italic text-pretty">"{doctor.thoughts}"</p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {doctor.awards.slice(0, 2).map((award, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs bg-green-100 text-green-700">
                        <Award className="w-3 h-3 mr-1" />
                        {award}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 mt-4 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                    onClick={() => handleBookAppointment(doctor.id)}
                  >
                    Book Appointment
                    <ChevronRight className="w-4 h-4 ml-2 animate-pulse" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="specialties" className="py-20 bg-gradient-to-r from-white via-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Medical Specialties</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto text-pretty">
              Comprehensive healthcare services across multiple medical specialties with state-of-the-art facilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialties.map((specialty, index) => (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 hover:border-green-300 bg-gradient-to-br from-white via-green-50 to-emerald-50 animate-fade-in-up hover:scale-105`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-125 transition-all duration-300 shadow-lg animate-pulse-rainbow">
                    <specialty.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-green-700 transition-colors">
                    {specialty.name}
                  </h3>
                  <p className="text-gray-700">{specialty.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 animate-fade-in-up">
              About HealthCare Plus
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-pretty animate-fade-in-up animation-delay-200">
              For over 15 years, HealthCare Plus has been at the forefront of medical excellence, providing
              compassionate care and innovative treatments. Our state-of-the-art facility combines cutting-edge
              technology with a patient-centered approach to deliver the highest quality healthcare services.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center animate-fade-in-up animation-delay-300 group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-gentle shadow-lg">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-green-700 transition-colors">
                  Patient-Centered Care
                </h3>
                <p className="text-gray-700">
                  Every decision we make is focused on improving patient outcomes and experiences.
                </p>
              </div>
              <div className="text-center animate-fade-in-up animation-delay-400 group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-gentle shadow-lg">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-emerald-700 transition-colors">
                  Medical Excellence
                </h3>
                <p className="text-gray-700">
                  Our doctors are leaders in their fields with continuous education and research.
                </p>
              </div>
              <div className="text-center animate-fade-in-up animation-delay-500 group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-gentle shadow-lg">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-teal-700 transition-colors">
                  24/7 Availability
                </h3>
                <p className="text-gray-700">
                  Round-the-clock emergency services and appointment scheduling for your convenience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-gray-700 via-gray-800 to-gray-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">HealthCare Plus</h3>
                  <p className="text-sm text-gray-300">Excellence in Medical Care</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                Providing world-class healthcare services with compassion, innovation, and excellence since 2008.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>123 Medical Center Drive, Healthcare City, HC 12345</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@healthcareplus.com</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <a href="#doctors" className="block hover:text-green-400 transition-colors">
                  Our Doctors
                </a>
                <a href="#specialties" className="block hover:text-green-400 transition-colors">
                  Medical Specialties
                </a>
                <a href="#about" className="block hover:text-green-400 transition-colors">
                  About Us
                </a>
                <button
                  onClick={() => onShowLogin("patient")}
                  className="block hover:text-green-400 transition-colors text-left"
                >
                  Book Appointment
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Office Hours</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Morning: 6:00 AM - 9:00 AM</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Evening: 4:00 PM - 6:00 PM</span>
                </div>
                <div className="text-green-400 font-semibold">Emergency: 24/7 Available</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm text-gray-300">
            <p>&copy; 2024 HealthCare Plus. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
