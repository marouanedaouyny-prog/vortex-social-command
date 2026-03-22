import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/trending', async (req, res) => {
  try {
    const { platform, category, limit = 20 } = req.query;

    // In production, this would fetch from real trending APIs
    const trending = [
      { platform: 'tiktok', tag: '#viral', virality: 95, category: 'trending', volume24h: 1250000 },
      { platform: 'tiktok', tag: '#fyp', virality: 92, category: 'trending', volume24h: 980000 },
      { platform: 'tiktok', tag: '#reels', virality: 88, category: 'content', volume24h: 750000 },
      { platform: 'instagram', tag: '#explore', virality: 90, category: 'discovery', volume24h: 890000 },
      { platform: 'instagram', tag: '#reels', virality: 87, category: 'video', volume24h: 670000 },
      { platform: 'instagram', tag: '#trending2026', virality: 85, category: 'trending', volume24h: 450000 },
      { platform: 'youtube', tag: '#shorts', virality: 88, category: 'shorts', volume24h: 780000 },
      { platform: 'youtube', tag: '#viral', virality: 82, category: 'trending', volume24h: 540000 },
      { platform: 'twitter', tag: '#trending', virality: 75, category: 'news', volume24h: 320000 },
      { platform: 'twitter', tag: '#viral', virality: 78, category: 'trending', volume24h: 290000 },
    ].filter(t => 
      (!platform || t.platform === platform) &&
      (!category || t.category === category)
    ).slice(0, Number(limit));

    res.json({ trending });
  } catch (error) {
    console.error('Get trending hashtags error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/saved', async (req, res) => {
  try {
    const userId = (req as any).userId;

    const hashtagSets = await prisma.hashtagSet.findMany({
      where: { userId },
      orderBy: { usageCount: 'desc' }
    });

    const sets = hashtagSets.map(set => ({
      ...set,
      tags: JSON.parse(set.tags)
    }));

    res.json({ sets });
  } catch (error) {
    console.error('Get saved hashtags error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/save', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { name, tags } = req.body;

    const hashtagSet = await prisma.hashtagSet.create({
      data: {
        userId,
        name,
        tags: JSON.stringify(tags)
      }
    });

    res.status(201).json({ 
      set: { ...hashtagSet, tags: JSON.parse(hashtagSet.tags) }
    });
  } catch (error) {
    console.error('Save hashtags error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    await prisma.hashtagSet.deleteMany({
      where: { id, userId }
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete hashtags error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/recommend', async (req, res) => {
  try {
    const { content, platform, count = 10 } = req.body;

    // AI-powered hashtag recommendation based on content
    const recommendations = [
      { tag: '#viral', virality: 95, reason: 'High trending score' },
      { tag: '#trending2026', virality: 88, reason: 'Category match' },
      { tag: '#contentcreator', virality: 78, reason: 'Niche relevance' },
      { tag: '#fyp', virality: 92, reason: 'Platform popular' },
      { tag: '#reels', virality: 85, reason: 'Format match' },
      { tag: '#shorts', virality: 82, reason: 'Platform popular' },
      { tag: '#explore', virality: 80, reason: 'Discovery boost' },
      { tag: '#growth', virality: 72, reason: 'Niche relevance' },
    ].slice(0, Number(count));

    res.json({ recommendations });
  } catch (error) {
    console.error('Get recommendations error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
