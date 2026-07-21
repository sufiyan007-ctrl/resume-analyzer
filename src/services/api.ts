import axios from 'axios';
import { AnalysisData } from '../types.js';

/**
 * Sends resume and job description to the Express backend for ATS analysis.
 * @param resumeFile File upload (PDF/DOCX)
 * @param jobDescription Can be either a text string or a PDF/DOCX File upload
 */
export async function analyzeResumeApi(
  resumeFile: File,
  jobDescription: string | File
): Promise<AnalysisData> {
  const formData = new FormData();
  formData.append('resume', resumeFile);

  if (jobDescription instanceof File) {
    formData.append('jobDescription', jobDescription);
  } else {
    formData.append('jobDescription', jobDescription);
  }

  const response = await axios.post<AnalysisData>('/api/analyze', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    timeout: 60000, // 60 seconds timeout for large PDFs/long analysis
  });

  return response.data;
}
