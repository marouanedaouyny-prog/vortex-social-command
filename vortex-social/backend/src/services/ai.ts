import axios from 'axios';

const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

interface OllamaResponse {
  model: string;
  response: string;
  done: boolean;
}

interface GeminiResponse {
  candidates?: {
    content?: {
      parts?: {
        text?: string;
      }[];
    };
  }[];
}

export class AIService {
  private ollamaAvailable: boolean = false;

  constructor() {
    this.checkOllamaConnection();
  }

  private async checkOllamaConnection(): Promise<void> {
    try {
      const response = await axios.get(`${OLLAMA_HOST}/api/tags`, { timeout: 3000 });
      this.ollamaAvailable = response.status === 200;
      console.log('Ollama connection:', this.ollamaAvailable ? 'Available' : 'Not available');
    } catch (error) {
      this.ollamaAvailable = false;
      console.log('Ollama connection: Not available - Make sure Ollama is running');
    }
  }

  async generateCaption(prompt: string, platform?: string): Promise<string> {
    const systemPrompt = this.getCaptionSystemPrompt(platform);
    
    if (this.ollamaAvailable) {
      return this.generateWithOllama(systemPrompt, prompt);
    } else if (GEMINI_API_KEY) {
      return this.generateWithGemini(systemPrompt, prompt);
    }
    
    return this.generateFallbackCaption(prompt, platform);
  }

  async generateHashtags(content: string, platform?: string): Promise<string[]> {
    const prompt = `Generate 10 relevant hashtags for this content: ${content}`;
    const systemPrompt = 'You are a social media expert. Generate only hashtags, no explanation.';
    
    try {
      if (this.ollamaAvailable) {
        const result = await this.generateWithOllama(systemPrompt, prompt);
        return result.split(/\s+/).filter(tag => tag.startsWith('#'));
      } else if (GEMINI_API_KEY) {
        const result = await this.generateWithGemini(systemPrompt, prompt);
        return result.split(/\s+/).filter(tag => tag.startsWith('#'));
      }
    } catch (error) {
      console.error('Error generating hashtags:', error);
    }
    
    return this.getDefaultHashtags(platform);
  }

  async generateVideoScript(topic: string, duration: number, platform?: string): Promise<string> {
    const prompt = `Create a video script for ${duration} seconds about: ${topic}`;
    const systemPrompt = this.getScriptSystemPrompt(platform);
    
    if (this.ollamaAvailable) {
      return this.generateWithOllama(systemPrompt, prompt);
    } else if (GEMINI_API_KEY) {
      return this.generateWithGemini(systemPrompt, prompt);
    }
    
    return this.getFallbackScript(topic, platform);
  }

  async analyzeVirality(content: string, platform?: string): Promise<{ score: number; tips: string[] }> {
    const prompt = `Analyze this content for viral potential: ${content}`;
    const systemPrompt = 'You are a viral content expert. Analyze and rate from 0-100 with tips.';
    
    try {
      if (this.ollamaAvailable) {
        const result = await this.generateWithOllama(systemPrompt, prompt);
        return this.parseViralityResult(result);
      } else if (GEMINI_API_KEY) {
        const result = await this.generateWithGemini(systemPrompt, prompt);
        return this.parseViralityResult(result);
      }
    } catch (error) {
      console.error('Error analyzing virality:', error);
    }
    
    return { score: 75, tips: this.getDefaultTips() };
  }

  async generateImagePrompt(description: string): Promise<string> {
    const prompt = `Create a detailed image generation prompt for: ${description}`;
    const systemPrompt = 'You are an expert at creating prompts for AI image generators. Be detailed and specific.';
    
    if (this.ollamaAvailable) {
      return this.generateWithOllama(systemPrompt, prompt);
    } else if (GEMINI_API_KEY) {
      return this.generateWithGemini(systemPrompt, prompt);
    }
    
    return description;
  }

  async chat(message: string, context?: string): Promise<string> {
    const systemPrompt = context 
      ? `You are VORTEX AI Assistant, a helpful social media management assistant. Context: ${context}`
      : 'You are VORTEX AI Assistant, a helpful social media management assistant.';
    
    if (this.ollamaAvailable) {
      return this.generateWithOllama(systemPrompt, message);
    } else if (GEMINI_API_KEY) {
      return this.generateWithGemini(systemPrompt, message);
    }
    
    return 'AI services are not configured. Please set up Ollama or Gemini API.';
  }

  private async generateWithOllama(systemPrompt: string, userPrompt: string): Promise<string> {
    try {
      const response = await axios.post<OllamaResponse>(
        `${OLLAMA_HOST}/api/generate`,
        {
          model: process.env.OLLAMA_MODEL || 'llama3.2',
          prompt: `${systemPrompt}\n\nUser: ${userPrompt}\n\nResponse:`,
          stream: false,
        },
        { timeout: 60000 }
      );
      return response.data.response.trim();
    } catch (error) {
      console.error('Ollama generation error:', error);
      throw error;
    }
  }

  private async generateWithGemini(systemPrompt: string, userPrompt: string): Promise<string> {
    try {
      const response = await axios.post<GeminiResponse>(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
        {
          contents: [{
            parts: [{ text: `${systemPrompt}\n\nUser: ${userPrompt}` }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
          }
        },
        { timeout: 60000 }
      );
      
      const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text;
      return text || 'No response generated';
    } catch (error) {
      console.error('Gemini generation error:', error);
      throw error;
    }
  }

  private getCaptionSystemPrompt(platform?: string): string {
    const platformSpecific = platform ? `Target platform: ${platform}. Adapt tone and length accordingly.` : '';
    return `You are a viral social media caption expert. Create engaging, attention-grabbing captions that maximize engagement. ${platformSpecific} Keep it concise but compelling.`;
  }

  private getScriptSystemPrompt(platform?: string): string {
    const platformSpecific = platform ? `Target platform: ${platform}.` : '';
    return `You are a professional video script writer. Create engaging, well-structured video scripts. ${platformSpecific} Include hook, main content, and call to action.`;
  }

  private parseViralityResult(result: string): { score: number; tips: string[] } {
    const scoreMatch = result.match(/(\d+)\/?100?/);
    const score = scoreMatch ? parseInt(scoreMatch[1]) : 70;
    
    const tipsMatch = result.match(/tips?[:\s]+(.+)/i);
    const tips = tipsMatch 
      ? tipsMatch[1].split(/[.,]/).filter(t => t.trim()).slice(0, 3)
      : this.getDefaultTips();
    
    return { score: Math.min(100, Math.max(0, score)), tips };
  }

  private generateFallbackCaption(prompt: string, platform?: string): string {
    const templates = [
      `🔥 ${prompt} - Don't miss this! #viral #fyp`,
      `POV: ${prompt} 🎯 #trending #contentcreator`,
      `✨ ${prompt} Here's what you need to know...`,
      `Wait for it... ${prompt} 👀 #mustwatch`,
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  }

  private getDefaultHashtags(platform?: string): string[] {
    const defaults = ['#viral', '#fyp', '#reels', '#trending2026', '#contentcreator', '#shorts', '#explore', '#growth'];
    if (platform === 'TikTok') return ['#fyp', '#viral', '#trending', ...defaults.slice(0, 5)];
    if (platform === 'Instagram') return ['#reels', '#instagood', '#trending', ...defaults.slice(0, 5)];
    return defaults;
  }

  private getFallbackScript(topic: string, platform?: string): string {
    return `HOOK (0-3s): Wait until you see this ${topic}! 🎬

BODY (3-15s): Today we're diving into ${topic}. Here's what you need to know...

CTA (15s): Like and follow for more content like this! 🔔`;
  }

  private getDefaultTips(): string[] {
    return [
      'Use trending sounds and hashtags',
      'Post during peak engagement hours',
      'Create a strong hook in first 2 seconds',
      'Add 5-9 relevant hashtags',
    ];
  }

  getStatus(): { ollama: boolean; gemini: boolean } {
    return {
      ollama: this.ollamaAvailable,
      gemini: !!GEMINI_API_KEY,
    };
  }
}

export const aiService = new AIService();
