/**
 * Game engine base types and utilities
 */

export interface GameState {
  score: number;
  level: number;
  lives: number;
  timeRemaining: number;
  difficulty: number;
  isPaused: boolean;
  totalQuestions: number;
  questionsAnswered: number;
  correctAnswers: number;
  streak: number;
}

export interface GameConfig {
  maxLevel: number;
  baseTimeLimit: number;
  difficultyScaling: number;
  baseScore: number;
  maxLives?: number;
}

/**
 * Create initial game state from config
 */
export function createGameState(config: GameConfig): GameState {
  return {
    score: 0,
    level: 1,
    lives: config.maxLives || 3,
    timeRemaining: config.baseTimeLimit,
    difficulty: 1,
    isPaused: false,
    totalQuestions: 0,
    questionsAnswered: 0,
    correctAnswers: 0,
    streak: 0,
  };
}

/**
 * Calculate score based on difficulty, correctness, and time bonus
 */
export function calculateScore(
  correct: boolean,
  timeRemaining: number,
  totalTime: number,
  difficulty: number,
  baseScore: number = 100
): number {
  if (!correct) return 0;

  const basePoints = baseScore * difficulty;
  const timeBonus = calculateTimeBonus(timeRemaining, totalTime);
  
  return Math.floor(basePoints + timeBonus);
}

/**
 * Calculate time bonus multiplier
 */
export function calculateTimeBonus(timeRemaining: number, totalTime: number): number {
  const percentage = timeRemaining / totalTime;
  
  if (percentage >= 0.8) return 50;
  if (percentage >= 0.6) return 30;
  if (percentage >= 0.4) return 15;
  if (percentage >= 0.2) return 5;
  return 0;
}

/**
 * Calculate streak multiplier
 */
export function calculateStreakMultiplier(streak: number): number {
  if (streak === 0) return 1;
  return 1 + Math.floor(streak / 5) * 0.1;
}

/**
 * Determine if player should level up based on performance
 */
export function shouldLevelUp(state: GameState, config: GameConfig): boolean {
  if (state.level >= config.maxLevel) return false;

  const correctRate = state.totalQuestions > 0 
    ? state.correctAnswers / state.totalQuestions 
    : 0;

  return correctRate >= 0.8 && state.totalQuestions >= 10;
}

/**
 * Update streak based on answer correctness
 */
export function updateStreak(current: number, isCorrect: boolean): number {
  return isCorrect ? current + 1 : 0;
}
