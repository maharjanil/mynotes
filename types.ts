
export interface Note {
  id: string;
  title: string;
  text: string;
  color: string;
  isFavorite: boolean;
  createdAt: number;
}

export type Theme = 'light' | 'dark';

export enum Page {
  Home = 'home',
  Favorites = 'favorites',
  About = 'about'
}

export interface SyncStatus {
  lastSync: number | null;
  isSyncing: boolean;
  error: string | null;
}

export interface UserProfile {
  uid: string;
  username: string;
  email: string;
  photoUrl?: string;
  authProvider: 'firebase_email';
}
