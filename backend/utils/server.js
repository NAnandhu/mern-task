
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { connectDB } from '../config/db.js';

import authRoutes from '../routes/authRoutes.js';
import taskRoutes from '../routes/taskRoutes.js';
import listRoutes from '../routes/listRoutes.js';

import {
  errorMiddleware,
  notFound
} from '../middleware/errorMiddleware.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '1mb' }));

// Connect to MongoDB before processing API requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Listify API is running'
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Listify API is running',
    data: {}
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/lists', listRoutes);

app.use(notFound);
app.use(errorMiddleware);

// Export Express application for Vercel
export default app;

// Start local development server only
if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000;

  app.listen(port, () => {
    console.log(`Listify backend running on port ${port}`);
  });
}
