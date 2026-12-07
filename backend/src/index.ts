import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { pricingBookingRouter } from './routes/pricingBookings';
import { enquiriesRouter } from './routes/enquiries';
import { launchRouter, initLaunchState } from './routes/launch';

dotenv.config();

// Initialize launch state table (non-blocking)
initLaunchState().catch((err) =>
  console.error('[startup] initLaunchState error:', err.message)
);

const app = express();
const PORT = process.env.PORT || 4000;
// Comma-separated list. gremake.com and www.gremake.com are always allowed so both live hostnames work.
const ALLOWED_ORIGINS = Array.from(new Set([
  ...(process.env.ALLOWED_ORIGIN || 'http://localhost:5173').split(',').map((o) => o.trim().replace(/\/+$/, '')).filter(Boolean),
  'https://gremake.com',
  'https://www.gremake.com',
]));

app.use(helmet());
app.use(cors({
  origin: ALLOWED_ORIGINS,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '50kb' }));

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 60,
  message: { success: false, message: 'Too many requests. Please try again later.' },
  standardHeaders: true, legacyHeaders: false,
});
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 5,
  message: { success: false, message: 'Too many form submissions. Please try again later.' },
  standardHeaders: true, legacyHeaders: false,
});

app.use(globalLimiter);

app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'Gremake Enquiry API is running', timestamp: new Date().toISOString() });
});

app.use('/api/pricing-bookings', formLimiter, pricingBookingRouter);
app.use('/api', launchRouter);
app.use('/api', formLimiter, enquiriesRouter);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Server error:', err.message);
  res.status(500).json({ success: false, message: 'An internal error occurred. Please try again.' });
});

app.listen(PORT, () => {
  console.log(`Gremake Enquiry API running on port ${PORT}`);
});

export default app;
