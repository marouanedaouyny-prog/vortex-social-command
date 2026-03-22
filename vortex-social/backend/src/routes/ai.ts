import { Router, Request, Response } from 'express';
import { aiService } from '../services/ai';

const router = Router();

router.get('/status', (_req: Request, res: Response) => {
  const status = aiService.getStatus();
  res.json({
    success: true,
    data: status,
  });
});

router.post('/caption', async (req: Request, res: Response) => {
  try {
    const { prompt, platform } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ success: false, error: 'Prompt is required' });
    }

    const caption = await aiService.generateCaption(prompt, platform);
    
    res.json({ success: true, data: caption });
  } catch (error) {
    console.error('AI caption error:', error);
    res.status(500).json({ success: false, error: 'Failed to generate caption' });
  }
});

router.post('/hashtags', async (req: Request, res: Response) => {
  try {
    const { content, platform } = req.body;
    
    if (!content) {
      return res.status(400).json({ success: false, error: 'Content is required' });
    }

    const hashtags = await aiService.generateHashtags(content, platform);
    
    res.json({ success: true, data: hashtags });
  } catch (error) {
    console.error('AI hashtags error:', error);
    res.status(500).json({ success: false, error: 'Failed to generate hashtags' });
  }
});

router.post('/script', async (req: Request, res: Response) => {
  try {
    const { topic, duration, platform } = req.body;
    
    if (!topic) {
      return res.status(400).json({ success: false, error: 'Topic is required' });
    }

    const script = await aiService.generateVideoScript(
      topic, 
      duration || 60, 
      platform
    );
    
    res.json({ success: true, data: script });
  } catch (error) {
    console.error('AI script error:', error);
    res.status(500).json({ success: false, error: 'Failed to generate script' });
  }
});

router.post('/virality', async (req: Request, res: Response) => {
  try {
    const { content, platform } = req.body;
    
    if (!content) {
      return res.status(400).json({ success: false, error: 'Content is required' });
    }

    const analysis = await aiService.analyzeVirality(content, platform);
    
    res.json({ success: true, data: analysis });
  } catch (error) {
    console.error('AI virality error:', error);
    res.status(500).json({ success: false, error: 'Failed to analyze virality' });
  }
});

router.post('/image-prompt', async (req: Request, res: Response) => {
  try {
    const { description } = req.body;
    
    if (!description) {
      return res.status(400).json({ success: false, error: 'Description is required' });
    }

    const prompt = await aiService.generateImagePrompt(description);
    
    res.json({ success: true, data: prompt });
  } catch (error) {
    console.error('AI image prompt error:', error);
    res.status(500).json({ success: false, error: 'Failed to generate image prompt' });
  }
});

router.post('/chat', async (req: Request, res: Response) => {
  try {
    const { message, context } = req.body;
    
    if (!message) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    const response = await aiService.chat(message, context);
    
    res.json({ success: true, data: response });
  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ success: false, error: 'Failed to get AI response' });
  }
});

export default router;
