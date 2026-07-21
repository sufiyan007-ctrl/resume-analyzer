import express from 'express';
import cors from 'cors';
import analyzeRoutes from './routes/analyzeRoutes.js';

const app = express();

// Configure global middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Mount API routes
app.use('/api', analyzeRoutes);

export default app;
