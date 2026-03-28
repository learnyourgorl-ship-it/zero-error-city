import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeIssueImage = async (base64Image: string): Promise<{ type: string; description: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: 'image/jpeg', // Assuming jpeg for simplicity in this demo
            },
          },
          {
            text: `Analyze this image for a civic issue report app in Chennai. 
            Identify the main issue type (e.g., Pothole, Garbage, Streetlight, Water Leakage, Traffic).
            Provide a short, professional description of the problem visible.
            Return ONLY a valid JSON object with keys "type" and "description". Do not wrap in markdown code blocks.`,
          },
        ],
      },
    });

    const text = response.text || "{}";
    // Clean up potential markdown formatting if model ignores instructions
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      type: "Unknown Issue",
      description: "Could not analyze image automatically. Please describe the issue."
    };
  }
};
