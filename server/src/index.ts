import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './app/routes/auth.routes';
import pokemonRoutes from './app/routes/pokemon.routes';

const app: express.Application = express();
const PORT = process.env['PORT'] || 3001;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit of 100 requests per IP per window
  message: 'Too many requests from this IP, try again later.'
});
app.use(limiter);

// CORS for development
app.use(cors());

// JSON parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/pokemon', pokemonRoutes);

// Health check route
app.get('/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Middleware for routes not found
app.use('*', (_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Only start server if not being imported for tests
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 API available at http://localhost:${PORT}/api`);
    console.log(`🏥 Health check at http://localhost:${PORT}/health`);
  });
}

export default app;
