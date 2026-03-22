import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { status, platform, limit = 50, offset = 0 } = req.query;

    const posts = await prisma.post.findMany({
      where: {
        userId,
        status: status as string | undefined,
        platforms: platform ? { contains: platform as string } : undefined
      },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: Number(offset)
    });

    res.json({ posts });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/calendar', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { month, year } = req.query;

    const startDate = new Date(Number(year), Number(month) - 1, 1);
    const endDate = new Date(Number(year), Number(month), 0);

    const posts = await prisma.post.findMany({
      where: {
        userId,
        scheduledAt: {
          gte: startDate,
          lte: endDate
        }
      },
      orderBy: { scheduledAt: 'asc' }
    });

    res.json({ posts });
  } catch (error) {
    console.error('Get calendar posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    const post = await prisma.post.findFirst({
      where: { id, userId }
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json({ post });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { title, caption, mediaUrl, mediaType, platforms, scheduledAt, status } = req.body;

    const post = await prisma.post.create({
      data: {
        userId,
        title,
        caption: caption || null,
        mediaUrl: mediaUrl || null,
        mediaType: mediaType || null,
        platforms: platforms.join(','),
        status: status || 'draft',
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null
      }
    });

    const io = (req as any).io;
    if (io) {
      io.to(`user-${userId}`).emit('post:created', { post });
    }

    res.status(201).json({ post });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;
    const { title, caption, mediaUrl, platforms, status, scheduledAt } = req.body;

    const post = await prisma.post.updateMany({
      where: { id, userId },
      data: {
        title,
        caption,
        mediaUrl,
        platforms: platforms?.join(','),
        status,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined
      }
    });

    if (post.count === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const io = (req as any).io;
    if (io) {
      io.to(`user-${userId}`).emit('post:updated', { postId: id });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    await prisma.post.deleteMany({
      where: { id, userId }
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/:id/publish', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    const post = await prisma.post.findFirst({
      where: { id, userId }
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    // In production, this would call the platform APIs to publish
    const updatedPost = await prisma.post.update({
      where: { id },
      data: {
        status: 'published',
        publishedAt: new Date()
      }
    });

    const io = (req as any).io;
    if (io) {
      io.to(`user-${userId}`).emit('post:published', { post: updatedPost });
    }

    res.json({ post: updatedPost });
  } catch (error) {
    console.error('Publish post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
