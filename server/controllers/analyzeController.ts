import { Request, Response } from 'express';
import { parsePDF } from '../services/pdfParser.js';
import { parseDocx } from '../services/docxParser.js';
import { analyzeResumeWithGemini } from '../services/geminiService.js';

/**
 * Extracts raw text from a multer memory file based on extension.
 */
async function extractTextFromFile(file: Express.Multer.File): Promise<string> {
  const filename = file.originalname.toLowerCase();
  if (filename.endsWith('.pdf')) {
    return await parsePDF(file.buffer);
  } else if (filename.endsWith('.docx') || filename.endsWith('.doc')) {
    return await parseDocx(file.buffer);
  } else {
    throw new Error(`Unsupported file format for: ${file.originalname}`);
  }
}

/**
 * Controller to handle POST /api/analyze
 */
export async function analyzeResume(req: Request, res: Response): Promise<void> {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;

    // 1. Extract and validate resume
    const resumeFile = files?.['resume']?.[0];
    if (!resumeFile) {
      res.status(400).json({ error: 'Missing resume file. Please upload a PDF or DOCX file.' });
      return;
    }

    const resumeText = await extractTextFromFile(resumeFile);
    if (!resumeText || resumeText.trim().length === 0) {
      res.status(400).json({ error: 'Failed to extract text from the uploaded resume. Ensure the file is not empty or corrupted.' });
      return;
    }

    // 2. Extract and validate job description (file or text)
    const jdFile = files?.['jobDescription']?.[0];
    let jdText = '';

    if (jdFile) {
      jdText = await extractTextFromFile(jdFile);
    } else if (req.body.jobDescription) {
      jdText = req.body.jobDescription;
    } else if (req.body.jobDescriptionText) {
      jdText = req.body.jobDescriptionText;
    }

    if (!jdText || jdText.trim().length === 0) {
      res.status(400).json({ error: 'Missing job description. Please paste the job description or upload a PDF/DOCX file.' });
      return;
    }

    // 3. Perform AI analysis using Gemini 3.5-flash
    const analysisResult = await analyzeResumeWithGemini(resumeText, jdText);

    // 4. Return structured analysis result
    res.status(200).json(analysisResult);
  } catch (error: any) {
    console.error('Error during resume analysis:', error);
    res.status(500).json({
      error: error.message || 'An unexpected error occurred during the resume analysis process.'
    });
  }
}
