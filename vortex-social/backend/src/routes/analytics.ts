import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/overview', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { from, to } = req.query;

    const accounts = await prisma.socialAccount.findMany({
      where: { userId },
      select: { id: true, followers: true }
    });

    const accountIds = accounts.map(a => a.id);

    const analytics = await prisma.analyticsSnapshot.findMany({
      where: {
        accountId: { in: accountIds },
        date: {
          gte: from ? new Date(from as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          lte: to ? new Date(to as string) : new Date()
        }
      }
    });

    const overview = {
      totalViews: analytics.reduce((sum, a) => sum + a.views, 0),
      totalFollowers: accounts.reduce((sum, a) => sum + a.followers, 0),
      totalEngagement: analytics.reduce((sum, a) => sum + a.likes + a.comments + a.shares, 0),
      avgEngagementRate: analytics.length > 0 
        ? analytics.reduce((sum, a) => sum + a.engagementRate, 0) / analytics.length 
        : 0
    };

    res.json({ overview });
  } catch (error) {
    console.error('Get overview error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/growth', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { accountId, period = '30d' } = req.query;

    const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const whereClause: any = {
      date: { gte: startDate }
    };

    if (accountId) {
      const account = await prisma.socialAccount.findFirst({
        where: { id: accountId as string, userId }
      });
      if (account) {
        whereClause.accountId = accountId;
      }
    } else {
      const accounts = await prisma.socialAccount.findMany({
        where: { userId },
        select: { id: true }
      });
      whereClause.accountId = { in: accounts.map(a => a.id) };
    }

    const analytics = await prisma.analyticsSnapshot.findMany({
      where: whereClause,
      orderBy: { date: 'asc' }
    });

    const growth = analytics.map(a => ({
      date: a.date,
      followers: a.followers,
      views: a.views,
      engagement: a.likes + a.comments + a.shares
    }));

    res.json({ growth });
  } catch (error) {
    console.error('Get growth error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/top-posts', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { limit = 10 } = req.query;

    const posts = await prisma.post.findMany({
      where: { 
        userId,
        status: 'published'
      },
      orderBy: { viralScore: 'desc' },
      take: Number(limit)
    });

    res.json({ posts });
  } catch (error) {
    console.error('Get top posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/audience', async (req, res) => {
  try {
    // In production, this would aggregate real audience data from platforms
    const audience = {
      age: [
        { range: '18-24', percentage: 35 },
        { range: '25-34', percentage: 40 },
        { range: '35-44', percentage: 15 },
        { range: '45+', percentage: 10 }
      ],
      gender: [
        { type: 'Male', percentage: 45 },
        { type: 'Female', percentage: 52 },
        { type: 'Other', percentage: 3 }
      ],
      topCountries: [
        { country: 'United States', percentage: 40 },
        { country: 'United Kingdom', percentage: 15 },
        { country: 'Canada', percentage: 12 },
        { country: 'Australia', percentage: 8 },
        { country: 'Germany', percentage: 5 }
      ]
    };

    res.json({ audience });
  } catch (error) {
    console.error('Get audience error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
