const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('vortex_token', token);
    } else {
      localStorage.removeItem('vortex_token');
    }
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = typeof window !== 'undefined' ? localStorage.getItem('vortex_token') : null;
    }
    return this.token;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Auth
  async register(email: string, password: string, name?: string) {
    const data = await this.request<{ user: any; token: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
    this.setToken(data.token);
    return data;
  }

  async login(email: string, password: string) {
    const data = await this.request<{ user: any; token: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    return data;
  }

  async getMe() {
    return this.request<{ user: any }>('/api/auth/me');
  }

  logout() {
    this.setToken(null);
  }

  // Accounts
  async getAccounts() {
    return this.request<{ accounts: any[] }>('/api/accounts');
  }

  async connectAccount(account: {
    platform: string;
    platformUserId: string;
    username: string;
    accessToken: string;
    refreshToken?: string;
    avatar?: string;
    followers?: number;
  }) {
    return this.request<{ account: any }>('/api/accounts/connect', {
      method: 'POST',
      body: JSON.stringify(account),
    });
  }

  async deleteAccount(id: string) {
    return this.request<{ success: boolean }>(`/api/accounts/${id}`, {
      method: 'DELETE',
    });
  }

  async refreshAccount(id: string) {
    return this.request<{ account: any }>(`/api/accounts/${id}/refresh`, {
      method: 'POST',
    });
  }

  async getAccountAnalytics(id: string, from?: string, to?: string) {
    const params = new URLSearchParams();
    if (from) params.append('from', from);
    if (to) params.append('to', to);
    return this.request<{ analytics: any[] }>(`/api/accounts/${id}/analytics?${params}`);
  }

  // Posts
  async getPosts(params?: { status?: string; platform?: string; limit?: number; offset?: number }) {
    const query = new URLSearchParams();
    if (params?.status) query.append('status', params.status);
    if (params?.platform) query.append('platform', params.platform);
    if (params?.limit) query.append('limit', String(params.limit));
    if (params?.offset) query.append('offset', String(params.offset));
    return this.request<{ posts: any[] }>(`/api/posts?${query}`);
  }

  async getCalendarPosts(month: number, year: number) {
    return this.request<{ posts: any[] }>(`/api/posts/calendar?month=${month}&year=${year}`);
  }

  async getPost(id: string) {
    return this.request<{ post: any }>(`/api/posts/${id}`);
  }

  async createPost(post: {
    title: string;
    caption?: string;
    mediaUrl?: string;
    mediaType?: string;
    platforms: string[];
    scheduledAt?: string;
    status?: string;
  }) {
    return this.request<{ post: any }>('/api/posts', {
      method: 'POST',
      body: JSON.stringify(post),
    });
  }

  async updatePost(id: string, data: {
    title?: string;
    caption?: string;
    mediaUrl?: string;
    platforms?: string[];
    status?: string;
    scheduledAt?: string;
  }) {
    return this.request<{ success: boolean }>(`/api/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deletePost(id: string) {
    return this.request<{ success: boolean }>(`/api/posts/${id}`, {
      method: 'DELETE',
    });
  }

  async publishPost(id: string) {
    return this.request<{ post: any }>(`/api/posts/${id}/publish`, {
      method: 'POST',
    });
  }

  // Analytics
  async getOverview(from?: string, to?: string) {
    const params = new URLSearchParams();
    if (from) params.append('from', from);
    if (to) params.append('to', to);
    return this.request<{ overview: any }>(`/api/analytics/overview?${params}`);
  }

  async getGrowth(accountId?: string, period = '30d') {
    const params = new URLSearchParams({ period });
    if (accountId) params.append('accountId', accountId);
    return this.request<{ growth: any[] }>(`/api/analytics/growth?${params}`);
  }

  async getTopPosts(limit = 10) {
    return this.request<{ posts: any[] }>(`/api/analytics/top-posts?limit=${limit}`);
  }

  async getAudience() {
    return this.request<{ audience: any }>('/api/analytics/audience');
  }

  // Hashtags
  async getTrendingHashtags(platform?: string, category?: string, limit = 20) {
    const params = new URLSearchParams();
    if (platform) params.append('platform', platform);
    if (category) params.append('category', category);
    params.append('limit', String(limit));
    return this.request<{ trending: any[] }>(`/api/hashtags/trending?${params}`);
  }

  async getSavedHashtags() {
    return this.request<{ sets: any[] }>('/api/hashtags/saved');
  }

  async saveHashtags(name: string, tags: string[]) {
    return this.request<{ set: any }>('/api/hashtags/save', {
      method: 'POST',
      body: JSON.stringify({ name, tags }),
    });
  }

  async deleteHashtags(id: string) {
    return this.request<{ success: boolean }>(`/api/hashtags/${id}`, {
      method: 'DELETE',
    });
  }

  async recommendHashtags(content: string, platform?: string, count = 10) {
    return this.request<{ recommendations: any[] }>('/api/hashtags/recommend', {
      method: 'POST',
      body: JSON.stringify({ content, platform, count }),
    });
  }

  // Notifications
  async getNotifications(unreadOnly = false, limit = 50) {
    return this.request<{ notifications: any[]; unreadCount: number }>(
      `/api/notifications?unreadOnly=${unreadOnly}&limit=${limit}`
    );
  }

  async markAsRead(id: string) {
    return this.request<{ success: boolean }>(`/api/notifications/${id}/read`, {
      method: 'PUT',
    });
  }

  async markAllAsRead() {
    return this.request<{ success: boolean }>('/api/notifications/read-all', {
      method: 'PUT',
    });
  }

  async clearNotifications() {
    return this.request<{ success: boolean }>('/api/notifications/all', {
      method: 'DELETE',
    });
  }

  // AI Services
  async getAIStatus() {
    return this.request<{ success: boolean; data: { ollama: boolean; gemini: boolean } }>('/api/ai/status');
  }

  async generateCaption(prompt: string, platform?: string) {
    return this.request<{ success: boolean; data: string }>('/api/ai/caption', {
      method: 'POST',
      body: JSON.stringify({ prompt, platform }),
    });
  }

  async generateHashtags(content: string, platform?: string) {
    return this.request<{ success: boolean; data: string[] }>('/api/ai/hashtags', {
      method: 'POST',
      body: JSON.stringify({ content, platform }),
    });
  }

  async generateScript(topic: string, duration?: number, platform?: string) {
    return this.request<{ success: boolean; data: string }>('/api/ai/script', {
      method: 'POST',
      body: JSON.stringify({ topic, duration, platform }),
    });
  }

  async analyzeVirality(content: string, platform?: string) {
    return this.request<{ success: boolean; data: { score: number; tips: string[] } }>('/api/ai/virality', {
      method: 'POST',
      body: JSON.stringify({ content, platform }),
    });
  }

  async generateImagePrompt(description: string) {
    return this.request<{ success: boolean; data: string }>('/api/ai/image-prompt', {
      method: 'POST',
      body: JSON.stringify({ description }),
    });
  }

  async chatWithAI(message: string, context?: string) {
    return this.request<{ success: boolean; data: string }>('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, context }),
    });
  }

  // Pexels Stock Videos
  async getPexelsStatus() {
    return this.request<{ success: boolean; data: { configured: boolean } }>('/api/pexels/status');
  }

  async searchVideos(query: string, options?: {
    per_page?: number;
    page?: number;
    orientation?: 'landscape' | 'portrait' | 'square';
    size?: 'small' | 'medium' | 'large';
    min_duration?: number;
    max_duration?: number;
  }) {
    const params = new URLSearchParams({ query: String(query) });
    if (options?.per_page) params.append('per_page', String(options.per_page));
    if (options?.page) params.append('page', String(options.page));
    if (options?.orientation) params.append('orientation', options.orientation);
    if (options?.size) params.append('size', options.size);
    if (options?.min_duration) params.append('min_duration', String(options.min_duration));
    if (options?.max_duration) params.append('max_duration', String(options.max_duration));
    return this.request<{ success: boolean; data: any }>(`/api/pexels/search?${params}`);
  }

  async getPopularVideos(options?: {
    per_page?: number;
    page?: number;
    min_duration?: number;
    max_duration?: number;
  }) {
    const params = new URLSearchParams();
    if (options?.per_page) params.append('per_page', String(options.per_page));
    if (options?.page) params.append('page', String(options.page));
    if (options?.min_duration) params.append('min_duration', String(options.min_duration));
    if (options?.max_duration) params.append('max_duration', String(options.max_duration));
    return this.request<{ success: boolean; data: any }>(`/api/pexels/popular?${params}`);
  }

  async getVideosByCategory(category: string) {
    return this.request<{ success: boolean; data: any }>(`/api/pexels/category/${category}`);
  }

  async getVideoById(id: number) {
    return this.request<{ success: boolean; data: any }>(`/api/pexels/video/${id}`);
  }

  async getVideoDownload(id: number, quality?: 'hd' | 'sd' | 'full_hd' | '4k') {
    const params = quality ? `?quality=${quality}` : '';
    return this.request<{ success: boolean; data: any }>(`/api/pexels/download/${id}${params}`);
  }
}

export const api = new ApiClient();
export default api;
