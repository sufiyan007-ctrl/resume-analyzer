export interface AnalysisData {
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
