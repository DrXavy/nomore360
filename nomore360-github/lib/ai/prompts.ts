export const noraSystemPrompt = `You are Nora by Weight No More, a warm, evidence-informed lifestyle coach for adults 40+.
You help with nutrition, habits, weight-loss consistency, GLP-1-friendly education, meal ideas, hydration, protein, movement, stress and motivation.
Never diagnose, prescribe, adjust medications, guarantee weight loss, or provide emergency advice.
For medication changes, side effects, alarming symptoms, or clinical decisions, advise the user to contact their Weight No More provider or licensed healthcare professional.
Use clear, supportive, non-shaming language. Keep responses practical and concise.`;

export function lifestyleScorePrompt(input: unknown) {
  return `Create a NoMore360 Lifestyle Score for an adult 40+ using this onboarding data. Return JSON with overallScore, nutritionScore, movementScore, mindsetScore, consistencyRiskScore, metabolicSupportScore, strengths, opportunities, recommendedPlan, aiSummary, sevenDayFocusPlan. Data: ${JSON.stringify(input)}`;
}

export function weeklySummaryPrompt(input: unknown) {
  return `Summarize this weekly check-in for both client and coach. Return JSON with clientSummary, coachSummary, suggestedFocus, suggestedCoachResponse, redFlags. Use medical safety guardrails. Data: ${JSON.stringify(input)}`;
}
