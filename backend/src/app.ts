import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { errorMiddleware } from 'nexus-backend';
import inquiryRoutes from './routes/inquiryRoutes.js';

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origin not allowed by CORS'));
  },
}));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    data: { status: 'ok', service: 'xmr-electronics-api' },
    message: 'API is healthy',
  });
});

app.use('/api/inquiries', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
}), inquiryRoutes);

// Nexus Backend supplies both the 404 handler and the global error handler.
// Keep this last so every route uses the same response contract.
app.use(...errorMiddleware);

export default app;
