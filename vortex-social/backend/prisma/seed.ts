import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);
  
  const user = await prisma.user.upsert({
    where: { email: 'demo@vortex.com' },
    update: {},
    create: {
      email: 'demo@vortex.com',
      password: hashedPassword,
      name: 'Demo User',
      plan: 'pro',
    },
  });

  console.log('Created user:', user.email);

  // Create social accounts
  const accounts = await Promise.all([
    prisma.socialAccount.create({
      data: {
        userId: user.id,
        platform: 'tiktok',
        platformUserId: '123456',
        username: '@demotiktok',
        accessToken: 'demo-token',
        followers: 1200000,
        status: 'connected',
      },
    }),
    prisma.socialAccount.create({
      data: {
        userId: user.id,
        platform: 'instagram',
        platformUserId: '234567',
        username: '@demoinsta',
        accessToken: 'demo-token',
        followers: 876000,
        status: 'connected',
      },
    }),
    prisma.socialAccount.create({
      data: {
        userId: user.id,
        platform: 'youtube',
        platformUserId: '345678',
        username: '@demoyoutube',
        accessToken: 'demo-token',
        followers: 340000,
        status: 'connected',
      },
    }),
    prisma.socialAccount.create({
      data: {
        userId: user.id,
        platform: 'twitter',
        platformUserId: '456789',
        username: '@demotwitter',
        accessToken: 'demo-token',
        followers: 92000,
        status: 'rate-limited',
      },
    }),
  ]);

  console.log('Created', accounts.length, 'social accounts');

  // Create sample posts
  const posts = await Promise.all([
    prisma.post.create({
      data: {
        userId: user.id,
        title: 'Summer Vlog — Behind The Scenes',
        caption: 'Check out behind the scenes of my summer vlog! #summer #vlog #bts',
        platforms: 'tiktok,instagram',
        status: 'live',
        scheduledAt: new Date(),
        reach: 450000,
        likes: 67000,
        comments: 4200,
        shares: 12000,
        viralScore: 87,
      },
    }),
    prisma.post.create({
      data: {
        userId: user.id,
        title: 'Product Review — Tech Unboxing',
        caption: 'New tech unboxing video! What do you think? #tech #unboxing #review',
        platforms: 'youtube',
        status: 'scheduled',
        scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        viralScore: 72,
      },
    }),
    prisma.post.create({
      data: {
        userId: user.id,
        title: 'Day In My Life Montage #2',
        caption: 'Another day in my life! #dayinmylife #vlog',
        platforms: 'all',
        status: 'scheduled',
        scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000),
        viralScore: 65,
      },
    }),
    prisma.post.create({
      data: {
        userId: user.id,
        title: 'Cooking Tutorial — 5-Min Meal',
        caption: 'Quick and easy cooking tutorial! #cooking #tutorial #food',
        platforms: 'all',
        status: 'published',
        publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        reach: 230000,
        likes: 34000,
        comments: 1800,
        shares: 5600,
        viralScore: 78,
      },
    }),
  ]);

  console.log('Created', posts.length, 'posts');

  // Create trending hashtags
  const trendingHashtags = await Promise.all([
    prisma.trendingHashtag.upsert({
      where: { platform_tag: { platform: 'tiktok', tag: '#viral' } },
      update: {},
      create: { platform: 'tiktok', tag: '#viral', virality: 95, volume24h: 1250000, category: 'trending' },
    }),
    prisma.trendingHashtag.upsert({
      where: { platform_tag: { platform: 'tiktok', tag: '#fyp' } },
      update: {},
      create: { platform: 'tiktok', tag: '#fyp', virality: 92, volume24h: 980000, category: 'trending' },
    }),
    prisma.trendingHashtag.upsert({
      where: { platform_tag: { platform: 'instagram', tag: '#explore' } },
      update: {},
      create: { platform: 'instagram', tag: '#explore', virality: 90, volume24h: 890000, category: 'discovery' },
    }),
    prisma.trendingHashtag.upsert({
      where: { platform_tag: { platform: 'youtube', tag: '#shorts' } },
      update: {},
      create: { platform: 'youtube', tag: '#shorts', virality: 88, volume24h: 780000, category: 'shorts' },
    }),
  ]);

  console.log('Created', trendingHashtags.length, 'trending hashtags');

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
