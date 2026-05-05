
import { GoogleGenAI } from "@google/genai";

// Function to create a fresh AI instance to ensure the latest API key is used
const getAI = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateTacticalVideo = async (
  imagePrompt: string, 
  base64Image: string, 
  aspectRatio: '16:9' | '9:16' = '9:16'
) => {
  const ai = getAI();
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: `A cinematic, slow-motion high-fashion shot of a traditional Palestinian Kufiya flowing in the wind with dark luxury lighting, red accents, and hyper-realistic fabric textures. ${imagePrompt}`,
      image: {
        imageBytes: base64Image,
        mimeType: 'image/png',
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    const response = await fetch(`${downloadLink}&key=${process.env.GEMINI_API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Video Generation Failed:", error);
    throw error;
  }
};

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Lead Creative Director for 'Palstyle48'. 
      Write a cinematic, prestigious, and high-status description for: "${productName}" (${category}).
      Focus on heritage, survival, and the "Dark Luxury" aesthetic of Gaza. 
      Use words like 'Artifact', 'Armor', 'Archives', 'Resistance', 'Elite'.
      Tone: Professional, poetic yet brutal.
      Length: Max 30 words. No emojis.`,
    });
    return response.text ? response.text.trim() : "Artifact secured in the void.";
  } catch (error) {
    return "Hand-forged resilience. Woven into history as a testament to the land that refuses to fade.";
  }
};

export const editTacticalImage = async (base64Image: string, prompt: string, mimeType: string = 'image/png'): Promise<string | null> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: `Act as a luxury fashion photo editor. Modify this image based on the prompt: "${prompt}". 
            Maintain the high-end, dark luxury, and cinematic aesthetic of Palstyle48. 
            Ensure the output is high resolution and fashion-forward.`,
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Neural Image Edit Failed:", error);
    return null;
  }
};

export const generateCartAnalysis = async (items: any[]): Promise<string> => {
  const ai = getAI();
  const productsList = items.map(i => i.name).join(", ");
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this collection of clothing assets: [${productsList}]. 
      As a tactical strategist for a luxury brand, write a short 'Tactical Brief' on how this combination represents the 'unapologetic spirit of Gaza'.
      Use elite, dark, and sophisticated language. Max 25 words.`,
    });
    return response.text ? response.text.trim() : "Your selection is synchronized with the movement.";
  } catch (error) {
    return "A powerful ensemble of resistance, curated for the modern witness.";
  }
};

export const generateBrandStory = async (): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Brand Director for 'Palstyle48'. 
      Write a powerful brand manifesto about our launch. 
      The brand was born to archive Palestinian culture and spread it globally through luxury fashion.
      Our goal is to turn heritage into a global statement of freedom.
      Slogan: "Be Stylish, Be Free".
      Tone: Professional, bold, and data-driven yet deeply poetic.
      Length: Max 40 words. No emojis.`,
    });
    return response.text ? response.text.trim() : "Born from the silence to archive the loud heartbeat of heritage. We spread Palestinian culture as a global armor of elegance. Be Stylish, Be Free.";
  } catch (error) {
    return "Palstyle48: Born to archive resilience and broadcast Palestinian culture to the world through the lens of luxury. Be Stylish, Be Free.";
  }
};
