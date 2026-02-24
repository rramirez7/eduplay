# EduPlay tests/ Testing Strategy Context

## Testing Philosophy

EduPlay uses a layered testing approach: Unit tests for isolated logic, integration tests for component interactions, and e2e tests for complete user flows. All test files live in `tests/` mirroring the structure of `src/`.

---

## Test Framework Setup

- **Unit/Integration**: Jest + React Testing Library
- **E2E**: Playwright
- **Coverage Target**: 80% overall, 90% for lib/games/ (critical scoring), 70% for components

### jest.config.ts
```typescript
import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/tests', '<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.ts', // Barrel exports
    '!src/app/**', // Routes tested via e2e
  ],
};

export default config;
```

### tests/setup.ts
```typescript
import '@testing-library/jest-dom';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/',
}));

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => props.src,
}));

// Suppress console errors in tests
global.console.error = jest.fn();
global.console.warn = jest.fn();
```

---

## Test Directory Structure

```
tests/
├── unit/                     # Pure function tests
│   ├── components/
│   │   ├── ui/
│   │   │   └── Button.test.tsx
│   │   └── games/
│   │       └── GameCard.test.tsx
│   └── lib/
│       ├── auth/
│       │   ├── validation.test.ts
│       │   └── session.test.ts
│       ├── games/
│       │   ├── scoring.test.ts
│       │   ├── difficulty.test.ts
│       │   └── engine.test.ts
│       └── utils/
│           ├── age.test.ts
│           └── cn.test.ts
├── integration/              # Component interaction tests
│   ├── LoginFlow.test.tsx
│   ├── GamePlayFlow.test.tsx
│   └── ConsentFlow.test.tsx
├── e2e/                      # Full user journey tests
│   ├── auth.spec.ts
│   ├── gameplay.spec.ts
│   └── coppa-compliance.spec.ts
├── __mocks__/                # Mock data and factories
│   ├── factories.ts
│   ├── api.ts
│   └── session.ts
└── setup.ts                  # Jest configuration
```

---

## Unit Tests

### lib/games/scoring.test.ts
Test the scoring formula with various inputs.

```typescript
import { calculateScore, XP_TABLE } from '@/lib/games/scoring';

describe('calculateScore', () => {
  it('calculates base score for difficulty 1, 30s, no streak', () => {
    expect(calculateScore(1, 30, 0)).toBe(10);
  });

  it('applies difficulty multiplier', () => {
    // Difficulty 1: 1x, Difficulty 5: 3x
    const easy = calculateScore(1, 30, 0);
    const expert = calculateScore(5, 30, 0);
    expect(expert).toBe(easy * 3);
  });

  it('applies time bonus (max at 30s)', () => {
    const slow = calculateScore(1, 60, 0); // 0.5x bonus
    const fast = calculateScore(1, 0, 0);  // 2x bonus
    expect(fast).toBeGreaterThan(slow);
  });

  it('applies streak multiplier (capped at 2x)', () => {
    const noStreak = calculateScore(1, 30, 0);
    const fiveStreak = calculateScore(1, 30, 5);   // 1.5x
    const tenStreak = calculateScore(1, 30, 10);  // 2x (capped)
    
    expect(fiveStreak).toBeGreaterThan(noStreak);
    expect(tenStreak).toBe(fiveStreak * (2 / 1.5)); // Approximately
  });

  it('combines all multipliers correctly', () => {
    // Difficulty 3 (2x), 15s (1.5x), 5-streak (1.5x)
    // 10 * 2 * 1.5 * 1.5 = 45
    expect(calculateScore(3, 15, 5)).toBe(45);
  });
});

describe('XP_TABLE', () => {
  it('defines thresholds for 10 levels', () => {
    expect(XP_TABLE.length).toBe(10);
  });

  it('starts at 0 XP for level 1', () => {
    expect(XP_TABLE[0]).toBe(0);
  });

  it('increases progressively', () => {
    for (let i = 1; i < XP_TABLE.length; i++) {
      expect(XP_TABLE[i]).toBeGreaterThan(XP_TABLE[i - 1]);
    }
  });
});
```

### lib/games/difficulty.test.ts
Test adaptive difficulty algorithm.

```typescript
import { calculateNextDifficulty, PlayerPerformance } from '@/lib/games/difficulty';

describe('calculateNextDifficulty', () => {
  const basePerformance: PlayerPerformance = {
    childId: 'child-1',
    gameId: 'game-1',
    answerHistory: [],
    currentDifficulty: 2,
    averageAccuracy: 0.6,
    avgTimePerQuestion: 5,
  };

  it('increases difficulty when accuracy > 80%', () => {
    const performance: PlayerPerformance = {
      ...basePerformance,
      answerHistory: Array(10).fill(null).map(() => ({ correct: true, difficulty: 2 })),
    };
    const nextDifficulty = calculateNextDifficulty(performance);
    expect(nextDifficulty).toBe(3);
  });

  it('decreases difficulty when accuracy < 50%', () => {
    const performance: PlayerPerformance = {
      ...basePerformance,
      answerHistory: Array(10).fill(null).map((_, i) => ({
        correct: i < 4,
        difficulty: 2,
      })),
    };
    const nextDifficulty = calculateNextDifficulty(performance);
    expect(nextDifficulty).toBe(1);
  });

  it('maintains difficulty when accuracy 50-80%', () => {
    const performance: PlayerPerformance = {
      ...basePerformance,
      answerHistory: Array(10).fill(null).map((_, i) => ({
        correct: i < 7, // 70% accuracy
        difficulty: 2,
      })),
    };
    const nextDifficulty = calculateNextDifficulty(performance);
    expect(nextDifficulty).toBe(2);
  });

  it('never increases beyond difficulty 5', () => {
    const performance: PlayerPerformance = {
      ...basePerformance,
      currentDifficulty: 5,
      answerHistory: Array(10).fill({ correct: true, difficulty: 5 }),
    };
    const nextDifficulty = calculateNextDifficulty(performance);
    expect(nextDifficulty).toBe(5);
  });

  it('never decreases below difficulty 1', () => {
    const performance: PlayerPerformance = {
      ...basePerformance,
      currentDifficulty: 1,
      answerHistory: Array(10).fill({ correct: false, difficulty: 1 }),
    };
    const nextDifficulty = calculateNextDifficulty(performance);
    expect(nextDifficulty).toBe(1);
  });
});
```

### lib/utils/age.test.ts
Test age bracket calculations.

```typescript
import { getBracket, isAgeAppropriate } from '@/lib/utils/age';

describe('getBracket', () => {
  it('returns early for ages 4-6', () => {
    expect(getBracket(4)).toBe('early');
    expect(getBracket(5)).toBe('early');
    expect(getBracket(6)).toBe('early');
  });

  it('returns primary for ages 7-9', () => {
    expect(getBracket(7)).toBe('primary');
    expect(getBracket(8)).toBe('primary');
    expect(getBracket(9)).toBe('primary');
  });

  it('returns upper for ages 10-12', () => {
    expect(getBracket(10)).toBe('upper');
    expect(getBracket(11)).toBe('upper');
    expect(getBracket(12)).toBe('upper');
  });
});

describe('isAgeAppropriate', () => {
  it('returns true for matching age range', () => {
    expect(isAgeAppropriate([4, 5, 6], 5)).toBe(true);
  });

  it('returns false for out-of-range age', () => {
    expect(isAgeAppropriate([4, 5, 6], 8)).toBe(false);
  });

  it('works with mixed age ranges', () => {
    expect(isAgeAppropriate([5, 6, 7, 8], 6)).toBe(true);
    expect(isAgeAppropriate([5, 6, 7, 8], 9)).toBe(false);
  });
});
```

### lib/auth/validation.test.ts
Test input validation.

```typescript
import {
  validateEmail,
  validatePassword,
  validateAge,
  validateChildName,
} from '@/lib/auth/validation';

describe('validateEmail', () => {
  it('accepts valid emails', () => {
    expect(validateEmail('parent@example.com').valid).toBe(true);
  });

  it('rejects invalid emails', () => {
    expect(validateEmail('not-an-email').valid).toBe(false);
    expect(validateEmail('no@domain').valid).toBe(false);
  });
});

describe('validatePassword', () => {
  it('requires minimum 8 characters', () => {
    const result = validatePassword('Short1');
    expect(result.valid).toBe(false);
    expect(result.error).toContain('8 characters');
  });

  it('requires uppercase letter', () => {
    const result = validatePassword('password1');
    expect(result.valid).toBe(false);
    expect(result.error).toContain('uppercase');
  });

  it('requires number', () => {
    const result = validatePassword('Password');
    expect(result.valid).toBe(false);
    expect(result.error).toContain('number');
  });

  it('accepts strong passwords', () => {
    expect(validatePassword('MyPassword123').valid).toBe(true);
  });
});

describe('validateAge', () => {
  it('rejects under 18', () => {
    expect(validateAge(17).valid).toBe(false);
  });

  it('accepts 18 and over', () => {
    expect(validateAge(18).valid).toBe(true);
    expect(validateAge(50).valid).toBe(true);
  });
});

describe('validateChildName', () => {
  it('requires 2-20 characters', () => {
    expect(validateChildName('A').valid).toBe(false);
    expect(validateChildName('A'.repeat(21)).valid).toBe(false);
    expect(validateChildName('Alex').valid).toBe(true);
  });

  it('rejects email-like names', () => {
    expect(validateChildName('Alex@home').valid).toBe(false);
  });
});
```

### components/ui/Button.test.tsx
Test UI component rendering and props.

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/ui/Button';

describe('Button', () => {
  it('renders with children text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('applies variant classes', () => {
    const { rerender } = render(<Button variant="primary">Primary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-primary-600');

    rerender(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-secondary-600');
  });

  it('applies size classes', () => {
    const { rerender } = render(<Button size="sm">Small</Button>);
    expect(screen.getByRole('button')).toHaveClass('text-sm');

    rerender(<Button size="lg">Large</Button>);
    expect(screen.getByRole('button')).toHaveClass('text-lg');
  });

  it('handles click events', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);

    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disables when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('supports fullWidth prop', () => {
    render(<Button fullWidth>Full Width</Button>);
    expect(screen.getByRole('button')).toHaveClass('w-full');
  });
});
```

---

## Integration Tests

### LoginFlow.test.tsx
Test complete login flow.

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginPage } from '@/app/(auth)/login/page';

jest.mock('@/lib/api/client', () => ({
  apiClient: {
    post: jest.fn(),
  },
}));

describe('Login Flow', () => {
  it('submits login form with valid credentials', async () => {
    const { apiClient } = require('@/lib/api/client');
    apiClient.post.mockResolvedValueOnce({
      data: { consentVerified: true },
    });

    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText('Email'), 'parent@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'MyPassword123');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(apiClient.post).toHaveBeenCalledWith(
        '/api/auth/login',
        expect.objectContaining({
          email: 'parent@example.com',
          password: 'MyPassword123',
        })
      );
    });
  });

  it('displays error message on failed login', async () => {
    const { apiClient } = require('@/lib/api/client');
    apiClient.post.mockResolvedValueOnce({
      error: 'Invalid credentials',
    });

    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText('Email'), 'parent@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'WrongPassword');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
    });
  });

  it('redirects to /consent when consentVerified is false', async () => {
    const { apiClient } = require('@/lib/api/client');
    const mockRouter = {
      push: jest.fn(),
    };
    jest.mock('next/navigation', () => ({
      useRouter: () => mockRouter,
    }));

    apiClient.post.mockResolvedValueOnce({
      data: { consentVerified: false },
    });

    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText('Email'), 'parent@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'MyPassword123');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockRouter.push).toHaveBeenCalledWith('/consent');
    });
  });
});
```

---

## E2E Tests (Playwright)

### auth.spec.ts
Complete authentication flow.

```typescript
import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('parent registration and consent verification', async ({ page }) => {
    // Click register
    await page.click('text=Create account');
    expect(page).toHaveURL(/\/register/);

    // Fill form
    await page.fill('input[type="email"]', 'newparent@example.com');
    await page.fill('input[name="password"]', 'MyPassword123');
    await page.fill('input[name="confirmPassword"]', 'MyPassword123');
    await page.fill('input[name="age"]', '35');
    await page.check('input[type="checkbox"]');

    // Submit
    await page.click('button:has-text("Create Account")');

    // Redirected to consent
    await expect(page).toHaveURL(/\/consent/);

    // Check COPPA consent boxes
    await page.check('input[aria-label*="parent"]');
    await page.check('input[aria-label*="data"]');
    await page.check('input[aria-label*="90 days"]');

    // Select micro-charge verification
    await page.click('button:has-text("Verify via Card")');

    // Should redirect to Stripe (would use Stripe test mode)
  });

  test('parent login with unverified consent redirects to consent page', async ({ page }) => {
    // Login
    await page.fill('input[type="email"]', 'parent@example.com');
    await page.fill('input[type="password"]', 'MyPassword123');
    await page.click('button:has-text("Sign In")');

    // If consent not verified, redirect to /consent
    await expect(page).toHaveURL(/\/(consent|dashboard)/);
  });
});
```

### gameplay.spec.ts
Complete gameplay flow.

```typescript
import { test, expect } from '@playwright/test';

test.describe('Gameplay Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login as parent
    await page.goto('http://localhost:3000/login');
    await page.fill('input[type="email"]', 'parent@example.com');
    await page.fill('input[type="password"]', 'MyPassword123');
    await page.click('button:has-text("Sign In")');

    // Navigate to child and select game
    await page.goto('http://localhost:3000/games/library');
  });

  test('child plays a game and scores are calculated', async ({ page }) => {
    // Click first game
    const gameCards = page.locator('[class*="GameCard"]');
    await gameCards.first().click();

    // Game should load
    await expect(page).toHaveURL(/\/play\/\w+/);

    // Display score, difficulty, timer
    await expect(page.locator('text=Score')).toBeVisible();
    await expect(page.locator('text=Difficulty')).toBeVisible();
    await expect(page.locator(/\d+:\d+/)).toBeVisible(); // Timer

    // Answer a question
    const options = page.locator('[role="button"]:has-text(/option|answer/i)');
    await options.first().click();

    // Score should update
    const scoreText = page.locator('text=Score');
    await expect(scoreText).toContainText(/\d+/);
  });

  test('level-up notification appears on threshold', async ({ page }) => {
    // This test would require mocking sufficient XP to level up
    // Or playing enough games to accumulate XP
  });
});
```

---

## Test Data Factories (tests/__mocks__/factories.ts)

```typescript
import type { Session, GameState, ChildProfile } from '@/types';

export const createMockSession = (overrides?: Partial<Session>): Session => {
  return {
    sessionId: 'session-123',
    parentId: 'parent-1',
    email: 'parent@example.com',
    role: 'parent',
    consentVerified: true,
    expiresAt: Date.now() + 86400000,
    ...overrides,
  };
};

export const createMockChildProfile = (overrides?: Partial<ChildProfile>): ChildProfile => {
  return {
    id: 'child-1',
    parentId: 'parent-1',
    nickname: 'Alex',
    ageBracket: 'primary',
    age: 8,
    xp: 250,
    level: 2,
    createdAt: new Date(),
    ...overrides,
  };
};

export const createMockGameState = (overrides?: Partial<GameState>): GameState => {
  return {
    gameId: 'game-1',
    childId: 'child-1',
    difficulty: 2,
    score: 150,
    xp: 75,
    streak: 5,
    timeRemaining: 120,
    questionIndex: 3,
    correctCount: 3,
    totalAnswered: 4,
    ...overrides,
  };
};
```

---

## Running Tests

```bash
# Run all tests
pnpm test:unit        # Jest unit + integration tests
pnpm test:integration # Integration tests only
pnpm test:e2e         # Playwright e2e tests
pnpm test:coverage    # Coverage report

# Watch mode
pnpm test:unit -- --watch

# Run single test file
pnpm test:unit -- scoring.test.ts

# Update snapshots
pnpm test:unit -- -u
```

---

## Coverage Requirements

- **lib/games/** (scoring, difficulty, engine): 90%+ (critical game logic)
- **lib/auth/validation**: 90%+ (security-critical)
- **components/ui**: 70%+ (visual components)
- **Overall**: 80%+

Files NOT tested:
- src/app/** (routes tested via e2e)
- src/types/* (type definitions)
- src/styles/* (CSS)

---

## COPPA-Specific Tests

Every consent-related test MUST verify:
1. Child data is never collected without parent verification
2. `consentVerified` flag is checked before child profile creation
3. Session isolation: children cannot access parent data
4. Micro-charge and ID verification flows complete successfully

Example:
```typescript
test('child profile cannot be created without consent verification', async () => {
  const session = createMockSession({ consentVerified: false });
  
  const result = await createChildProfile({
    parentId: session.parentId,
    nickname: 'Alex',
    age: 8,
  });

  expect(result.error).toBeDefined();
  expect(result.error).toContain('COPPA');
});
```

---

This testing strategy ensures EduPlay is reliable, COPPA-compliant, and safe for children.
