import { Router, Request, Response } from 'express';
import { pexelsService } from '../services/pexels';

const router = Router();

router.get('/status', (_req: Request, res: Response) => {
  const status = pexelsService.getStatus();
  res.json({
    success: true,
    data: status,
  });
});

router.get('/search', async (req: Request, res: Response) => {
  try {
    const { query, per_page, page, orientation, size, min_duration, max_duration } = req.query;
    
    if (!query) {
      return res.status(400).json({ success: false, error: 'Query is required' });
    }

    const results = await pexelsService.searchVideos(query as string, {
      per_page: per_page ? parseInt(per_page as string) : 15,
      page: page ? parseInt(page as string) : 1,
      orientation: orientation as 'landscape' | 'portrait' | 'square' | undefined,
      size: size as 'small' | 'medium' | 'large' | undefined,
      min_duration: min_duration ? parseInt(min_duration as string) : undefined,
      max_duration: max_duration ? parseInt(max_duration as string) : undefined,
    });
    
    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Pexels search error:', error);
    res.status(500).json({ success: false, error: 'Failed to search videos' });
  }
});

router.get('/popular', async (req: Request, res: Response) => {
  try {
    const { per_page, page, min_duration, max_duration } = req.query;

    const results = await pexelsService.getPopularVideos({
      per_page: per_page ? parseInt(per_page as string) : 15,
      page: page ? parseInt(page as string) : 1,
      min_duration: min_duration ? parseInt(min_duration as string) : undefined,
      max_duration: max_duration ? parseInt(max_duration as string) : undefined,
    });
    
    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Pexels popular error:', error);
    res.status(500).json({ success: false, error: 'Failed to get popular videos' });
  }
});

router.get('/category/:category', async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const { per_page, page } = req.query;

    if (!category) {
      return res.status(400).json({ success: false, error: 'Category is required' });
    }

    const results = await pexelsService.searchVideosByCategory(category);
    
    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Pexels category error:', error);
    res.status(500).json({ success: false, error: 'Failed to get category videos' });
  }
});

router.get('/video/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ success: false, error: 'Video ID is required' });
    }

    const video = await pexelsService.getVideoById(parseInt(id));
    
    if (!video) {
      return res.status(404).json({ success: false, error: 'Video not found' });
    }
    
    res.json({ success: true, data: video });
  } catch (error) {
    console.error('Pexels video error:', error);
    res.status(500).json({ success: false, error: 'Failed to get video' });
  }
});

router.get('/download/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { quality } = req.query;
    
    if (!id) {
      return res.status(400).json({ success: false, error: 'Video ID is required' });
    }

    const video = await pexelsService.getVideoById(parseInt(id));
    
    if (!video) {
      return res.status(404).json({ success: false, error: 'Video not found' });
    }

    const downloadInfo = await pexelsService.getDownloadUrl(
      video, 
      (quality as 'hd' | 'sd' | 'full_hd' | '4k') || 'hd'
    );
    
    if (!downloadInfo) {
      return res.status(404).json({ success: false, error: 'Download not available' });
    }
    
    res.json({ success: true, data: downloadInfo });
  } catch (error) {
    console.error('Pexels download error:', error);
    res.status(500).json({ success: false, error: 'Failed to get download URL' });
  }
});

export default router;
