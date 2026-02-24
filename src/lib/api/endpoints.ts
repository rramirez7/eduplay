/**
 * API endpoint constants
 */

export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    VERIFY_EMAIL: '/api/auth/verify-email',
    CONSENT: '/api/auth/consent',
    REFRESH: '/api/auth/refresh',
  },

  // Users
  USERS: {
    PROFILE: '/api/users/profile',
    CHILDREN: '/api/users/children',
    SETTINGS: '/api/users/settings',
    UPDATE_PROFILE: '/api/users/profile/update',
    ADD_CHILD: '/api/users/children/add',
    DELETE_CHILD: (childId: string) => `/api/users/children/${childId}`,
  },

  // Games
  GAMES: {
    LIST: '/api/games',
    DETAIL: (gameId: string) => `/api/games/${gameId}`,
    PROGRESS: (gameId: string) => `/api/games/${gameId}/progress`,
    SCORES: (gameId: string) => `/api/games/${gameId}/scores`,
    SUBMIT_SCORE: (gameId: string) => `/api/games/${gameId}/scores`,
    LEADERBOARD: (gameId: string) => `/api/games/${gameId}/leaderboard`,
  },

  // Progress
  PROGRESS: {
    OVERVIEW: '/api/progress/overview',
    CHILD: (childId: string) => `/api/progress/child/${childId}`,
    SUBJECT: (childId: string, subject: string) =>
      `/api/progress/child/${childId}/subject/${subject}`,
  },

  // Analytics
  ANALYTICS: {
    DASHBOARD: '/api/analytics/dashboard',
    DETAILED: '/api/analytics/detailed',
  },
} as const;
