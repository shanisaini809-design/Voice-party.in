export type ViewState = 'splash' | 'login' | 'main' | 'room';
export type MainTab = 'home' | 'explore' | 'inbox' | 'wallet' | 'profile';

export interface User {
  id: string;
  username: string;
  avatar: string;
  level: number;
  vip: boolean;
  followers?: number;
  following?: number;
  friends?: number;
  bio?: string;
  country?: string;
  achievements?: string[];
  isAdmin?: boolean;
}

export interface Room {
  id: string;
  name: string;
  host: User;
  theme: 'neon' | 'royal' | 'gaming' | 'space' | 'luxury';
  onlineUsers: number;
  tags: string[];
  coverImage: string;
  isPrivate?: boolean;
  password?: string;
}

export interface Seat {
  id: string;
  user: User | null;
  isLocked: boolean;
  isMuted: boolean;
  isSpeaking: boolean;
  type: 'host' | 'co-host' | 'guest';
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  video?: string;
  likes: number;
  comments: number;
  shares: number;
  timeAgo: string;
  isLikedByMe?: boolean;
  isSavedByMe?: boolean;
  location?: string;
  hashtags?: string[];
}
