
import { GoogleGenAI, Type } from "@google/genai";
import { SignalData, Language } from "../types";

export const analyzeChart = async (imageData: string, lang: Language): Promise<SignalData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const langMap: Record<Language, string> = {
    en: "English",
    bn: "Bengali (Bangla)",
    ur: "Urdu",
    hi: "Hindi"
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: imageData.split(',')[1],
          },
        },
        {
          text: `You are a world-class elite binary options market analyst. 
          Analyze the provided chart screenshot with extreme technical precision.
          The user interface is currently in ${langMap[lang]}. 
          
          CRITICAL: You MUST write the "analysis" field in ${langMap[lang]}. 
          Use professional trading terminology appropriate for an expert audience in ${langMap[lang]}.
          Mention specific indicators like RSI divergence, MACD crossovers, support/resistance breaches, or volume spikes.
          
          Return ONLY a JSON object with:
          "type": "BUY" or "SELL".
          "confidence": a technical confidence score between 70 and 99.
          "analysis": A high-level, 3-sentence technical fundamental report in ${langMap[lang]}.`,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          analysis: { type: Type.STRING },
        },
        required: ["type", "confidence", "analysis"],
      },
    },
  });

  try {
    const text = response.text || '{}';
    return JSON.parse(text) as SignalData;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Neural Analysis Engine Failure");
  }
};
