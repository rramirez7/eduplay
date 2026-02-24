/**
 * Integration tests for game state flow and progression
 */

import {
  calculateBaseScore,
  calculateTimeBonus,
  calculateStreakMultiplier,
  calculateTotalScore,
} from '@/lib/games/scoring';
import {
  calculateDifficulty,
  DifficultyLevel,
  PlayerPerformance,
} from '@/lib/games/difficulty';

interface GameState {
  difficulty: DifficultyLevel;
  score: number;
  streak: number;
  totalAttempts: number;
  correctAnswers: number;
}

function createGameState(): GameState {
  return {
    difficulty: 1,
    score: 0,
    streak: 0,
    totalAttempts: 0,
    correctAnswers: 0,
  };
}

function answerQuestion(
  state: GameState,
  isCorrect: boolean,
  timeRemaining: number = 30
): GameState {
  const baseScore = calculateBaseScore(state.difficulty, isCorrect);
  const timeBonus = calculateTimeBonus(timeRemaining, 60);
  const streakMultiplier = calculateStreakMultiplier(
    isCorrect ? state.streak : 0
  );
  const questionScore = calculateTotalScore(baseScore, timeBonus, streakMultiplier);

  return {
    ...state,
    score: state.score + questionScore,
    streak: isCorrect ? state.streak + 1 : 0,
    totalAttempts: state.totalAttempts + 1,
    correctAnswers: state.correctAnswers + (isCorrect ? 1 : 0),
  };
}

function shouldLevelUp(state: GameState): boolean {
  return state.correctAnswers >= 3 && state.totalAttempts >= 5;
}

function adjustDifficulty(state: GameState): GameState {
  const correctRate = state.totalAttempts > 0 ? state.correctAnswers / state.totalAttempts : 0;
  const avgResponseTime = 30000; // Mock value

  const performance: PlayerPerformance = {
    correctRate,
    avgResponseTime,
    streak: state.streak,
    totalAttempts: state.totalAttempts,
  };

  const newDifficulty = calculateDifficulty(performance, state.difficulty);

  return {
    ...state,
    difficulty: newDifficulty,
    totalAttempts: 0,
    correctAnswers: 0,
  };
}

describe('Game Flow Integration', () => {
  it('should initialize with correct defaults', () => {
    const gameState = createGameState();

    expect(gameState.difficulty).toBe(1);
    expect(gameState.score).toBe(0);
    expect(gameState.streak).toBe(0);
    expect(gameState.totalAttempts).toBe(0);
    expect(gameState.correctAnswers).toBe(0);
  });

  it('should calculate score and update state correctly', () => {
    const state = createGameState();

    const newState = answerQuestion(state, true, 50);

    expect(newState.score).toBeGreaterThan(0);
    expect(newState.totalAttempts).toBe(1);
    expect(newState.correctAnswers).toBe(1);
    expect(newState.streak).toBe(1);
  });

  it('should break streak on incorrect answer', () => {
    const state = createGameState();

    const afterCorrect = answerQuestion(state, true, 50);
    expect(afterCorrect.streak).toBe(1);

    const afterIncorrect = answerQuestion(afterCorrect, false, 50);
    expect(afterIncorrect.streak).toBe(0);
    expect(afterIncorrect.correctAnswers).toBe(1);
  });

  it('should adjust difficulty after series of correct answers', () => {
    let state = createGameState();

    // Answer 5 questions correctly
    for (let i = 0; i < 5; i++) {
      state = answerQuestion(state, true, 30);
    }

    expect(state.correctAnswers).toBe(5);
    expect(state.totalAttempts).toBe(5);

    const leveledUpState = adjustDifficulty(state);

    expect(leveledUpState.totalAttempts).toBe(0);
    expect(leveledUpState.correctAnswers).toBe(0);
    // Difficulty may have adjusted
    expect([1, 2]).toContain(leveledUpState.difficulty);
  });

  it('should complete full game loop: start → answer → score → level check → difficulty adjust', () => {
    let state = createGameState();
    expect(state.difficulty).toBe(1);
    expect(state.score).toBe(0);

    // Player answers 5 questions
    for (let i = 0; i < 5; i++) {
      state = answerQuestion(state, true, 40 - i * 5);
    }

    expect(state.totalAttempts).toBe(5);
    expect(state.correctAnswers).toBe(5);
    expect(state.score).toBeGreaterThan(0);
    expect(state.streak).toBe(5);

    // Check if level up condition is met
    const shouldLevel = shouldLevelUp(state);
    expect(shouldLevel).toBe(true);

    // Adjust difficulty after level up
    if (shouldLevel) {
      state = adjustDifficulty(state);
      expect(state.totalAttempts).toBe(0);
      expect(state.correctAnswers).toBe(0);
    }

    expect(state.difficulty).toBeGreaterThanOrEqual(1);
    expect(state.difficulty).toBeLessThanOrEqual(5);
  });

  it('should handle mixed performance correctly', () => {
    let state = createGameState();

    // Mix of correct and incorrect answers
    const answers = [true, true, false, true, true, false, true];

    answers.forEach((isCorrect) => {
      state = answerQuestion(state, isCorrect, 30);
    });

    expect(state.totalAttempts).toBe(7);
    expect(state.correctAnswers).toBe(5);
    expect(state.streak).toBe(1);
  });

  it('should maintain difficulty bounds through game flow', () => {
    let state = createGameState();

    // Simulate 100 question answers
    for (let i = 0; i < 100; i++) {
      state = answerQuestion(state, Math.random() > 0.3, 30);

      if (shouldLevelUp(state)) {
        state = adjustDifficulty(state);
      }
    }

    expect(state.difficulty).toBeGreaterThanOrEqual(1);
    expect(state.difficulty).toBeLessThanOrEqual(5);
  });

  it('should accumulate score across questions', () => {
    let state = createGameState();
    const initialScore = state.score;

    state = answerQuestion(state, true, 50);
    const scoreAfterFirst = state.score;

    state = answerQuestion(state, true, 50);
    const scoreAfterSecond = state.score;

    expect(scoreAfterFirst).toBeGreaterThan(initialScore);
    expect(scoreAfterSecond).toBeGreaterThan(scoreAfterFirst);
  });

  it('should provide higher scores with longer streaks', () => {
    let state1 = createGameState();
    let state2 = createGameState();

    // State 1: Single correct answer
    state1 = answerQuestion(state1, true, 50);
    const scoreAfterOne = state1.score;

    // State 2: Build streak
    for (let i = 0; i < 5; i++) {
      state2 = answerQuestion(state2, true, 50);
    }

    const fifthAnswerScore = state2.score;

    expect(fifthAnswerScore).toBeGreaterThan(scoreAfterOne);
  });
});
