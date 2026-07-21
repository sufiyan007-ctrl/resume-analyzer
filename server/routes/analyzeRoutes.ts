import { Router } from 'express';
import { uploadMiddleware } from '../middleware/upload.js';
import { analyzeResume } from '../controllers/analyzeController.js';

const router = Router();

// Endpoint for analyzing resume with job description
router.post('/analyze', uploadMiddleware, analyzeResume);

export default router;
