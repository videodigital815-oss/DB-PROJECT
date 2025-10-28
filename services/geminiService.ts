
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable is not set. Using a placeholder. Please provide a valid API key for the app to function.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY_HERE" });

const fileToGenerativePart = (base64Data: string) => {
  const mimeType = base64Data.substring(5, base64Data.indexOf(';'));
  const data = base64Data.substring(base64Data.indexOf(',') + 1);
  return {
    inlineData: {
      data,
      mimeType,
    },
  };
};

export const generateImageFromPrompt = async (prompt: string, images: string[] = []) => {
  try {
    const imageParts = images.map(fileToGenerativePart);
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [...imageParts, textPart] },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const mimeType = part.inlineData.mimeType;
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${mimeType};base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image generated.");

  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Failed to generate image. Please check your prompt and API key.");
  }
};

export const generateMultipleImagesFromPrompt = async (
  basePrompt: string,
  images: string[] = [],
  count: number = 4,
  addStyleVariations: boolean = true
) => {
  const styles = [
    'photorealistic, high-detail',
    'minimalist, clean background',
    'cinematic, dramatic lighting',
    'vibrant, colorful, artistic',
  ];

  const prompts = Array.from({ length: count }).map((_, i) => {
    if (addStyleVariations) {
      const style = styles[i % styles.length];
      return `${basePrompt}. Please generate the image in a ${style} style.`;
    }
    return basePrompt;
  });

  try {
    const imagePromises = prompts.map(p => generateImageFromPrompt(p, images));
    const results = await Promise.all(imagePromises);
    return results.filter((res): res is string => !!res);
  } catch (error) {
    console.error("Error generating multiple images:", error);
    throw new Error("Failed to generate image variations. Please try again.");
  }
};
