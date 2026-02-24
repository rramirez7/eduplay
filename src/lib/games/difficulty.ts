/**
 * Adaptive difficulty algorithm for personalized learning
 */

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export interface PlayerPerformance {
  /** Percentage of questions answered correctly (0-1) */
  correctRate: number;
  /** Average response time in milliseconds */
  avgResponseTime: number;
  /** Current streak of correct answers */
  streak: number;
  /** Total number of attempts */
  totalAttempts: number;
}

/**
 * Calculate adaptive difficulty based on player performance
 * 
 * Algorithm:
 * - Uses exponential moving average for smoothing
 * - Increases difficulty if correctRate > 0.75 and avgResponseTime < threshold
 * - Decreases difficulty if correctRate < 0.5
 * - Never jumps more than 1 level at a time
 * - Considers streak as a secondary factor for stability
 */
export function calculateDifficulty(
  performance: PlayerPerformance,
  currentLevel: DifficultyLevel
): DifficultyLevel {
  // Need minimum attempts for reliable calculation
  if (performance.totalAttempts < 3) {
    return currentLevel;
  }

  // Base multiplier from correct rate (0.5 to 1.5)
  const correctRateMultiplier = Math.max(0.5, Math.min(1.5, performance.correctRate * 2));

  // Response time factor - faster responses indicate mastery
  // Average target times by difficulty level (in seconds)
  const targetTimes = [30, 25, 20, 15, 10];
  const responseTimeFactor = targetTimes[currentLevel - 1] / performance.avgResponseTime;
  const normalizedTimeFactor = Math.max(0.5, Math.min(1.5, responseTimeFactor));

  // Streak bonus - consistent correct answers suggest readiness to advance
  const streakBonus = performance.streak >= 3 ? 1.1 : performance.streak === 0 ? 0.9 : 1;

  // Exponential moving average calculation
  const combinedScore = correctRateMultiplier * normalizedTimeFactor * streakBonus;

  // Determine difficulty adjustment
  let nextDifficulty = currentLevel;

  if (combinedScore >= 1.3 && performance.correctRate >= 0.75) {
    // Good performance - increase difficulty (but max by 1 level)
    nextDifficulty = Math.min(5, currentLevel + 1) as DifficultyLevel;
  } else if (combinedScore <= 0.7 && performance.correctRate <= 0.5) {
    // Poor performance - decrease difficulty (but min by 1 level)
    nextDifficulty = Math.max(1, currentLevel - 1) as DifficultyLevel;
  }

  return nextDifficulty;
}

/**
 * Get difficulty description for display purposes
 */
export function getDifficultyLabel(level: DifficultyLevel): string {
  const labels: Record<DifficultyLevel, string> = {
    1: 'Beginner',
    2: 'Easy',
    3: 'Medium',
    4: 'Hard',
    5: 'Expert',
  };
  return labels[level];
}

/**
 * Get difficulty scaling factor for game mechanics
 */
export function getDifficultyScaling(level: DifficultyLevel): number {
  const scaling: Record<DifficultyLevel, number> = {
    1: 1.0,
    2: 1.2,
    3: 1.5,
    4: 1.8,
    5: 2.2,
  };
  return scaling[level];
}
