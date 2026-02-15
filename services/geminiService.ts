import { GoogleGenAI, Type } from "@google/genai";
import { VocabularyItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractVocabulary = async (text: string): Promise<VocabularyItem[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Your goal is to create a comprehensive vocabulary list for "TOP ENGLISH ACADEMY VOCA".

Core Rules:
1.  **NO QUANTITY LIMIT**: Scan the ENTIRE text and extract **ALL** words and idioms that are valuable for Korean CSAT (Suneung) and TOEFL preparation. Do not stop at 15 or 20 words.
2.  **STRICT QUALITY FILTER**:
    *   **INCLUDE**: Tier 2 (Academic) and Tier 3 (Domain-specific) words, complex phrasal verbs, and idioms.
    *   **EXCLUDE**: Tier 1 (Basic) words (e.g., 'make', 'go', 'happy', 'very', 'student', 'school') unless they are part of a specific, non-literal idiom.
3.  **CONTEXTUAL MEANING**: Provide the precise Korean definition matching the specific context in the text.
4.  **OUTPUT FORMAT**: A clean JSON array of objects with "word" and "meaning".

Text to analyze:
"""
${text}
"""`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: { type: Type.STRING, description: "The base form of the word or idiom" },
              meaning: { type: Type.STRING, description: "Precise Korean definition" },
            },
            required: ["word", "meaning"],
          },
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response from Gemini.");
    }

    return JSON.parse(resultText) as VocabularyItem[];
  } catch (error) {
    console.error("Error extracting vocabulary:", error);
    throw error;
  }
};