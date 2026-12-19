import express from 'express';
import cors from 'cors';
import taskRoutes from './routes/taskRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Pengatur Jadwal (Life Dashboard) berjalan normal.',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/tasks', taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[Server] REST API Pengatur Jadwal aktif di http://localhost:${PORT}`);
});
