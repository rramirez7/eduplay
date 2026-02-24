# EduPlay src/app/(games) Game Engine and Mechanics Context

## Game System Overview

The (games) route group handles the core learning experience: discovering games, playing them, and tracking progress. The game engine adapts difficulty in real-time, calculates scores using multi-factor formulas, and manages XP/leveling.

---

## Game Architecture

### Game Lifecycle
```
1. Child selects game from library (/games/library)
2. Game initializes with difficulty based on child's performance history
3. During play:
   - Child answers questions/completes challenges
   - Scoring formula applied after each answer
   - XP accumulated toward next level
   - Difficulty adapted based on accuracy/speed
4. On completion:
   - GameSession saved to database
   - Child's XP/level updated
   - Achievement/badge notifications triggered
   - Child redirected to results or library
```

---

## Game Engine (lib/games/engine.ts)

Core game state management and mechanics.

### GameState Interface
```typescript
interface GameState {
  gameId: string;
  childId: string;
  difficulty: 1 | 2 | 3 | 4 | 5; // Current difficulty level
  score: number; // Points accumulated
  xp: number; // Experience points
  streak: number; // Consecutive correct answers
  timeRemaining: number; // Seconds left (if timed)
  questionIndex: number; // Current question position
  correctCount: number; // Total correct answers
  totalAnswered: number; // Total questions answered
}

interface GameConfig {
  gameId: string;
  title: string;
  baseScore: number; // Points per correct answer
  timeLimit: number; // Seconds per game
  questions: Question[];
  maxDifficulty: 5;
  xpReward: number; // Base XP per correct answer
}
```

### Core Functions

```typescript
// Initialize game state
export const initializeGame = (config: GameConfig, difficulty: 1 | 2 | 3 | 4 | 5): GameState => {
  return {
    gameId: config.gameId,
    childId: '', // Set by route component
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

// Update score after correct/incorrect answer
export const recordAnswer = (
  state: GameState,
  isCorrect: boolean,
  timeSpentSeconds: number,
  config: GameConfig
): GameState => {
  if (!isCorrect) {
    return { ...state, streak: 0, totalAnswered: state.totalAnswered + 1 };
  }

  // Calculate score using lib/games/scoring.ts
  const points = calculateScore(state.difficulty, timeSpentSeconds, state.streak);
  const xpGain = config.xpReward * (state.difficulty / 3); // Difficulty multiplier

  return {
    ...state,
    score: state.score + points,
    xp: state.xp + xpGain,
    streak: state.streak + 1,
    correctCount: state.correctCount + 1,
    totalAnswered: state.totalAnswered + 1,
  };
};

// Check if child leveled up
export const checkLevelUp = (xp: number): { leveledUp: boolean; newLevel: number } => {
  const XP_TABLE = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500];
  const oldLevel = XP_TABLE.findIndex((threshold, i) => xp >= threshold && xp < (XP_TABLE[i + 1] || Infinity));
  const newLevel = oldLevel + 1;
  return {
    leveledUp: newLevel > oldLevel,
    newLevel: Math.min(newLevel, XP_TABLE.length),
  };
};
```

---

## Difficulty Adaptation (lib/games/difficulty.ts)

Adaptive difficulty makes games engaging: too easy = boring, too hard = frustrating. EduPlay uses exponential moving average of success rate.

### PlayerPerformance Interface
```typescript
interface PlayerPerformance {
  childId: string;
  gameId: string;
  answerHistory: Array<{ correct: boolean; difficulty: 1 | 2 | 3 | 4 | 5 }>;
  currentDifficulty: 1 | 2 | 3 | 4 | 5;
  averageAccuracy: number; // 0-1, smoothed
  avgTimePerQuestion: number; // Seconds
}
```

### Difficulty Algorithm
```typescript
export const calculateNextDifficulty = (
  performance: PlayerPerformance
): 1 | 2 | 3 | 4 | 5 => {
  // Exponential moving average of recent 10 answers
  const recentAnswers = performance.answerHistory.slice(-10);
  const recentAccuracy = recentAnswers.filter(a => a.correct).length / recentAnswers.length;

  // EMA smoothing: weight recent answers more heavily
  const alpha = 0.3; // 30% weight to new data
  const smoothedAccuracy = alpha * recentAccuracy + (1 - alpha) * performance.averageAccuracy;

  // Adjust difficulty based on accuracy
  if (smoothedAccuracy > 0.8 && performance.currentDifficulty < 5) {
    return Math.min(performance.currentDifficulty + 1, 5) as 1 | 2 | 3 | 4 | 5;
  } else if (smoothedAccuracy < 0.5 && performance.currentDifficulty > 1) {
    return Math.max(performance.currentDifficulty - 1, 1) as 1 | 2 | 3 | 4 | 5;
  }

  // Stay at current difficulty
  return performance.currentDifficulty;
};

// Rules:
// - Increase if accuracy > 80% (confident and correct)
// - Decrease if accuracy < 50% (struggling)
// - Never jump more than 1 level at a time
// - Min: 1, Max: 5
// - Example: If child scores 90% on difficulty 2, suggest difficulty 3 next game
```

---

## Scoring System (lib/games/scoring.ts)

Multi-factor scoring rewards correct answers, speed, and consistency.

### Scoring Formula
```typescript
export const calculateScore = (
  difficulty: 1 | 2 | 3 | 4 | 5,
  timeSpentSeconds: number,
  streak: number
): number => {
  const BASE_SCORE = 10;

  // Difficulty multiplier: 1x at level 1, 3x at level 5
  const difficultyMultiplier = 1 + (difficulty - 1) * 0.5; // 1, 1.5, 2, 2.5, 3

  // Time bonus: max at 30 seconds, linearly decreases after
  const timeBonus = Math.max(1 + (30 - timeSpentSeconds) / 30, 0.5); // 0.5 to 2x

  // Streak multiplier: +10% per correct answer, capped at 2x
  const streakMultiplier = Math.min(1 + streak * 0.1, 2);

  const totalScore = Math.floor(
    BASE_SCORE * difficultyMultiplier * timeBonus * streakMultiplier
  );

  return totalScore;
};

// Examples:
// - Difficulty 1, 30s, no streak: 10 * 1 * 1 * 1 = 10 points
// - Difficulty 3, 15s, 5-streak: 10 * 2 * 1.5 * 1.5 = 45 points
// - Difficulty 5, 5s, 10-streak: 10 * 3 * 1.83 * 2 = 110 points
```

### XP Table
```typescript
export const XP_TABLE = [
  0,    // Level 1: 0 XP
  100,  // Level 2: 100 XP
  300,  // Level 3: 300 XP total
  600,  // Level 4: 600 XP total
  1000, // Level 5: 1000 XP total
  1500, // Level 6: 1500 XP total
  2100, // Level 7: 2100 XP total
  2800, // Level 8: 2800 XP total
  3600, // Level 9: 3600 XP total
  4500, // Level 10: 4500 XP total
];

// Level-up notification triggered when child crosses a threshold
// Example: Child has 580 XP → crosses 600 threshold → reaches Level 4
```

---

## Game Library (/games/library)

### Purpose
Display all available games with filters and search. Only show age-appropriate games.

### Page Structure
```typescript
// src/app/(games)/library/page.tsx (Server Component)
export default async function GameLibraryPage() {
  const session = await requireChild(); // Verify child session + consent
  const games = await apiClient.get('/api/games', {
    ageBracket: getAgeFromSession(session),
  });

  return (
    <>
      <GameFilter /> {/* Client component: subject, difficulty, search */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {games.map(game => (
          <GameCard
            key={game.id}
            game={game}
            childAge={session.age}
            onPlay={() => router.push(`/games/play/${game.id}`)}
          />
        ))}
      </div>
    </>
  );
}
```

### GameCard Component (components/games/GameCard.tsx)
Displays a single game in the library grid.

```typescript
export interface GameCardProps {
  game: Game;
  childAge: number;
  onPlay: (gameId: string) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, childAge, onPlay }) => {
  const bracket = getBracket(childAge);
  const isAppropriate = isAgeAppropriate(game.ageRanges, childAge);

  return (
    <Card className="cursor-pointer hover:shadow-lg transition" onClick={() => onPlay(game.id)}>
      {/* Game thumbnail */}
      <Image src={game.thumbnail} alt={game.title} className="w-full h-40 object-cover rounded" />

      {/* Game info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-neutral-800">{game.title}</h3>
        <p className="text-neutral-600 text-sm line-clamp-2">{game.description}</p>

        {/* Badges */}
        <div className="flex gap-2 mt-3 flex-wrap">
          <Badge variant="subject" label={game.subject} /> {/* Math, Science, etc. */}
          <Badge variant="age" label={`Ages ${game.minAge}-${game.maxAge}`} />
        </div>

        {/* Difficulty indicator */}
        <div className="mt-3">
          <DifficultyIndicator difficulty={game.recommendedDifficulty} />
        </div>

        {/* XP reward */}
        <div className="mt-4 flex justify-between items-center">
          <span className="text-accent-500 font-semibold text-sm">+{game.xpReward} XP</span>
          <Button variant="primary" size="sm" onClick={() => onPlay(game.id)}>
            Play
          </Button>
        </div>
      </div>
    </Card>
  );
};
```

### GameFilter Component (src/app/(games)/library/GameFilter.tsx)
Interactive filter sidebar for games.

```typescript
'use client';

import { useState } from 'react';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';

export interface GameFilters {
  subject?: 'Math' | 'Science' | 'Reading' | 'Art';
  difficulty?: 1 | 2 | 3 | 4 | 5;
  search?: string;
}

export const GameFilter: React.FC<{ onFilterChange: (filters: GameFilters) => void }> = ({
  onFilterChange,
}) => {
  const [filters, setFilters] = useState<GameFilters>({});

  const handleFilterChange = (newFilters: Partial<GameFilters>) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    onFilterChange(updated);
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-neutral-300 space-y-4">
      <h2 className="font-semibold text-neutral-800">Filter Games</h2>

      <Input
        type="text"
        label="Search"
        placeholder="Find a game..."
        onChange={(e) => handleFilterChange({ search: e.target.value })}
      />

      <Select
        label="Subject"
        options={[
          { value: 'Math', label: 'Math' },
          { value: 'Science', label: 'Science' },
          { value: 'Reading', label: 'Reading' },
          { value: 'Art', label: 'Art' },
        ]}
        onChange={(subject) => handleFilterChange({ subject: subject as any })}
      />

      <Select
        label="Difficulty"
        options={[
          { value: '1', label: 'Easy' },
          { value: '2', label: 'Medium' },
          { value: '3', label: 'Challenging' },
          { value: '4', label: 'Hard' },
          { value: '5', label: 'Expert' },
        ]}
        onChange={(diff) => handleFilterChange({ difficulty: parseInt(diff) as any })}
      />
    </div>
  );
};
```

---

## Game Play (/games/play/[gameId])

### Purpose
Render the actual game, capture performance, adapt difficulty, and calculate final score.

### Page Structure
```typescript
// src/app/(games)/play/[gameId]/page.tsx (Client Component - needs interactivity)
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GameState, GameConfig } from '@/types';
import { initializeGame, recordAnswer, checkLevelUp } from '@/lib/games/engine';
import { calculateNextDifficulty } from '@/lib/games/difficulty';
import { ScoreDisplay } from '@/components/games/ScoreDisplay';
import { GameTimer } from '@/components/games/GameTimer';
import { GameControlBar } from '@/components/games/GameControlBar';
import { DifficultyIndicator } from '@/components/games/DifficultyIndicator';

export default function GamePlayPage({ params }: { params: { gameId: string } }) {
  const router = useRouter();
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Fetch game config and initialize state
    const initGame = async () => {
      const config = await fetchGameConfig(params.gameId);
      const initialDifficulty = await getRecommendedDifficulty(params.gameId);
      const state = initializeGame(config, initialDifficulty);
      setGameState(state);
    };

    initGame();
  }, [params.gameId]);

  const handleAnswer = async (selectedAnswer: string) => {
    if (!gameState || isPaused) return;

    const isCorrect = selectedAnswer === gameState.questions[gameState.questionIndex].correct;
    const newState = recordAnswer(gameState, isCorrect, timeSpent, config);

    // Check for level-up
    const { leveledUp, newLevel } = checkLevelUp(newState.xp);
    if (leveledUp) {
      showLevelUpNotification(newLevel);
    }

    // Check if game complete or next question
    if (newState.questionIndex < config.questions.length - 1) {
      setGameState(newState);
    } else {
      // Game complete: save session, update profile, redirect
      await saveGameSession(newState);
      setIsComplete(true);
      setTimeout(() => router.push('/games/library'), 2000);
    }
  };

  if (!gameState) return <div>Loading...</div>;

  return (
    <div className="h-screen bg-primary-50 flex flex-col">
      {/* Header with score and difficulty */}
      <div className="bg-white border-b border-neutral-300 p-4 flex justify-between items-center">
        <div className="flex gap-6">
          <ScoreDisplay score={gameState.score} xp={gameState.xp} streak={gameState.streak} />
          <DifficultyIndicator difficulty={gameState.difficulty} />
        </div>
        <GameTimer timeRemaining={gameState.timeRemaining} onTimeout={handleGameTimeout} />
      </div>

      {/* Game canvas */}
      <div className="flex-1 flex items-center justify-center p-6">
        {isComplete ? (
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary-600 mb-4">Game Complete!</h1>
            <p className="text-2xl text-neutral-700">Final Score: {gameState.score}</p>
          </div>
        ) : (
          <GameCanvasComponent
            gameId={params.gameId}
            question={gameState.questions[gameState.questionIndex]}
            onAnswer={handleAnswer}
            disabled={isPaused}
          />
        )}
      </div>

      {/* Control bar */}
      <GameControlBar
        isPaused={isPaused}
        onPause={() => setIsPaused(true)}
        onResume={() => setIsPaused(false)}
        onQuit={() => {
          if (confirm('Are you sure? Your progress will not be saved.')) {
            router.push('/games/library');
          }
        }}
      />
    </div>
  );
}
```

### Game Components

#### ScoreDisplay (components/games/ScoreDisplay.tsx)
```typescript
export interface ScoreDisplayProps {
  score: number;
  xp: number;
  streak: number;
}

export const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score, xp, streak }) => {
  return (
    <div className="flex gap-6">
      <div>
        <p className="text-neutral-600 text-sm">Score</p>
        <p className="text-2xl font-bold text-primary-600">{score}</p>
      </div>
      <div>
        <p className="text-neutral-600 text-sm">XP</p>
        <p className="text-2xl font-bold text-secondary-600">{xp}</p>
      </div>
      <div>
        <p className="text-neutral-600 text-sm">Streak</p>
        <p className="text-2xl font-bold text-accent-600">{streak}</p>
      </div>
    </div>
  );
};
```

#### DifficultyIndicator (components/games/DifficultyIndicator.tsx)
```typescript
export interface DifficultyIndicatorProps {
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export const DifficultyIndicator: React.FC<DifficultyIndicatorProps> = ({ difficulty }) => {
  const labels = ['Easy', 'Medium', 'Challenging', 'Hard', 'Expert'];
  const colors = ['secondary-500', 'primary-400', 'primary-500', 'accent-500', 'red-500'];

  return (
    <div className="flex gap-2">
      <p className="text-neutral-600 text-sm">Difficulty:</p>
      {[1, 2, 3, 4, 5].map(level => (
        <div
          key={level}
          className={`w-6 h-6 rounded-full ${
            level <= difficulty ? `bg-${colors[level - 1]}` : 'bg-neutral-300'
          }`}
        />
      ))}
    </div>
  );
};
```

#### GameTimer (components/games/GameTimer.tsx)
```typescript
export interface GameTimerProps {
  timeRemaining: number;
  onTimeout: () => void;
}

export const GameTimer: React.FC<GameTimerProps> = ({ timeRemaining, onTimeout }) => {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const isLowTime = timeRemaining < 30;

  useEffect(() => {
    if (timeRemaining <= 0) onTimeout();
  }, [timeRemaining]);

  return (
    <div className={`text-2xl font-bold ${isLowTime ? 'text-red-600' : 'text-primary-600'}`}>
      {minutes}:{seconds.toString().padStart(2, '0')}
    </div>
  );
};
```

---

## Age Appropriateness (lib/utils/age.ts)

Filter games by child age bracket.

```typescript
export const getBracket = (age: number): 'early' | 'primary' | 'upper' => {
  if (age >= 4 && age <= 6) return 'early';
  if (age >= 7 && age <= 9) return 'primary';
  if (age >= 10 && age <= 12) return 'upper';
  return 'primary'; // default
};

export const isAgeAppropriate = (gameAgeRanges: number[], childAge: number): boolean => {
  const minAge = Math.min(...gameAgeRanges);
  const maxAge = Math.max(...gameAgeRanges);
  return childAge >= minAge && childAge <= maxAge;
};

// Example:
// - Game "Math Basics" requires ages 4-6 (early bracket)
// - Child is age 8 (primary bracket)
// - isAgeAppropriate([4, 5, 6], 8) → false (filtered out)
```

---

## Key Principles

1. **Server Components for Setup**: Fetch game config, user performance history, session validation
2. **Client Components for Gameplay**: Real-time state updates, animations, timer
3. **Difficulty Adaptation**: Never punishing (can always decrease), encouraging progression (can increase)
4. **Scoring Transparency**: Players see score calculation in real-time
5. **Progress Feedback**: XP bar, level-up notifications, streak counters
6. **Safety**: All game play respects COPPA consent, age brackets, and session isolation

The (games) group delivers the core value of EduPlay: engaging, adaptive learning experiences.
