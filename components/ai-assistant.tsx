"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Sparkles, FileText, Search, Lightbulb, TrendingUp, AlertTriangle, Loader2 } from "lucide-react"

interface AiAssistantProps {
  userRole: "doctor" | "receptionist"
}

export function AiAssistant({ userRole }: AiAssistantProps) {
  const [query, setQuery] = useState("")
  const [symptoms, setSymptoms] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)
  const [suggestions, setSuggestions] = useState<string[]>([])

  const handleSymptomAnalysis = async () => {
    if (!symptoms.trim()) return

    setIsAnalyzing(true)
    try {
      const response = await fetch("/api/ai/analyze-symptoms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms, userRole }),
      })

      const data = await response.json()
      setAnalysisResult(data.analysis)
      setSuggestions(data.suggestions || [])
    } catch (error) {
      console.error("Analysis failed:", error)
      setAnalysisResult("Analysis failed. Please try again.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const quickActions = [
    {
      title: "Drug Interaction Check",
      description: "Check for potential drug interactions",
      icon: AlertTriangle,
      color: "bg-red-100 text-red-600",
      action: () => console.log("Drug interaction check"),
    },
    {
      title: "Treatment Suggestions",
      description: "Get AI-powered treatment recommendations",
      icon: Lightbulb,
      color: "bg-yellow-100 text-yellow-600",
      action: () => console.log("Treatment suggestions"),
    },
    {
      title: "Medical Literature Search",
      description: "Search latest medical research",
      icon: Search,
      color: "bg-blue-100 text-blue-600",
      action: () => console.log("Literature search"),
    },
    {
      title: "Patient Risk Assessment",
      description: "Analyze patient risk factors",
      icon: TrendingUp,
      color: "bg-green-100 text-green-600",
      action: () => console.log("Risk assessment"),
    },
  ]

  const recentInsights = [
    {
      title: "Seasonal Flu Trends",
      description: "Increased flu cases in your area. Consider preventive measures.",
      type: "trend",
      priority: "medium",
    },
    {
      title: "Drug Shortage Alert",
      description: "Amoxicillin shortage reported. Alternative: Cephalexin.",
      type: "alert",
      priority: "high",
    },
    {
      title: "New Treatment Protocol",
      description: "Updated diabetes management guidelines available.",
      type: "update",
      priority: "low",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI Medical Assistant
          </h2>
          <p className="text-gray-600 mt-2">Get intelligent insights and suggestions for better patient care</p>
        </div>
      </div>

      <Tabs defaultValue="analysis" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm border shadow-sm">
          <TabsTrigger
            value="analysis"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white"
          >
            Symptom Analysis
          </TabsTrigger>
          <TabsTrigger
            value="insights"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white"
          >
            Medical Insights
          </TabsTrigger>
          <TabsTrigger
            value="tools"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white"
          >
            AI Tools
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analysis" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                Symptom Analysis
              </CardTitle>
              <CardDescription>Enter patient symptoms to get AI-powered analysis and suggestions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Patient Symptoms</label>
                <Textarea
                  placeholder="Describe the patient's symptoms in detail..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
              </div>

              <Button
                onClick={handleSymptomAnalysis}
                disabled={!symptoms.trim() || isAnalyzing}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyze Symptoms
                  </>
                )}
              </Button>

              {analysisResult && (
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-2">AI Analysis Result:</h4>
                  <p className="text-gray-700 leading-relaxed">{analysisResult}</p>

                  {suggestions.length > 0 && (
                    <div className="mt-4">
                      <h5 className="font-medium text-purple-700 mb-2">Suggestions:</h5>
                      <div className="space-y-2">
                        {suggestions.map((suggestion, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                            <p className="text-sm text-gray-600">{suggestion}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  Medical Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentInsights.map((insight, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{insight.title}</h4>
                      <Badge
                        variant={
                          insight.priority === "high"
                            ? "destructive"
                            : insight.priority === "medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {insight.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{insight.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-green-600" />
                  </div>
                  Smart Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-800 mb-2">Workflow Optimization</h4>
                  <p className="text-sm text-green-700">
                    Consider scheduling follow-ups for chronic patients during less busy hours to improve care quality.
                  </p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-2">Resource Management</h4>
                  <p className="text-sm text-blue-700">
                    Lab equipment utilization is 23% below optimal. Consider consolidating tests for better efficiency.
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-purple-800 mb-2">Patient Care</h4>
                  <p className="text-sm text-purple-700">
                    Patients with diabetes show better outcomes with morning appointments. Consider priority scheduling.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tools" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                onClick={action.action}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-4 rounded-2xl ${action.color}`}>
                      <action.icon className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
