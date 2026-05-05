
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'scanning' | 'idle';
  efficiency: number;
}

// Function to scan global trends using Google Search Grounding
export const scanGlobalTrends = async (region: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for current high-end streetwear and cultural trends in ${region} related to "Luxury Resistance" and "Dark Aesthetics". Provide a tactical summary for Palstyle48 brand.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    return {
      analysis: response.text,
      sources: sources
    };
  } catch (error) {
    console.error("Trend Scan Failed", error);
    return null;
  }
};

// Neural Assistant for Customers in the Storefront
export const storeAssistantChat = async (query: string, history: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: `You are the Neural Assistant for 'Palstyle48'. 
        Tone: Dark, Luxury, Arabic-rooted, Cyberpunk. 
        You help customers with sizing, shipping to USA/Gulf/Turkey, and the meaning of our heritage designs. 
        Use Google Search if they ask about global news or shipping regulations.`,
        tools: [{ googleSearch: {} }]
      }
    });

    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    return { text: "Signal lost. Reconnecting to the archive..." };
  }
};
