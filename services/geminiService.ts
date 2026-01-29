
import { GoogleGenAI, Type } from "@google/genai";
import { FoodAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const foodAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    description: { type: Type.STRING },
    nutrition: {
      type: Type.OBJECT,
      properties: {
        calories: { type: Type.NUMBER },
        protein: { type: Type.NUMBER },
        carbs: { type: Type.NUMBER },
        fat: { type: Type.NUMBER },
        fiber: { type: Type.NUMBER },
        sugar: { type: Type.NUMBER },
        vitamins: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["calories", "protein", "carbs", "fat"],
    },
    dietaryTags: { type: Type.ARRAY, items: { type: Type.STRING } },
    history: { type: Type.STRING },
    benefits: { type: Type.ARRAY, items: { type: Type.STRING } },
    commonUses: { type: Type.ARRAY, items: { type: Type.STRING } },
    origin: { type: Type.STRING },
  },
  required: ["name", "description", "nutrition", "dietaryTags", "history", "benefits", "commonUses", "origin"],
};

export async function analyzeFood(query: string, imageBase64?: string): Promise<FoodAnalysis> {
  const model = "gemini-3-flash-preview";
  
  const prompt = imageBase64 
    ? "Identify this food and provide a detailed nutritional and cultural analysis."
    : `Provide a detailed nutritional and cultural analysis of: ${query}`;

  const contents: any[] = [{ text: prompt }];
  if (imageBase64) {
    contents.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageBase64.split(',')[1] || imageBase64,
      }
    });
  }

  const response = await ai.models.generateContent({
    model,
    contents: { parts: contents },
    config: {
      responseMimeType: "application/json",
      responseSchema: foodAnalysisSchema,
      systemInstruction: "You are GastronomyAI, a world-class food scientist and historian. Provide precise nutrition data per 100g. If identifying an image, be as specific as possible.",
    },
  });

  return JSON.parse(response.text);
}

export async function getFoodChatResponse(history: any[], message: string) {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'You are GastronomyAI. Answer questions about food, recipes, cooking techniques, and nutrition based on the previous analysis provided. Keep answers concise but informative.',
    },
  });

  const response = await chat.sendMessage({ message });
  return response.text;
}
