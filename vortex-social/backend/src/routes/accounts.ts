import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const userId = (req as any).userId;
    
    const accounts = await prisma.socialAccount.findMany({
      where: { userId },
      orderBy: { connectedAt: 'desc' }
    });

    res.json({ accounts });
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/connect', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { platform, platformUserId, username, accessToken, refreshToken, avatar, followers } = req.body;

    const account = await prisma.socialAccount.create({
      data: {
        userId,
        platform,
        platformUserId,
        username,
        accessToken,
        refreshToken: refreshToken || null,
        avatar: avatar || null,
        followers: followers || 0,
        status: 'connected'
      }
    });

    res.status(201).json({ account });
  } catch (error) {
    console.error('Connect account error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    await prisma.socialAccount.deleteMany({
      where: { id, userId }
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/:id/refresh', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    const account = await prisma.socialAccount.findFirst({
      where: { id, userId }
    });

    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    // In production, this would call the platform's OAuth refresh endpoint
    const io = (req as any).io;
    if (io) {
      io.to(`user-${userId}`).emit('account:updated', { accountId: id });
    }

    res.json({ account });
  } catch (error) {
    console.error('Refresh account error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id/analytics', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;
    const { from, to } = req.query;

    const account = await prisma.socialAccount.findFirst({
      where: { id, userId }
    });

    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    const analytics = await prisma.analyticsSnapshot.findMany({
      where: {
        accountId: id,
        date: {
          gte: from ? new Date(from as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          lte: to ? new Date(to as string) : new Date()
        }
      },
      orderBy: { date: 'asc' }
    });

    res.json({ analytics });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
