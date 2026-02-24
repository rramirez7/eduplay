/**
 * Comprehensive scoring system for games
 */

/**
 * XP progression table for leveling
 * Maps player level to total XP required to reach that level
 */
export const XP_TABLE = [
  0,      // Level 1: 0 XP
  100,    // Level 2: 100 XP
  250,    // Level 3: 250 XP
  450,    // Level 4: 450 XP
  700,    // Level 5: 700 XP
  1000,   // Level 6: 1000 XP
  1350,   // Level 7: 1350 XP
  1750,   // Level 8: 1750 XP
  2200,   // Level 9: 2200 XP
  2700,   // Level 10: 2700 XP
  3250,   // Level 11: 3250 XP
] as const;

/**
 * Calculate base score based on difficulty and correctness
 */
export function calculateBaseScore(difficulty: number, isCorrect: boolean): number {
  if (!isCorrect) return 0;

  // Difficulty multiplier: 1 = 10 points, 5 = 50 points
  const basePoints = difficulty * 10;
  
  return basePoints;
}

/**
 * Calculate time bonus based on how quickly answer was provided
 * Maximum bonus is 50% of base score
 */
export function calculateTimeBonus(
  timeRemaining: number,
  totalTime: number
): number {
  if (timeRemaining <= 0) return 0;

  const percentage = timeRemaining / totalTime;

  // Linear scale: 100% time remaining = 50 bonus points
  return Math.floor(percentage * 50);
}

/**
 * Calculate streak multiplier for consecutive correct answers
 * Every 5 correct answers = 10% bonus
 * Maximum bonus caps at 50% additional
 */
export function calculateStreakMultiplier(streak: number): number {
  if (streak === 0) return 1;

  // 1-4: 1x, 5-9: 1.1x, 10-14: 1.2x, 15+: 1.5x
  const multiplier = 1 + Math.min(0.5, Math.floor(streak / 5) * 0.1);
  
  return multiplier;
}

/**
 * Calculate total score combining all factors
 */
export function calculateTotalScore(
  baseScore: number,
  timeBonus: number,
  streakMultiplier: number
): number {
  const combined = (baseScore + timeBonus) * streakMultiplier;
  return Math.floor(combined);
}

/**
 * Get the XP required to reach a specific level
 */
export function getXPForLevel(level: number): number {
  if (level < 1 || level > XP_TABLE.length) {
    return XP_TABLE[XP_TABLE.length - 1];
  }
  return XP_TABLE[level - 1];
}

/**
 * Get the player level from total XP
 */
export function getLevelFromXP(totalXP: number): number {
  let level = 1;
  
  for (let i = 0; i < XP_TABLE.length; i++) {
    if (totalXP >= XP_TABLE[i]) {
      level = i + 1;
    } else {
      break;
    }
  }

  return level;
}

/**
 * Get XP progress towards next level
 */
export function getXPProgress(totalXP: number): {
  currentLevel: number;
  xpInCurrentLevel: number;
  xpNeededForNextLevel: number;
  percentToNextLevel: number;
} {
  const currentLevel = getLevelFromXP(totalXP);
  const currentLevelXP = getXPForLevel(currentLevel);
  const nextLevelXP = getXPForLevel(currentLevel + 1);

  const xpInCurrentLevel = totalXP - currentLevelXP;
  const xpNeededForNextLevel = nextLevelXP - currentLevelXP;
  const percentToNextLevel = (xpInCurrentLevel / xpNeededForNextLevel) * 100;

  return {
    currentLevel,
    xpInCurrentLevel,
    xpNeededForNextLevel,
    percentToNextLevel: Math.min(100, Math.max(0, percentToNextLevel)),
  };
}
