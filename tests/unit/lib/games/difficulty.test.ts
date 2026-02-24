/**
 * Tests for adaptive difficulty algorithm
 */

import {
  calculateDifficulty,
  getDifficultyLabel,
  getDifficultyScaling,
  PlayerPerformance,
} from '@/lib/games/difficulty';

describe('calculateDifficulty', () => {
  it('should return level 1 for new players with no history', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.5,
      avgResponseTime: 20000,
      streak: 0,
      totalAttempts: 0,
    };

    const result = calculateDifficulty(performance, 1);

    expect(result).toBe(1);
  });

  it('should increase difficulty when correctRate > 0.75 and performance is strong', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.85,
      avgResponseTime: 15000,
      streak: 5,
      totalAttempts: 10,
    };

    const result = calculateDifficulty(performance, 2);

    expect(result).toBeGreaterThan(2);
  });

  it('should decrease difficulty when correctRate < 0.5 and performance is weak', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.3,
      avgResponseTime: 45000,
      streak: 0,
      totalAttempts: 10,
    };

    const result = calculateDifficulty(performance, 3);

    expect(result).toBeLessThan(3);
  });

  it('should never jump more than 1 level up', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.95,
      avgResponseTime: 10000,
      streak: 10,
      totalAttempts: 10,
    };

    const result = calculateDifficulty(performance, 2);

    expect(result).toBeLessThanOrEqual(3);
    expect(result).toBeGreaterThanOrEqual(2);
  });

  it('should never jump more than 1 level down', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.1,
      avgResponseTime: 60000,
      streak: 0,
      totalAttempts: 10,
    };

    const result = calculateDifficulty(performance, 3);

    expect(result).toBeGreaterThanOrEqual(2);
    expect(result).toBeLessThanOrEqual(3);
  });

  it('should keep same level when performance is moderate (0.4-0.8)', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.6,
      avgResponseTime: 20000,
      streak: 1,
      totalAttempts: 10,
    };

    const result = calculateDifficulty(performance, 3);

    expect(result).toBe(3);
  });

  it('should handle edge case of level 5 max', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.95,
      avgResponseTime: 10000,
      streak: 10,
      totalAttempts: 10,
    };

    const result = calculateDifficulty(performance, 5);

    expect(result).toBeLessThanOrEqual(5);
  });

  it('should handle edge case of level 1 min', () => {
    const performance: PlayerPerformance = {
      correctRate: 0.1,
      avgResponseTime: 60000,
      streak: 0,
      totalAttempts: 10,
    };

    const result = calculateDifficulty(performance, 1);

    expect(result).toBeGreaterThanOrEqual(1);
  });

  it('should apply streak bonus when streak >= 3', () => {
    const performanceWithStreak: PlayerPerformance = {
      correctRate: 0.75,
      avgResponseTime: 20000,
      streak: 3,
      totalAttempts: 5,
    };

    const performanceWithoutStreak: PlayerPerformance = {
      correctRate: 0.75,
      avgResponseTime: 20000,
      streak: 1,
      totalAttempts: 5,
    };

    const resultWithStreak = calculateDifficulty(performanceWithStreak, 2);
    const resultWithoutStreak = calculateDifficulty(performanceWithoutStreak, 2);

    // With streak should be more likely to increase difficulty
    expect(resultWithStreak).toBeGreaterThanOrEqual(resultWithoutStreak);
  });

  it('should handle response time factor correctly', () => {
    const performanceFast: PlayerPerformance = {
      correctRate: 0.7,
      avgResponseTime: 8000,
      streak: 2,
      totalAttempts: 5,
    };

    const performanceSlow: PlayerPerformance = {
      correctRate: 0.7,
      avgResponseTime: 40000,
      streak: 2,
      totalAttempts: 5,
    };

    const resultFast = calculateDifficulty(performanceFast, 2);
    const resultSlow = calculateDifficulty(performanceSlow, 2);

    // Faster response should be more favorable
    expect(resultFast).toBeGreaterThanOrEqual(resultSlow);
  });
});

describe('getDifficultyLabel', () => {
  it('should return "Beginner" for level 1', () => {
    expect(getDifficultyLabel(1)).toBe('Beginner');
  });

  it('should return "Easy" for level 2', () => {
    expect(getDifficultyLabel(2)).toBe('Easy');
  });

  it('should return "Medium" for level 3', () => {
    expect(getDifficultyLabel(3)).toBe('Medium');
  });

  it('should return "Hard" for level 4', () => {
    expect(getDifficultyLabel(4)).toBe('Hard');
  });

  it('should return "Expert" for level 5', () => {
    expect(getDifficultyLabel(5)).toBe('Expert');
  });
});

describe('getDifficultyScaling', () => {
  it('should return 1.0 for level 1', () => {
    expect(getDifficultyScaling(1)).toBe(1.0);
  });

  it('should return 1.2 for level 2', () => {
    expect(getDifficultyScaling(2)).toBe(1.2);
  });

  it('should return 1.5 for level 3', () => {
    expect(getDifficultyScaling(3)).toBe(1.5);
  });

  it('should return 1.8 for level 4', () => {
    expect(getDifficultyScaling(4)).toBe(1.8);
  });

  it('should return 2.2 for level 5', () => {
    expect(getDifficultyScaling(5)).toBe(2.2);
  });

  it('should scale linearly increasing', () => {
    const scale1 = getDifficultyScaling(1);
    const scale2 = getDifficultyScaling(2);
    const scale3 = getDifficultyScaling(3);
    const scale4 = getDifficultyScaling(4);
    const scale5 = getDifficultyScaling(5);

    expect(scale1).toBeLessThan(scale2);
    expect(scale2).toBeLessThan(scale3);
    expect(scale3).toBeLessThan(scale4);
    expect(scale4).toBeLessThan(scale5);
  });
});
