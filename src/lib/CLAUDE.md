# EduPlay src/lib Business Logic and Utilities Context

## Library Organization

The `lib/` directory contains all business logic, utilities, and integrations that are NOT tied to specific routes. Organized by concern: API communication, authentication, game mechanics, and utilities.

---

## API Client (lib/api/)

### client.ts
Generic fetch wrapper that handles authentication and error handling.

```typescript
export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.loadToken();
  }

  private loadToken() {
    // Load JWT from httpOnly cookie via API endpoint
    // or from session storage
  }

  async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    path: string,
    body?: Record<string, any>
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(this.token && { 'Authorization': `Bearer ${this.token}` }),
        },
        body: body ? JSON.stringify(body) : undefined,
        credentials: 'include', // Include httpOnly cookies
      });

      if (!response.ok) {
        const error = await response.json();
        return { error: error.message || 'An error occurred' };
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      console.error(`API error: ${method} ${path}`, error);
      return { error: 'Network error. Please try again.' };
    }
  }

  async get<T>(path: string): Promise<ApiResponse<T>> {
    return this.request<T>('GET', path);
  }

  async post<T>(path: string, body: Record<string, any>): Promise<ApiResponse<T>> {
    return this.request<T>('POST', path, body);
  }

  async put<T>(path: string, body: Record<string, any>): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', path, body);
  }

  async delete<T>(path: string): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', path);
  }
}

export const apiClient = new ApiClient(process.env.NEXT_PUBLIC_API_URL || '');
```

### endpoints.ts
Constants for all API routes.

```typescript
export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    VERIFY_CONSENT: '/api/auth/verify-consent',
    VERIFY_PAYMENT: '/api/auth/verify-payment',
    VERIFY_ID: '/api/auth/verify-id',
  },
  
  // Users
  USERS: {
    ME: '/api/users/me',
    UPDATE: '/api/users/update',
    CHANGE_PASSWORD: '/api/users/change-password',
  },
  
  // Profiles
  PROFILES: {
    LIST: '/api/profiles',
    GET: (id: string) => `/api/profiles/${id}`,
    CREATE: '/api/profiles',
    UPDATE: (id: string) => `/api/profiles/${id}`,
    DELETE: (id: string) => `/api/profiles/${id}`,
  },
  
  // Games
  GAMES: {
    LIST: '/api/games',
    GET: (id: string) => `/api/games/${id}`,
    CONFIG: (id: string) => `/api/games/${id}/config`,
  },
  
  // Game Sessions
  SESSIONS: {
    CREATE: '/api/sessions',
    SAVE: (id: string) => `/api/sessions/${id}`,
    GET: (id: string) => `/api/sessions/${id}`,
  },
  
  // Performance
  PERFORMANCE: {
    GET: (childId: string, gameId: string) => `/api/performance/${childId}/${gameId}`,
    UPDATE: '/api/performance',
  },
} as const;
```

---

## Authentication (lib/auth/)

### session.ts
JWT session management with httpOnly cookies.

```typescript
export interface Session {
  sessionId: string;
  parentId: string;
  childId?: string;
  email?: string;
  childNickname?: string;
  age?: number;
  role: 'parent' | 'child';
  consentVerified: boolean;
  expiresAt: number;
}

const SESSION_DURATION_PARENT = 24 * 60 * 60 * 1000; // 24 hours
const SESSION_DURATION_CHILD = 60 * 60 * 1000; // 1 hour (configurable)

export const getSession = async (): Promise<Session | null> => {
  try {
    // Retrieve from httpOnly cookie via server-side session API
    const response = await fetch('/api/auth/session', {
      credentials: 'include',
    });

    if (!response.ok) return null;

    const session: Session = await response.json();

    // Check expiry
    if (session.expiresAt < Date.now()) {
      await destroySession();
      return null;
    }

    return session;
  } catch (error) {
    console.error('Failed to get session:', error);
    return null;
  }
};

export const createSession = async (payload: Partial<Session>): Promise<Session | null> => {
  try {
    const response = await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        expiresAt: Date.now() + (payload.role === 'parent' ? SESSION_DURATION_PARENT : SESSION_DURATION_CHILD),
      }),
      credentials: 'include',
    });

    if (!response.ok) return null;

    return response.json();
  } catch (error) {
    console.error('Failed to create session:', error);
    return null;
  }
};

export const destroySession = async (): Promise<void> => {
  try {
    await fetch('/api/auth/session', {
      method: 'DELETE',
      credentials: 'include',
    });
  } catch (error) {
    console.error('Failed to destroy session:', error);
  }
};

export const updateSession = async (updates: Partial<Session>): Promise<Session | null> => {
  try {
    const response = await fetch('/api/auth/session', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
      credentials: 'include',
    });

    if (!response.ok) return null;

    return response.json();
  } catch (error) {
    console.error('Failed to update session:', error);
    return null;
  }
};
```

### guards.ts
Route protection functions (server-side).

```typescript
import { redirect } from 'next/navigation';
import { getSession } from './session';

export const requireAuth = async (): Promise<Session> => {
  const session = await getSession();
  
  if (!session) {
    redirect('/login');
  }
  
  return session;
};

export const requireParent = async (): Promise<Session> => {
  const session = await requireAuth();
  
  if (session.role !== 'parent') {
    redirect('/login');
  }
  
  return session;
};

export const requireConsent = async (): Promise<Session> => {
  const session = await requireParent();
  
  if (!session.consentVerified) {
    redirect('/consent');
  }
  
  return session;
};

export const requireChild = async (): Promise<Session> => {
  const session = await requireAuth();
  
  if (session.role !== 'child' || !session.childId) {
    redirect('/login');
  }
  
  if (!session.consentVerified) {
    redirect('/consent');
  }
  
  return session;
};

// Client-side version for use client components
export const useRequireAuth = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const checkAuth = async () => {
      const session = await getSession();
      if (!session) {
        router.push('/login');
      } else {
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [router]);

  return { isAuthenticated, isLoading };
};
```

### validation.ts
Input validation for auth forms.

```typescript
export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export const validateEmail = (email: string): ValidationResult => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  return { valid: true };
};

export const validatePassword = (password: string): ValidationResult => {
  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters' };
  }
  
  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must contain an uppercase letter' };
  }
  
  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'Password must contain a number' };
  }
  
  return { valid: true };
};

export const validateAge = (age: number): ValidationResult => {
  if (age < 18) {
    return { valid: false, error: 'You must be at least 18 years old' };
  }
  
  if (age > 150) {
    return { valid: false, error: 'Please enter a valid age' };
  }
  
  return { valid: true };
};

export const validateChildName = (name: string): ValidationResult => {
  if (name.length < 2 || name.length > 20) {
    return { valid: false, error: 'Name must be 2-20 characters' };
  }
  
  if (name.includes('@')) {
    return { valid: false, error: 'Name cannot contain email characters' };
  }
  
  return { valid: true };
};

export const validateChildAge = (age: number): ValidationResult => {
  if (age < 4 || age > 12) {
    return { valid: false, error: 'Child must be between 4-12 years old' };
  }
  
  return { valid: true };
};
```

---

## Game Engine (lib/games/)

### engine.ts
Core game state management.

```typescript
export interface GameState {
  gameId: string;
  childId: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  score: number;
  xp: number;
  streak: number;
  timeRemaining: number;
  questionIndex: number;
  correctCount: number;
  totalAnswered: number;
}

export interface GameConfig {
  gameId: string;
  title: string;
  subject: 'Math' | 'Science' | 'Reading' | 'Art';
  baseScore: number;
  timeLimit: number;
  xpReward: number;
  minAge: number;
  maxAge: number;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export const initializeGame = (config: GameConfig, difficulty: 1 | 2 | 3 | 4 | 5): GameState => {
  return {
    gameId: config.gameId,
    childId: '',
    difficulty,
    score: 0,
    xp: 0,
    streak: 0,
    timeRemaining: config.timeLimit,
    questionIndex: 0,
    correctCount: 0,
    totalAnswered: 0,
  };
};

export const recordAnswer = (
  state: GameState,
  isCorrect: boolean,
  timeSpentSeconds: number,
  config: GameConfig
): GameState => {
  if (!isCorrect) {
    return {
      ...state,
      streak: 0,
      totalAnswered: state.totalAnswered + 1,
    };
  }

  const { calculateScore } = require('./scoring');
  const points = calculateScore(state.difficulty, timeSpentSeconds, state.streak);
  const xpGain = config.xpReward * (state.difficulty / 3);

  return {
    ...state,
    score: state.score + points,
    xp: state.xp + xpGain,
    streak: state.streak + 1,
    correctCount: state.correctCount + 1,
    totalAnswered: state.totalAnswered + 1,
  };
};

export const checkLevelUp = (xp: number): { leveledUp: boolean; newLevel: number; xpThreshold: number } => {
  const XP_TABLE = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500];
  
  let currentLevel = 1;
  for (let i = 0; i < XP_TABLE.length; i++) {
    if (xp >= XP_TABLE[i]) {
      currentLevel = i + 1;
    } else {
      break;
    }
  }

  const nextThreshold = XP_TABLE[currentLevel] || 4500;
  const leveledUp = currentLevel > (currentLevel - 1);

  return {
    leveledUp,
    newLevel: currentLevel,
    xpThreshold: nextThreshold,
  };
};
```

### difficulty.ts
Adaptive difficulty algorithm.

```typescript
export interface PlayerPerformance {
  childId: string;
  gameId: string;
  answerHistory: Array<{ correct: boolean; difficulty: 1 | 2 | 3 | 4 | 5 }>;
  currentDifficulty: 1 | 2 | 3 | 4 | 5;
  averageAccuracy: number;
  avgTimePerQuestion: number;
}

export const calculateNextDifficulty = (performance: PlayerPerformance): 1 | 2 | 3 | 4 | 5 => {
  const recentAnswers = performance.answerHistory.slice(-10);
  
  if (recentAnswers.length === 0) {
    return performance.currentDifficulty;
  }

  const recentAccuracy = recentAnswers.filter(a => a.correct).length / recentAnswers.length;
  const alpha = 0.3;
  const smoothedAccuracy = alpha * recentAccuracy + (1 - alpha) * performance.averageAccuracy;

  if (smoothedAccuracy > 0.8 && performance.currentDifficulty < 5) {
    return Math.min(performance.currentDifficulty + 1, 5) as 1 | 2 | 3 | 4 | 5;
  } else if (smoothedAccuracy < 0.5 && performance.currentDifficulty > 1) {
    return Math.max(performance.currentDifficulty - 1, 1) as 1 | 2 | 3 | 4 | 5;
  }

  return performance.currentDifficulty;
};
```

### scoring.ts
Scoring formula and XP table.

```typescript
export const XP_TABLE = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500];

export const calculateScore = (
  difficulty: 1 | 2 | 3 | 4 | 5,
  timeSpentSeconds: number,
  streak: number
): number => {
  const BASE_SCORE = 10;
  const difficultyMultiplier = 1 + (difficulty - 1) * 0.5; // 1, 1.5, 2, 2.5, 3
  const timeBonus = Math.max(1 + (30 - timeSpentSeconds) / 30, 0.5); // 0.5 to 2x
  const streakMultiplier = Math.min(1 + streak * 0.1, 2); // Capped at 2x

  return Math.floor(BASE_SCORE * difficultyMultiplier * timeBonus * streakMultiplier);
};
```

---

## Utilities (lib/utils/)

### cn.ts
Merge classNames with deduplication.

```typescript
export const cn = (...classes: (string | undefined | false)[]): string => {
  return classes
    .filter(Boolean)
    .join(' ')
    .split(' ')
    .filter((cls, idx, arr) => arr.indexOf(cls) === idx) // Deduplicate
    .join(' ');
};
```

### age.ts
Age bracket and appropriateness utilities.

```typescript
export type AgeBracket = 'early' | 'primary' | 'upper';

export const getBracket = (age: number): AgeBracket => {
  if (age >= 4 && age <= 6) return 'early';
  if (age >= 7 && age <= 9) return 'primary';
  if (age >= 10 && age <= 12) return 'upper';
  return 'primary';
};

export const isAgeAppropriate = (gameAges: number[], childAge: number): boolean => {
  const minAge = Math.min(...gameAges);
  const maxAge = Math.max(...gameAges);
  return childAge >= minAge && childAge <= maxAge;
};

export const getAgeBracketLabel = (bracket: AgeBracket): string => {
  const labels = {
    early: 'Ages 4-6',
    primary: 'Ages 7-9',
    upper: 'Ages 10-12',
  };
  return labels[bracket];
};
```

### validation.ts
General validation utilities.

```typescript
export const validateEmail = (email: string): { valid: boolean; error?: string } => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  return { valid: true };
};

export const validateRequired = (value: string, fieldName: string) => {
  if (!value || value.trim().length === 0) {
    return { valid: false, error: `${fieldName} is required` };
  }
  return { valid: true };
};

export const validateMinLength = (value: string, min: number, fieldName: string) => {
  if (value.length < min) {
    return { valid: false, error: `${fieldName} must be at least ${min} characters` };
  }
  return { valid: true };
};

export const validateMaxLength = (value: string, max: number, fieldName: string) => {
  if (value.length > max) {
    return { valid: false, error: `${fieldName} must not exceed ${max} characters` };
  }
  return { valid: true };
};
```

---

## Database Queries (Future: lib/db/)

When Prisma is integrated, database queries will live here.

```typescript
// lib/db/users.ts
export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

export const createUser = async (email: string, hashedPassword: string) => {
  return prisma.user.create({
    data: { email, password: hashedPassword },
  });
};

// lib/db/profiles.ts
export const getChildProfiles = async (parentId: string) => {
  return prisma.childProfile.findMany({
    where: { parentId },
    include: { gameHistory: { take: 10 } },
  });
};
```

---

## Key Principles

1. **No Side Effects in Lib**: Pure functions or controlled async operations
2. **Error Handling**: Always return `{ data?, error? }` pattern
3. **Type Safety**: All functions have explicit parameter and return types
4. **Reusability**: Functions can be used in both server and client components
5. **No React Hooks in Shared Lib**: Keep hooks in components or client-side utilities
6. **Validation Server-Side**: Always validate input on the backend
7. **Session Security**: Use httpOnly cookies, never expose tokens to client JS

This lib/ directory is the heart of EduPlay's business logic and should be thoroughly tested.
