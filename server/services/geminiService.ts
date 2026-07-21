import { GoogleGenAI, Type } from "@google/genai";
import { buildAnalysisPrompt } from "../utils/prompt.js";

export interface AnalysisResponse {
  overallScore: number;
  atsScore: number;
  skillMatch: number;
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  experienceScore: number;
  educationScore: number;
  communicationScore: number;
  summary: string;
  suggestions: string[];
}

let aiInstance: GoogleGenAI | null = null;

/**
 * Returns a lazily-initialized GoogleGenAI client instance.
 * Handles missing credentials gracefully.
 */
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in your Secrets / Env settings.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

/**
 * Compares resume text with job description using gemini-3.5-flash and returns a structured analysis.
 */
export async function analyzeResumeWithGemini(
  resumeText: string,
  jobDescriptionText: string
): Promise<AnalysisResponse> {
  const ai = getGeminiClient();
  const prompt = buildAnalysisPrompt(resumeText, jobDescriptionText);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an advanced resume analyzer and ATS assessor. Perform deep analysis and output ONLY JSON that strictly matches the schema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: {
              type: Type.NUMBER,
              description: "Overall suitability of candidate, scale 1 to 10."
            },
            atsScore: {
              type: Type.INTEGER,
              description: "ATS optimization score, scale 0 to 100."
            },
            skillMatch: {
              type: Type.INTEGER,
              description: "Match rate percentage for required skills, scale 0 to 100."
            },
            matchedSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of keywords and skills found in both the resume and the job description."
            },
            missingSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of key skills, tools, or qualifications required by the job description but missing from the resume."
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific elements of the resume that excel (e.g. quantifiable metrics, strong action verbs, highly relevant history)."
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Areas where the resume is lacking or weak (e.g. passive language, lack of metrics, gaps in key responsibilities)."
            },
            experienceScore: {
              type: Type.INTEGER,
              description: "Score evaluating experience fit against requirements, scale 1 to 10."
            },
            educationScore: {
              type: Type.INTEGER,
              description: "Score evaluating education fit against requirements, scale 1 to 10."
            },
            communicationScore: {
              type: Type.INTEGER,
              description: "Score evaluating formatting, language, tone, and organization clarity, scale 1 to 10."
            },
            summary: {
              type: Type.STRING,
              description: "A professional, concise executive summary (3-4 sentences) outlining the fit and major observations."
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Direct, high-impact, actionable instructions to optimize the resume for this job description."
            }
          },
          required: [
            "overallScore",
            "atsScore",
            "skillMatch",
            "matchedSkills",
            "missingSkills",
            "strengths",
            "weaknesses",
            "experienceScore",
            "educationScore",
            "communicationScore",
            "summary",
            "suggestions"
          ]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text content returned from Gemini model.");
    }

    const parsedResult: AnalysisResponse = JSON.parse(text);
    return parsedResult;
  } catch (error: any) {
    console.error("Gemini analysis error:", error);
    throw new Error(
      `AI analysis failed: ${error.message || 'Unknown Gemini API error'}`
    );
  }
}
