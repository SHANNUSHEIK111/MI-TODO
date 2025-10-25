
import { GoogleGenAI, Type } from "@google/genai";
import { AiDiagnosis } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Using mock data. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const MOCK_DIAGNOSIS: AiDiagnosis = {
    possibleCauses: ["Loose heat shield", "Worn brake pads"],
    checklist: ["Check exhaust system for loose components", "Inspect brake pad thickness", "Listen for noise during test drive"]
};


export const analyzeMechanicRequest = async (problemDescription: string): Promise<AiDiagnosis> => {
  if (!API_KEY) {
    return new Promise(resolve => setTimeout(() => resolve(MOCK_DIAGNOSIS), 1500));
  }
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `A user is reporting a vehicle issue. Based on their description, provide a preliminary diagnosis. Description: "${problemDescription}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            possibleCauses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of 2-3 likely causes for the described problem.",
            },
            checklist: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A short checklist of 2-3 specific items the mechanic should inspect first.",
            },
          },
          required: ["possibleCauses", "checklist"],
        },
      },
    });

    const jsonText = response.text.trim();
    const diagnosis = JSON.parse(jsonText);
    return diagnosis as AiDiagnosis;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Fallback to mock data on API error
    return MOCK_DIAGNOSIS;
  }
};
