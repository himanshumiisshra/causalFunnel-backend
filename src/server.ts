import express, { Request, Response } from 'express';
import cors from 'cors';
import { Database } from './config/Database';
import { EventRepository } from './repositories/EventRepository';
import { AnalyticsService } from './services/AnalyticsService';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
// app.use(cors({ origin: 'http://localhost:3000' })); // Allow Next.js frontend
app.use(cors());
app.use(express.json());

// Initialize Core Architecture
const database = Database.getInstance();
const eventRepo = new EventRepository();
const analyticsService = new AnalyticsService(eventRepo);

// Connect to DB
database.connect();

// --- ROUTES ---
app.use('/scripts', express.static(path.join(__dirname, '../public')));

// 1. High-Volume Ingestion Endpoint
// app.post('/api/track', async (req: Request, res: Response) => {
//   try {
//     await analyticsService.processIncomingEvent(req.body);
//     res.status(202).send({ status: 'Accepted' });
//   } catch (error: any) {
//     console.error('Ingestion Error:', error.message);
//     res.status(400).send({ error: error.message });
//   }
// });


// 🔊 ADD THIS: Logger Middleware so you can physically SEE the pings in the terminal
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] 📡 ${req.method} ${req.url}`);
  next();
});

app.post('/api/ingest', async (req: Request, res: Response) => {
  try {
    await analyticsService.processIncomingEvent(req.body);
    res.status(202).send({ status: 'Accepted' });
  } catch (error: any) {
    console.error('Ingestion Error:', error.message);
    res.status(400).send({ error: error.message });
  }
});

// 2. Fetch Live PulseStream data for Dashboard
app.get('/api/sessions/live', async (req: Request, res: Response) => {
  try {
    const sessions = await analyticsService.fetchLivePulseStream();
    res.status(200).json(sessions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch live sessions' });
  }
});

// 3. Fetch specific journey timeline
app.get('/api/sessions/:id/timeline', async (req: Request, res: Response) => {
  try {
    const timeline = await analyticsService.fetchSessionTimeline(req.params.id);
    res.status(200).json(timeline);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch timeline' });
  }
});

// Start Engine
app.listen(PORT, () => {
  console.log(`🚀 [Server] Ingestion Engine live and listening on port ${PORT}`);
});