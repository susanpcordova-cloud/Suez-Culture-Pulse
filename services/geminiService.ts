
import { GoogleGenAI, Type } from "@google/genai";
import { SurveyEntry, ActionPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateActionPlan = async (entries: SurveyEntry[]): Promise<ActionPlan> => {
  const feedbacks = entries.map(e => `[Mood: ${e.mood}/5] ${e.feedback}`).join("\n");
  
  const prompt = `Analyze the following employee feedback and mood data. 
  Create a clear, concise 3-point action plan for management to improve workplace culture.
  
  Feedback data:
  ${feedbacks}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A high-level title for the action plan" },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Exactly three actionable steps for management"
          }
        },
        required: ["title", "steps"]
      }
    }
  });

  try {
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as ActionPlan;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return {
      title: "Strategic Culture Enhancement",
      steps: [
        "Improve communication transparency between departments.",
        "Address specific resource constraints mentioned by team members.",
        "Initiate a follow-up session to dive deeper into anonymous concerns."
      ]
    };
  }
};
