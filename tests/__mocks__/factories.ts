/**
 * Test data factories for creating mock objects
 */

import {
  ParentUser,
  ChildUser,
  Game,
  GameSession,
  DifficultyLevel,
  AgeBracket,
} from '@/types';

/**
 * Create a mock parent user with optional overrides
 */
export function createMockUser(overrides?: Partial<ParentUser>): ParentUser {
  return {
    id: 'parent-1',
    email: 'parent@example.com',
    name: 'John Parent',
    avatar: 'https://example.com/avatar.jpg',
    role: 'parent',
    children: [],
    hasCOPPAConsent: true,
    consentExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

/**
 * Create a mock child user with optional overrides
 */
export function createMockChild(overrides?: Partial<ChildUser>): ChildUser {
  const today = new Date();
  const birthDate = new Date(today.getFullYear() - 8, today.getMonth(), today.getDate());

  return {
    id: 'child-1',
    email: 'child@example.com',
    name: 'Emma',
    avatar: 'https://example.com/child-avatar.jpg',
    role: 'child',
    parentId: 'parent-1',
    dateOfBirth: birthDate.toISOString().split('T')[0],
    ageBracket: '7-9' as AgeBracket,
    totalXP: 500,
    level: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

/**
 * Create a mock game with optional overrides
 */
export function createMockGame(overrides?: Partial<Game>): Game {
  return {
    id: 'game-1',
    title: 'Math Quest',
    description: 'An exciting math adventure for young learners',
    subject: 'Math',
    ageRange: '7-9' as AgeBracket,
    minDifficulty: 1 as DifficultyLevel,
    maxDifficulty: 5 as DifficultyLevel,
    thumbnailEmoji: '🧮',
    duration: 300,
    maxScore: 1000,
    instructions: 'Answer math questions correctly to progress.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

/**
 * Create a mock game session with optional overrides
 */
export function createMockGameSession(overrides?: Partial<GameSession>): GameSession {
  return {
    id: 'session-1',
    gameId: 'game-1',
    childId: 'child-1',
    startedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    completedAt: new Date().toISOString(),
    score: 750,
    difficulty: 3 as DifficultyLevel,
    timeSpent: 600,
    questionsAnswered: 10,
    correctAnswers: 8,
    status: 'completed',
    ...overrides,
  };
}

/**
 * Create multiple mock users
 */
export function createMockUsers(count: number): ParentUser[] {
  return Array.from({ length: count }, (_, i) =>
    createMockUser({
      id: `parent-${i + 1}`,
      email: `parent${i + 1}@example.com`,
      name: `Parent ${i + 1}`,
    })
  );
}

/**
 * Create multiple mock children
 */
export function createMockChildren(count: number, parentId: string): ChildUser[] {
  const names = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava'];
  const ageBrackets: AgeBracket[] = ['4-6', '7-9', '10-12', '13+'];

  return Array.from({ length: count }, (_, i) =>
    createMockChild({
      id: `child-${i + 1}`,
      email: `child${i + 1}@example.com`,
      name: names[i % names.length],
      parentId,
      ageBracket: ageBrackets[i % ageBrackets.length],
    })
  );
}

/**
 * Create multiple mock games
 */
export function createMockGames(count: number): Game[] {
  const games = [
    { title: 'Math Quest', subject: 'Math' as const, emoji: '🧮' },
    { title: 'Science Explorer', subject: 'Science' as const, emoji: '🔬' },
    { title: 'Reading Adventure', subject: 'Reading' as const, emoji: '📚' },
    { title: 'Art Gallery', subject: 'Art' as const, emoji: '🎨' },
  ];

  return Array.from({ length: count }, (_, i) => {
    const game = games[i % games.length];
    return createMockGame({
      id: `game-${i + 1}`,
      title: `${game.title} ${i + 1}`,
      subject: game.subject,
      thumbnailEmoji: game.emoji,
    });
  });
}

/**
 * Create multiple mock game sessions
 */
export function createMockGameSessions(
  count: number,
  childId?: string,
  gameId?: string
): GameSession[] {
  return Array.from({ length: count }, (_, i) =>
    createMockGameSession({
      id: `session-${i + 1}`,
      childId: childId || 'child-1',
      gameId: gameId || 'game-1',
      score: 500 + Math.random() * 500,
      difficulty: ((i % 5) + 1) as DifficultyLevel,
      timeSpent: 300 + Math.random() * 600,
      startedAt: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000).toISOString(),
      completedAt: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
    })
  );
}
