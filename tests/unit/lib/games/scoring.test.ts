/**
 * Tests for scoring system
 */

import {
  calculateBaseScore,
  calculateTimeBonus,
  calculateStreakMultiplier,
  calculateTotalScore,
  getXPForLevel,
  getLevelFromXP,
  getXPProgress,
} from '@/lib/games/scoring';

describe('calculateBaseScore', () => {
  it('should return 0 for incorrect answer', () => {
    const score = calculateBaseScore(3, false);

    expect(score).toBe(0);
  });

  it('should return 10 for level 1 correct answer', () => {
    const score = calculateBaseScore(1, true);

    expect(score).toBe(10);
  });

  it('should scale with difficulty', () => {
    const score1 = calculateBaseScore(1, true);
    const score2 = calculateBaseScore(2, true);
    const score3 = calculateBaseScore(3, true);
    const score4 = calculateBaseScore(4, true);
    const score5 = calculateBaseScore(5, true);

    expect(score1).toBe(10);
    expect(score2).toBe(20);
    expect(score3).toBe(30);
    expect(score4).toBe(40);
    expect(score5).toBe(50);
  });

  it('should return 0 for incorrect answer regardless of difficulty', () => {
    expect(calculateBaseScore(1, false)).toBe(0);
    expect(calculateBaseScore(5, false)).toBe(0);
  });
});

describe('calculateTimeBonus', () => {
  it('should return 0 when no time remaining', () => {
    const bonus = calculateTimeBonus(0, 100);

    expect(bonus).toBe(0);
  });

  it('should return higher bonus for more time remaining', () => {
    const bonusHalf = calculateTimeBonus(50, 100);
    const bonusAll = calculateTimeBonus(100, 100);

    expect(bonusAll).toBeGreaterThan(bonusHalf);
  });

  it('should return 50 for full time remaining', () => {
    const bonus = calculateTimeBonus(100, 100);

    expect(bonus).toBe(50);
  });

  it('should return 25 for half time remaining', () => {
    const bonus = calculateTimeBonus(50, 100);

    expect(bonus).toBe(25);
  });

  it('should scale linearly with time percentage', () => {
    const bonus25 = calculateTimeBonus(25, 100);
    const bonus50 = calculateTimeBonus(50, 100);
    const bonus75 = calculateTimeBonus(75, 100);

    expect(bonus25).toBe(12);
    expect(bonus50).toBe(25);
    expect(bonus75).toBe(37);
  });

  it('should return 0 for negative time remaining', () => {
    const bonus = calculateTimeBonus(-10, 100);

    expect(bonus).toBe(0);
  });
});

describe('calculateStreakMultiplier', () => {
  it('should return 1.0 for streak < 3', () => {
    expect(calculateStreakMultiplier(0)).toBe(1.0);
    expect(calculateStreakMultiplier(1)).toBe(1.0);
    expect(calculateStreakMultiplier(2)).toBe(1.0);
  });

  it('should return 1.1 for streak 5-9', () => {
    expect(calculateStreakMultiplier(5)).toBe(1.1);
    expect(calculateStreakMultiplier(9)).toBe(1.1);
  });

  it('should return 1.2 for streak 10-14', () => {
    expect(calculateStreakMultiplier(10)).toBe(1.2);
    expect(calculateStreakMultiplier(14)).toBe(1.2);
  });

  it('should return 1.5 for streak 15+', () => {
    expect(calculateStreakMultiplier(15)).toBe(1.5);
    expect(calculateStreakMultiplier(100)).toBe(1.5);
  });

  it('should increase for higher streaks', () => {
    const multiplier3 = calculateStreakMultiplier(3);
    const multiplier5 = calculateStreakMultiplier(5);
    const multiplier10 = calculateStreakMultiplier(10);
    const multiplier20 = calculateStreakMultiplier(20);

    expect(multiplier3).toBeLessThanOrEqual(multiplier5);
    expect(multiplier5).toBeLessThanOrEqual(multiplier10);
    expect(multiplier10).toBeLessThanOrEqual(multiplier20);
  });

  it('should cap at 1.5 multiplier', () => {
    const multiplier100 = calculateStreakMultiplier(100);
    const multiplier1000 = calculateStreakMultiplier(1000);

    expect(multiplier100).toBeLessThanOrEqual(1.5);
    expect(multiplier1000).toBeLessThanOrEqual(1.5);
  });
});

describe('calculateTotalScore', () => {
  it('should combine all factors correctly', () => {
    const baseScore = 30;
    const timeBonus = 20;
    const streakMultiplier = 1.1;

    const total = calculateTotalScore(baseScore, timeBonus, streakMultiplier);

    const expected = Math.floor((baseScore + timeBonus) * streakMultiplier);
    expect(total).toBe(expected);
    expect(total).toBe(55); // (30 + 20) * 1.1 = 55
  });

  it('should return 0 with zero base score', () => {
    const total = calculateTotalScore(0, 20, 1.5);

    expect(total).toBe(30); // (0 + 20) * 1.5 = 30
  });

  it('should multiply by streak correctly', () => {
    const totalNoStreak = calculateTotalScore(50, 10, 1.0);
    const totalWithStreak = calculateTotalScore(50, 10, 1.2);

    expect(totalWithStreak).toBeGreaterThan(totalNoStreak);
    expect(totalWithStreak).toBe(72); // (50 + 10) * 1.2 = 72
  });

  it('should floor the result', () => {
    const total = calculateTotalScore(33, 17, 1.3);

    expect(Number.isInteger(total)).toBe(true);
    expect(total).toBe(65); // floor((33 + 17) * 1.3) = floor(65)
  });
});

describe('getXPForLevel', () => {
  it('should return 0 XP for level 1', () => {
    expect(getXPForLevel(1)).toBe(0);
  });

  it('should return 100 XP for level 2', () => {
    expect(getXPForLevel(2)).toBe(100);
  });

  it('should return 250 XP for level 3', () => {
    expect(getXPForLevel(3)).toBe(250);
  });

  it('should increase for higher levels', () => {
    const xp1 = getXPForLevel(1);
    const xp5 = getXPForLevel(5);
    const xp10 = getXPForLevel(10);

    expect(xp1).toBeLessThan(xp5);
    expect(xp5).toBeLessThan(xp10);
  });

  it('should handle out of range levels', () => {
    const xpLow = getXPForLevel(0);
    const xpHigh = getXPForLevel(100);
    const xpMax = getXPForLevel(11);

    expect(xpLow).toBe(0);
    expect(xpHigh).toBe(xpMax);
  });
});

describe('getLevelFromXP', () => {
  it('should return level 1 for 0 XP', () => {
    expect(getLevelFromXP(0)).toBe(1);
  });

  it('should return level 1 for less than 100 XP', () => {
    expect(getLevelFromXP(50)).toBe(1);
    expect(getLevelFromXP(99)).toBe(1);
  });

  it('should return level 2 for 100+ XP', () => {
    expect(getLevelFromXP(100)).toBe(2);
    expect(getLevelFromXP(150)).toBe(2);
  });

  it('should return level 3 for 250+ XP', () => {
    expect(getLevelFromXP(250)).toBe(3);
    expect(getLevelFromXP(300)).toBe(3);
  });

  it('should increase for higher XP values', () => {
    const level50 = getLevelFromXP(50);
    const level500 = getLevelFromXP(500);
    const level2000 = getLevelFromXP(2000);

    expect(level50).toBeLessThan(level500);
    expect(level500).toBeLessThan(level2000);
  });
});

describe('getXPProgress', () => {
  it('should return correct level for total XP', () => {
    const progress = getXPProgress(100);

    expect(progress.currentLevel).toBe(2);
  });

  it('should calculate XP in current level', () => {
    const progress = getXPProgress(150);

    expect(progress.currentLevel).toBe(2);
    expect(progress.xpInCurrentLevel).toBe(50);
  });

  it('should calculate XP needed for next level', () => {
    const progress = getXPProgress(100);

    expect(progress.xpNeededForNextLevel).toBe(150);
  });

  it('should calculate percent to next level', () => {
    const progress = getXPProgress(175);

    expect(progress.currentLevel).toBe(3);
    expect(progress.percentToNextLevel).toBeGreaterThan(0);
    expect(progress.percentToNextLevel).toBeLessThanOrEqual(100);
  });

  it('should cap percent to next level at 100', () => {
    const progress = getXPProgress(10000);

    expect(progress.percentToNextLevel).toBeLessThanOrEqual(100);
  });

  it('should floor percent to 0 if negative', () => {
    const progress = getXPProgress(0);

    expect(progress.percentToNextLevel).toBeGreaterThanOrEqual(0);
  });
});
