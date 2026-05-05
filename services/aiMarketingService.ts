
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// This service simulates the synergy between Gemini (Visual/Product Essence) 
// and logic-driven marketing copy (simulated GPT behavior)
export const generateTacticalMarketing = async (productName: string, productEssence: string): Promise<{hook: string, caption: string, cta: string}> => {
  try {
    const prompt = `Based on this product essence: "${productEssence}", create a high-conversion marketing campaign for "${productName}". 
    Target: Luxury streetwear collectors. 
    Platform: Instagram & Meta Ads.
    Format: 
    1. A lethal hook (3-5 words)
    2. A prestigious caption (15 words)
    3. A tactical CTA.
    Language: Arabic & English.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        // Fix: Utilize Type enum for defining the response schema per @google/genai guidelines
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hook: { type: Type.STRING },
            caption: { type: Type.STRING },
            cta: { type: Type.STRING }
          }
        }
      }
    });

    // Fix: Safely handle response.text which is a property of type string | undefined
    const text = response.text?.trim() || "{}";
    const data = JSON.parse(text);
    return data;
  } catch (error) {
    return {
      hook: "ARCHIVE OPEN. SECURE THE LEGACY.",
      caption: "Beyond the fabric lies the soul of the land. Engineered for those who witness history.",
      cta: "ACQUIRE NOW"
    };
  }
};
