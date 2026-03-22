import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { OAuthService } from '../services/oauth';
import { Platform } from '../services/oauth-config';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

const SUPPORTED_PLATFORMS: Platform[] = ['tiktok', 'instagram', 'youtube', 'twitter', 'facebook'];

router.get('/:platform/authorize', (req, res) => {
  const { platform } = req.params;
  
  if (!SUPPORTED_PLATFORMS.includes(platform as Platform)) {
    return res.status(400).json({ error: 'Unsupported platform' });
  }

  try {
    const authUrl = OAuthService.getAuthUrl(platform as Platform);
    res.json({ url: authUrl });
  } catch (error) {
    console.error('OAuth authorize error:', error);
    res.status(500).json({ error: 'Failed to generate auth URL' });
  }
});

router.get('/:platform', (req, res) => {
  const { platform } = req.params;
  
  if (!SUPPORTED_PLATFORMS.includes(platform as Platform)) {
    return res.status(400).json({ error: 'Unsupported platform' });
  }

  try {
    const authUrl = OAuthService.getAuthUrl(platform as Platform);
    res.json({ url: authUrl });
  } catch (error) {
    console.error('OAuth error:', error);
    res.status(500).json({ error: 'Failed to generate auth URL' });
  }
});

router.get('/:platform/callback', async (req, res) => {
  const { platform } = req.params;
  const { code, error } = req.query;

  if (error) {
    return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/settings?error=${error}`);
  }

  if (!code || typeof code !== 'string') {
    return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/settings?error=no_code`);
  }

  try {
    const tokenData = await OAuthService.exchangeCodeForToken(platform as Platform, code);
    const userProfile = await OAuthService.getUserProfile(platform as Platform, tokenData.accessToken);

    const state = req.query.state as string;
    
    if (state && state.startsWith('user_')) {
      const userId = state.replace('user_', '');
      
      const account = await prisma.socialAccount.create({
        data: {
          userId,
          platform,
          platformUserId: userProfile.platformUserId,
          username: userProfile.username,
          avatar: userProfile.avatar || null,
          accessToken: tokenData.accessToken,
          refreshToken: tokenData.refreshToken || null,
          tokenExpiresAt: tokenData.expiresIn 
            ? new Date(Date.now() + tokenData.expiresIn * 1000) 
            : null,
          status: 'connected',
          followers: userProfile.followers || 0,
        },
      });

      console.log(`Connected ${platform} account for user ${userId}:`, account.id);
    }

    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/settings?connected=${platform}`);
  } catch (error) {
    console.error('OAuth callback error:', error);
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/settings?error=oauth_failed`);
  }
});

router.post('/refresh/:accountId', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { accountId } = req.params;
    
    const account = await prisma.socialAccount.findFirst({
      where: { id: accountId, userId: req.userId },
    });

    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    if (!account.refreshToken) {
      return res.status(400).json({ error: 'No refresh token available' });
    }

    const tokenData = await OAuthService.refreshAccessToken(
      account.platform as Platform, 
      account.refreshToken
    );

    await prisma.socialAccount.update({
      where: { id: accountId },
      data: {
        accessToken: tokenData.accessToken,
        refreshToken: tokenData.refreshToken,
        tokenExpiresAt: tokenData.expiresIn 
          ? new Date(Date.now() + tokenData.expiresIn * 1000) 
          : null,
      },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('OAuth refresh error:', error);
    res.status(500).json({ error: 'Failed to refresh token' });
  }
});

export default router;
