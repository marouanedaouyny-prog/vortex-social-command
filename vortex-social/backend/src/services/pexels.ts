import axios from 'axios';

const PEXELS_API_KEY = process.env.PEXELS_API_KEY || '';
const PEXELS_BASE_URL = 'https://api.pexels.com/v1';

export interface PexelsVideo {
  id: number;
  width: number;
  height: number;
  duration: number;
  url: string;
  image: string;
  user: {
    id: number;
    name: string;
    url: string;
  };
  video_files: {
    id: number;
    quality: string;
    file_type: string;
    width: number;
    height: number;
    fps: number | null;
    link: string;
  }[];
  video_pictures: {
    id: number;
    picture: string;
    nr: number;
  }[];
}

export interface PexelsSearchResponse {
  page: number;
  per_page: number;
  videos: PexelsVideo[];
  total_results: number;
  next_page?: string;
}

export interface VideoDownloadResult {
  downloadUrl: string;
  width: number;
  height: number;
  duration: number;
  fileSize: number;
}

export class PexelsService {
  private apiKey: string;
  private isConfigured: boolean;

  constructor() {
    this.apiKey = PEXELS_API_KEY;
    this.isConfigured = !!PEXELS_API_KEY;
    if (!this.isConfigured) {
      console.log('Pexels API: Not configured - Set PEXELS_API_KEY');
    }
  }

  async searchVideos(
    query: string,
    options: {
      per_page?: number;
      page?: number;
      orientation?: 'landscape' | 'portrait' | 'square';
      size?: 'small' | 'medium' | 'large';
      min_width?: number;
      min_height?: number;
      min_duration?: number;
      max_duration?: number;
    } = {}
  ): Promise<PexelsSearchResponse> {
    if (!this.isConfigured) {
      return this.getMockVideos(query);
    }

    try {
      const params = new URLSearchParams({
        query,
        per_page: String(options.per_page || 15),
        page: String(options.page || 1),
      });

      if (options.orientation) params.append('orientation', options.orientation);
      if (options.size) params.append('size', options.size);
      if (options.min_width) params.append('min_width', String(options.min_width));
      if (options.min_height) params.append('min_height', String(options.min_height));
      if (options.min_duration) params.append('min_duration', String(options.min_duration));
      if (options.max_duration) params.append('max_duration', String(options.max_duration));

      const response = await axios.get<PexelsSearchResponse>(
        `${PEXELS_BASE_URL}/videos/search?${params}`,
        {
          headers: {
            Authorization: this.apiKey,
          },
          timeout: 30000,
        }
      );

      return response.data;
    } catch (error) {
      console.error('Pexels search error:', error);
      return this.getMockVideos(query);
    }
  }

  async getPopularVideos(
    options: {
      per_page?: number;
      page?: number;
      min_duration?: number;
      max_duration?: number;
    } = {}
  ): Promise<PexelsSearchResponse> {
    if (!this.isConfigured) {
      return this.getMockVideos('popular');
    }

    try {
      const params = new URLSearchParams({
        per_page: String(options.per_page || 15),
        page: String(options.page || 1),
      });

      if (options.min_duration) params.append('min_duration', String(options.min_duration));
      if (options.max_duration) params.append('max_duration', String(options.max_duration));

      const response = await axios.get<PexelsSearchResponse>(
        `${PEXELS_BASE_URL}/videos/popular?${params}`,
        {
          headers: {
            Authorization: this.apiKey,
          },
          timeout: 30000,
        }
      );

      return response.data;
    } catch (error) {
      console.error('Pexels popular error:', error);
      return this.getMockVideos('popular');
    }
  }

  async getVideoById(id: number): Promise<PexelsVideo | null> {
    if (!this.isConfigured) {
      const mock = this.getMockVideos('test');
      return mock.videos[0] || null;
    }

    try {
      const response = await axios.get<PexelsVideo>(
        `${PEXELS_BASE_URL}/videos/videos/${id}`,
        {
          headers: {
            Authorization: this.apiKey,
          },
          timeout: 30000,
        }
      );
      return response.data;
    } catch (error) {
      console.error('Pexels get video error:', error);
      return null;
    }
  }

  async getDownloadUrl(video: PexelsVideo, quality: 'hd' | 'sd' | 'full_hd' | '4k' = 'hd'): Promise<VideoDownloadResult | null> {
    const qualityMap: { [key: string]: string } = {
      'sd': 'sd',
      'hd': 'hd',
      'full_hd': 'full_hd',
      '4k': '4k',
    };

    const targetQuality = qualityMap[quality];
    const videoFile = video.video_files.find(f => f.quality === targetQuality) 
      || video.video_files[0];

    if (!videoFile) return null;

    return {
      downloadUrl: videoFile.link,
      width: videoFile.width,
      height: videoFile.height,
      duration: video.duration,
      fileSize: 0,
    };
  }

  async searchVideosByCategory(category: string): Promise<PexelsSearchResponse> {
    const categoryQueries: { [key: string]: string } = {
      'nature': 'nature landscape mountains',
      'technology': 'technology coding computer',
      'business': 'business meeting office',
      'travel': 'travel adventure exploration',
      'food': 'food cooking delicious',
      'fitness': 'fitness workout exercise',
      'music': 'music concert party',
      'fashion': 'fashion model style',
      'animals': 'animals wildlife nature',
      'abstract': 'abstract colorful patterns',
    };

    const query = categoryQueries[category.toLowerCase()] || category;
    return this.searchVideos(query, { per_page: 15 });
  }

  getStatus(): { configured: boolean } {
    return {
      configured: this.isConfigured,
    };
  }

  private getMockVideos(query: string): PexelsSearchResponse {
    const mockVideos: PexelsVideo[] = [
      {
        id: 1,
        width: 1920,
        height: 1080,
        duration: 15,
        url: 'https://www.pexels.com/video/1/',
        image: 'https://images.pexels.com/videos/1/free-video-1.jpg',
        user: { id: 1, name: 'Demo User', url: 'https://pexels.com' },
        video_files: [
          { id: 1, quality: 'hd', file_type: 'video/mp4', width: 1920, height: 1080, fps: 30, link: 'https://example.com/video1.mp4' }
        ],
        video_pictures: [{ id: 1, picture: 'https://images.pexels.com/videos/1/pictures/preview-0.jpg', nr: 0 }],
      },
      {
        id: 2,
        width: 1920,
        height: 1080,
        duration: 20,
        url: 'https://www.pexels.com/video/2/',
        image: 'https://images.pexels.com/videos/2/free-video-2.jpg',
        user: { id: 2, name: 'Demo User', url: 'https://pexels.com' },
        video_files: [
          { id: 2, quality: 'hd', file_type: 'video/mp4', width: 1920, height: 1080, fps: 30, link: 'https://example.com/video2.mp4' }
        ],
        video_pictures: [{ id: 2, picture: 'https://images.pexels.com/videos/2/pictures/preview-0.jpg', nr: 0 }],
      },
      {
        id: 3,
        width: 1920,
        height: 1080,
        duration: 30,
        url: 'https://www.pexels.com/video/3/',
        image: 'https://images.pexels.com/videos/3/free-video-3.jpg',
        user: { id: 3, name: 'Demo User', url: 'https://pexels.com' },
        video_files: [
          { id: 3, quality: 'hd', file_type: 'video/mp4', width: 1920, height: 1080, fps: 30, link: 'https://example.com/video3.mp4' }
        ],
        video_pictures: [{ id: 3, picture: 'https://images.pexels.com/videos/3/pictures/preview-0.jpg', nr: 0 }],
      },
    ];

    return {
      page: 1,
      per_page: 15,
      videos: mockVideos,
      total_results: 3,
    };
  }
}

export const pexelsService = new PexelsService();
