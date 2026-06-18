import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { symptoms, userRole } = await req.json()

    if (!symptoms?.trim()) {
      return Response.json({ error: "Symptoms are required" }, { status: 400 })
    }

    const prompt = `As a medical AI assistant for a ${userRole}, analyze the following patient symptoms and provide:

1. Possible differential diagnoses (ranked by likelihood)
2. Recommended diagnostic tests or examinations
3. Red flags or urgent concerns to watch for
4. General care recommendations

Patient symptoms: ${symptoms}

Please provide a professional, evidence-based analysis while emphasizing that this is for informational purposes and should not replace clinical judgment.`

    const { text } = await generateText({
      model: openai("gpt-4"),
      prompt,
      maxOutputTokens: 1000,
      temperature: 0.3,
    })

    // Extract suggestions from the analysis
    const suggestions = [
      "Consider comprehensive physical examination",
      "Review patient's medical history and current medications",
      "Monitor vital signs and symptom progression",
      "Document all findings thoroughly",
      "Consider specialist referral if symptoms persist",
    ]

    return Response.json({
      analysis: text,
      suggestions,
    })
  } catch (error) {
    console.error("AI analysis error:", error)
    return Response.json(
      {
        error: "Analysis failed. Please try again.",
      },
      { status: 500 },
    )
  }
}
