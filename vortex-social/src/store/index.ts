import { create } from 'zustand';

export interface SocialAccount {
  id: string;
  platform: 'tiktok' | 'instagram' | 'youtube' | 'twitter' | 'facebook';
  username: string;
  followers: number;
  avatar?: string;
  status: 'connected' | 'error' | 'rate-limited';
}

export interface ScheduledPost {
  id: string;
  title: string;
  platform: string;
  scheduledAt: Date;
  status: 'scheduled' | 'published' | 'failed' | 'live';
}

export interface Hashtag {
  tag: string;
  virality: number;
  type: 'hot' | 'trending' | 'normal';
}

interface AppState {
  activePage: string;
  setActivePage: (page: string) => void;
  
  accounts: SocialAccount[];
  addAccount: (account: SocialAccount) => void;
  removeAccount: (id: string) => void;
  
  scheduledPosts: ScheduledPost[];
  addPost: (post: ScheduledPost) => void;
  removePost: (id: string) => void;
  
  hashtags: Hashtag[];
  setHashtags: (hashtags: Hashtag[]) => void;
  
  aiScore: {
    viralPotential: number;
    estimatedReach: number;
    engagementRate: number;
  };
  setAiScore: (score: Partial<AppState['aiScore']>) => void;
}

export const useStore = create<AppState>((set) => ({
  activePage: 'dashboard',
  setActivePage: (page) => set({ activePage: page }),
  
  accounts: [
    { id: '1', platform: 'tiktok', username: '@youraccount', followers: 1200000, status: 'connected' },
    { id: '2', platform: 'instagram', username: '@youraccount', followers: 876000, status: 'connected' },
    { id: '3', platform: 'youtube', username: '@youraccount', followers: 340000, status: 'connected' },
    { id: '4', platform: 'twitter', username: '@youraccount', followers: 92000, status: 'rate-limited' },
  ],
  addAccount: (account) => set((state) => ({ accounts: [...state.accounts, account] })),
  removeAccount: (id) => set((state) => ({ accounts: state.accounts.filter(a => a.id !== id) })),
  
  scheduledPosts: [
    { id: '1', title: 'Summer Vlog — Behind The Scenes', platform: 'tiktok,instagram', scheduledAt: new Date(), status: 'live' },
    { id: '2', title: 'Product Review — Tech Unboxing', platform: 'youtube', scheduledAt: new Date(), status: 'scheduled' },
    { id: '3', title: 'Day In My Life Montage #2', platform: 'all', scheduledAt: new Date(), status: 'scheduled' },
    { id: '4', title: 'Cooking Tutorial — 5-Min Meal', platform: 'all', scheduledAt: new Date(), status: 'published' },
  ],
  addPost: (post) => set((state) => ({ scheduledPosts: [...state.scheduledPosts, post] })),
  removePost: (id) => set((state) => ({ scheduledPosts: state.scheduledPosts.filter(p => p.id !== id) })),
  
  hashtags: [
    { tag: '#viral', virality: 95, type: 'hot' },
    { tag: '#trending2026', virality: 88, type: 'trending' },
    { tag: '#fyp', virality: 92, type: 'hot' },
    { tag: '#reels', virality: 85, type: 'hot' },
    { tag: '#contentcreator', virality: 78, type: 'normal' },
    { tag: '#growth', virality: 72, type: 'trending' },
    { tag: '#shorts', virality: 80, type: 'normal' },
    { tag: '#explore', virality: 90, type: 'hot' },
    { tag: '#socialmedia', virality: 65, type: 'normal' },
    { tag: '#algorithm', virality: 70, type: 'trending' },
  ],
  setHashtags: (hashtags) => set({ hashtags }),
  
  aiScore: {
    viralPotential: 92,
    estimatedReach: 78,
    engagementRate: 85,
  },
  setAiScore: (score) => set((state) => ({ aiScore: { ...state.aiScore, ...score } })),
}));
