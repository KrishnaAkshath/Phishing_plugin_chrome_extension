
import { GoogleGenAI, Type } from "@google/genai";
import { PhishingAnalysis, ThreatLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    threatLevel: {
      type: Type.STRING,
      description: "One of: SAFE, LOW, MEDIUM, HIGH, CRITICAL",
    },
    confidence: {
      type: Type.NUMBER,
      description: "Confidence score between 0 and 1",
    },
    indicators: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of phishing indicators found",
    },
    explanation: {
      type: Type.STRING,
      description: "Detailed explanation of why the site is safe or dangerous",
    },
    recommendation: {
      type: Type.STRING,
      description: "Actionable advice for the user",
    },
  },
  required: ["threatLevel", "confidence", "indicators", "explanation", "recommendation"],
};

export const analyzeUrlWithContext = async (url: string, context: any): Promise<PhishingAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Perform a Neural Deep Scan on this site.
      URL: ${url}
      CONTEXT: ${JSON.stringify(context)}
      
      Verify if this site is a legitimate domain or a sophisticated phishing attempt. 
      Check for: Typo-squatting, suspicious forms, misleading content, or unauthorized clones of big brands.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
      },
    });

    const result = JSON.parse(response.text || "{}");
    
    return {
      url,
      threatLevel: result.threatLevel as ThreatLevel,
      confidence: result.confidence,
      indicators: result.indicators,
      explanation: result.explanation,
      recommendation: result.recommendation,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("AI Analysis Failed:", error);
    throw error;
  }
};
