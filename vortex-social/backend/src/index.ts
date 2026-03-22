import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/auth';
import accountRoutes from './routes/accounts';
import postRoutes from './routes/posts';
import analyticsRoutes from './routes/analytics';
import hashtagRoutes from './routes/hashtags';
import notificationRoutes from './routes/notifications';
import oauthRoutes from './routes/oauth';
import paymentRoutes from './routes/payment';
import aiRoutes from './routes/ai';
import pexelsRoutes from './routes/pexels';
import { authMiddleware } from './middleware/auth';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:3003', 'http://localhost:3005'],
    methods: ['GET', 'POST']
  }
});

export const prisma = new PrismaClient();

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3003', 'http://localhost:3005'],
  credentials: true
}));
app.use('/api/payment/webhook', express.raw({ type: 'application/json' }));
app.use(express.json());

app.use((req, res, next) => {
  (req as any).prisma = prisma;
  (req as any).io = io;
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/oauth', oauthRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/pexels', pexelsRoutes);
app.use('/api/accounts', authMiddleware, accountRoutes);
app.use('/api/posts', authMiddleware, postRoutes);
app.use('/api/analytics', authMiddleware, analyticsRoutes);
app.use('/api/hashtags', authMiddleware, hashtagRoutes);
app.use('/api/notifications', authMiddleware, notificationRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('join-user', (userId: string) => {
    socket.join(`user-${userId}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;

prisma.$connect()
  .then(() => {
    console.log('Database connected');
    httpServer.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection error:', error);
    process.exit(1);
  });

export { io };
