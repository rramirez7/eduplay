/**
 * Central type definitions for EduPlay
 */

// User Types
export interface BaseUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ParentUser extends BaseUser {
  role: 'parent';
  children: ChildUser[];
  hasCOPPAConsent: boolean;
  consentExpiresAt?: string;
}

export interface ChildUser extends BaseUser {
  role: 'child';
  parentId: string;
  dateOfBirth: string;
  ageBracket: AgeBracket;
  totalXP: number;
  level: number;
  age?: number;
  avatarUrl?: string;
}

export type User = ParentUser | ChildUser;
export type Child = ChildUser;

// Game Types
export type Subject = 'Math' | 'Science' | 'Reading' | 'Art';

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type AgeBracket = '4-6' | '7-9' | '10-12' | '13+';

export interface Game {
  id: string;
  title: string;
  description: string;
  subject: Subject;
  imageUrl?: string;
  thumbnailEmoji?: string;
  minAge?: number;
  maxAge?: number;
  difficulty?: string;
  rating?: number;
  playCount?: number;
  ageRange?: AgeBracket;
  minDifficulty?: DifficultyLevel;
  maxDifficulty?: DifficultyLevel;
  duration?: number;
  maxScore?: number;
  instructions?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface GameSession {
  id: string;
  gameId: string;
  childId: string;
  startedAt: string;
  completedAt?: string;
  score: number;
  difficulty: DifficultyLevel;
  timeSpent: number;
  questionsAnswered: number;
  correctAnswers: number;
  status: 'in-progress' | 'completed' | 'abandoned';
}

export interface GameProgress {
  id: string;
  childId: string;
  gameId: string;
  totalSessions: number;
  totalScore: number;
  bestScore: number;
  averageScore: number;
  currentDifficulty: DifficultyLevel;
  lastPlayedAt: string;
  lastScore: number;
}

export interface GameScore {
  id: string;
  gameId: string;
  childId: string;
  score: number;
  maxScore: number;
  difficulty: DifficultyLevel;
  recordedAt: string;
  sessionId: string;
}

// Achievement Type
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  childId: string;
  unlockedAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
  dateOfBirth: string;
  acceptTerms: boolean;
}

export interface ChildProfileForm {
  name: string;
  dateOfBirth: string;
  parentConsent: boolean;
}

// Progress Types
export interface ChildProgress {
  childId: string;
  childName: string;
  level: number;
  totalXP: number;
  subjectProgress: {
    [key: string]: SubjectProgress;
  };
  recentSessions: GameSession[];
}

export interface SubjectProgress {
  subject: Subject;
  gamesCompleted: number;
  averageScore: number;
  totalTimeSpent: number;
  averageDifficulty: DifficultyLevel;
}

// Settings Types
export interface UserSettings {
  userId: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  theme: 'light' | 'dark';
  language: 'en' | 'es' | 'fr' | 'de';
  privateProfile: boolean;
}

// Leaderboard Types
export interface LeaderboardEntry {
  rank: number;
  childName: string;
  score: number;
  difficulty: DifficultyLevel;
  recordedAt: string;
}

export interface GameLeaderboard {
  gameId: string;
  entries: LeaderboardEntry[];
  totalEntries: number;
}
