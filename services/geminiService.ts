
import { GoogleGenAI, Type } from "@google/genai";
import { ScriptElement, ElementType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDialogueSuggestion(context: ScriptElement[], lastCharacter: string) {
  const contextStr = context.slice(-10).map(e => `${e.type}: ${e.content}`).join('\n');
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an expert Hollywood screenwriter. 
    Based on the following script context, suggest 3 possible next lines of dialogue for the character "${lastCharacter}".
    
    Context:
    ${contextStr}
    
    Respond in JSON format with an array of strings.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["suggestions"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.suggestions as string[];
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
}

export async function getSceneIdea(context: ScriptElement[]) {
  const contextStr = context.slice(-15).map(e => `${e.type}: ${e.content}`).join('\n');

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Review this script fragment and suggest a compelling next scene (Heading and brief Action description).
    
    Context:
    ${contextStr}
    
    Provide your response as a JSON object with "heading" and "action" fields.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          heading: { type: Type.STRING },
          action: { type: Type.STRING }
        },
        required: ["heading", "action"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse scene idea", e);
    return null;
  }
}
