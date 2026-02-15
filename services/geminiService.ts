import { VocabularyItem } from "../types";

// Prefer newer, faster models first
const PREFERRED_MODELS = [
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro',
  'gemini-1.5-pro-latest',
  'gemini-1.0-pro',
  'gemini-pro',
  'gemini-2.0-flash' // Moved to bottom due to quota issues
];

/**
 * Automatically finds the best available model for the provided API key.
 */
async function getBestAvailableModel(apiKey: string): Promise<string> {
  // Check if we already have a working model saved
  const savedModel = localStorage.getItem('gemini_working_model');
  if (savedModel) return savedModel;

  try {
    console.log("🔍 Auto-detecting available Gemini models...");
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);

    if (!response.ok) {
      throw new Error(`Failed to list models. Status: ${response.status}`);
    }

    const data = await response.json();
    const availableModels = (data.models || []).map((m: any) => m.name.replace('models/', ''));
    console.log("📋 Available models from API:", availableModels);

    // Find the first preferred model that exists in the available list
    const bestModel = PREFERRED_MODELS.find(pref => availableModels.includes(pref))
      || availableModels.find((m: string) => m.includes('gemini') && m.includes('generateContent'))
      || 'gemini-1.5-flash'; // Fallback default

    console.log(`✅ Auto-selected best model: ${bestModel}`);
    localStorage.setItem('gemini_working_model', bestModel); // Cache it
    return bestModel;

  } catch (error) {
    console.warn("⚠️ Automated model detection failed, falling back to default.", error);
    return 'gemini-1.5-flash';
  }
}

export const extractVocabulary = async (text: string): Promise<VocabularyItem[]> => {
  let apiKey = localStorage.getItem('gemini_api_key');

  if (!apiKey) {
    apiKey = prompt("Please enter your Google Gemini API Key (AIza...):");
    if (apiKey) {
      localStorage.setItem('gemini_api_key', apiKey.trim());
    } else {
      throw new Error("API Key is required to extract vocabulary.");
    }
  }

  // 1. Auto-discover the best model
  const model = await getBestAvailableModel(apiKey);

  const systemInstruction = `
Role: You are the lead curriculum developer for "TOP ENGLISH ACADEMY", specialized in CSAT/TOEFL.
Goal: Extract ALL valuable vocabulary for students.

Core Rules:
1. **NO QUANTITY LIMIT**: Extract *ALL* words/idioms valuable for learning. (If 50 words, extract 50).
2. **FILTER**:
   - KEEP: Tier 2 (Academic), Tier 3 (Topic-specific), Idioms.
   - REMOVE: Tier 1 (Basic words like 'make', 'good') unless idiomatic.
3. **OUTPUT**: JSON Array strict format.
`;

  const userPrompt = `
Analyze and extract vocabulary:
"""
${text.substring(0, 15000)} ...
"""
`;

  try {
    console.log(`🚀 Sending request to model: ${model}`);

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: { text: systemInstruction } },
        contents: [{ parts: [{ text: userPrompt }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      // If the auto-selected model failed, clear cache and retry next time might be needed,
      // but usually specific error messages help more.
      localStorage.removeItem('gemini_working_model');
      throw new Error(`Gemini API Error (${model}): ${data.error?.message || response.statusText}`);
    }

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error("No response content from Gemini.");

    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const items = JSON.parse(cleanJson);

    if (!Array.isArray(items)) throw new Error("AI returned invalid data format.");

    return items as VocabularyItem[];

  } catch (error: any) {
    console.error("Vocabulary extraction failed:", error);
    if (error.message.includes("API Key") || error.message.includes("403")) {
      localStorage.removeItem('gemini_api_key');
    }
    throw error;
  }
};