# EduPlay src/ Directory Context

## Code Organization Principles

The `src/` directory is organized by **function and concern**, not by feature. This enables:
- Shared components across multiple pages
- Centralized business logic in lib/
- Clear separation of concerns
- Easier testing and refactoring

---

## Directory Structure Deep Dive

### src/app/ — Routes and Page Components
- Contains **only route definitions** and minimal logic
- Route groups organize by user flow: (auth), (dashboard), (games)
- Each route group has its own `layout.tsx` for shared UI and context
- `page.tsx` files are **server components by default** unless interactivity is needed
- Use `'use client'` directive sparingly, only for interactive sections
- Leverage Server Components for:
  - Database queries (future Prisma integration)
  - Session validation
  - Rendering lists of data
  - SEO-critical content

Example: `src/app/(games)/library/page.tsx` is a server component that:
1. Fetches games from database
2. Filters by age bracket (from `lib/utils/age.ts`)
3. Renders GameCard components
4. Wraps interactive filter UI in a client component

### src/components/ — Reusable Components

#### components/ui/ — Primitive Components
- **Button.tsx**: Base button with variants (primary, secondary, outline, ghost) and sizes (sm, md, lg)
- **Input.tsx**: Text input, email, password with validation feedback
- **Card.tsx**: Container component with padding, border, shadow
- **Badge.tsx**: Small label for tags, difficulty indicators, achievements
- **Avatar.tsx**: User profile picture with fallback initials
- **ProgressBar.tsx**: Horizontal progress indicator
- **Modal.tsx**: Dialog overlay for forms, confirmations
- **Checkbox.tsx**: Accessible checkbox with label
- **Select.tsx**: Dropdown selector

All UI components:
- Use `React.forwardRef` for ref forwarding
- Export `ComponentNameProps` interface
- Support `className` and `children` props
- Implement accessibility: `aria-*` labels, focus rings, keyboard navigation
- Use `cn()` utility for className merging

#### components/games/ — Game-Specific Components
- **GameCard.tsx**: Displays game in library grid, shows age bracket, difficulty, subject
- **ScoreDisplay.tsx**: Shows current score, XP earned, streak counter during gameplay
- **DifficultyIndicator.tsx**: Visual representation of difficulty 1-5 (stars or bars)
- **GameTimer.tsx**: Countdown timer or elapsed time display, triggers pause on timeout
- **GameControlBar.tsx**: Pause/Resume/Quit buttons during play
- **AchievementNotification.tsx**: Toast popup for level-up, new badges

#### components/layout/ — Page Frame Components
- **Header.tsx**: Top navigation bar, logo, user menu
- **Footer.tsx**: Bottom section with links, copyright, support links
- **Sidebar.tsx**: Left sidebar for (dashboard) routes, navigation menu
- **AuthCard.tsx**: Centered card container for login/register pages
- **GameNavBar.tsx**: Navigation overlay for (games) routes

### src/lib/ — Business Logic

#### lib/api/ — API Client and Endpoints
- **client.ts**: Generic fetch wrapper
  - Injects `Authorization: Bearer {token}` header
  - Wraps response in `ApiResponse<T>` type
  - Handles errors with try/catch, returns `{ data?, error? }`
  - Example: `const { data: user, error } = await apiClient.get('/users/me')`
- **endpoints.ts**: Constants for API routes
  ```typescript
  export const ENDPOINTS = {
    AUTH: '/api/auth',
    USERS: '/api/users',
    GAMES: '/api/games',
    PROFILES: '/api/profiles',
    SESSIONS: '/api/sessions',
  } as const;
  ```

#### lib/auth/ — Session Management and Guards
- **session.ts**: JWT session handling
  - `getSession()`: Retrieve current session from httpOnly cookie
  - `createSession(payload)`: Create new JWT and set httpOnly cookie
  - `destroySession()`: Clear session cookie on logout
  - Session shape: `{ parentId, childId?, consentVerified, role, expiresAt }`
- **guards.ts**: Route protection functions (throw redirect if unauthorized)
  - `requireAuth()`: Redirect to /login if not logged in
  - `requireParent()`: Redirect if not parent role
  - `requireConsent()`: Redirect to /consent if COPPA not verified
  - `requireChild()`: Redirect if not child session
  - All guards return typed session object or throw
- **validation.ts**: Input validation for auth
  - `validateEmail(email)`: RFC5322 compliant, returns `{ valid, error? }`
  - `validatePassword(password)`: Min 8 chars, requires uppercase + number
  - `validateAge(age)`: Min 18 for parent accounts
  - `validateChildName(name)`: 2-20 chars, no email patterns
  - All validators return `{ valid, error? }` with user-friendly messages

#### lib/games/ — Game Engine and Mechanics
- **engine.ts**: Core game state management
  - `GameState` interface: `{ gameId, childId, difficulty, score, xp, streak, timeRemaining, items }`
  - `GameConfig` interface: `{ baseScore, timeLimit, questions, maxDifficulty }`
  - `initializeGame()`: Create new GameState from GameConfig
  - `updateScore()`: Apply scoring formula (see scoring.ts)
  - `checkLevelUp()`: Compare XP against XP_TABLE
- **difficulty.ts**: Adaptive difficulty algorithm
  - `PlayerPerformance` type: `{ answers, correctCount, avgTime, difficulty }`
  - `calculateNextDifficulty()`: Exponential moving average of success rate
  - Rules: Never jump more than 1 level, min 1, max 5
  - Increases at >80% accuracy, decreases at <50%
  - Example: If child scores 90% on difficulty 2, suggest difficulty 3 next
- **scoring.ts**: Multi-factor score calculation
  - Base score × difficulty multiplier × time bonus × streak multiplier
  - `XP_TABLE`: [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500] (next level thresholds)
  - Time bonus: max at 30s, decreases linearly after
  - Streak multiplier: +10% per streak (capped at 2x)

#### lib/utils/ — Helper Functions
- **cn.ts**: Merge classNames with proper dedupe
  ```typescript
  export const cn = (...classes: (string | undefined)[]) => {
    return classes.filter(Boolean).join(' ');
  };
  ```
- **age.ts**: Age bracket utilities
  - `getBracket(age)`: Returns 'early' (4-6), 'primary' (7-9), or 'upper' (10-12)
  - `isAgeAppropriate(gameAges, childAge)`: Check if game is suitable
  - Used to filter game library
- **validation.ts**: General input validation
  - Email, password, age validators
  - Returns `{ valid: boolean, error?: string }`

### src/types/ — Centralized Type Definitions
- **index.ts**: Single file with all TypeScript interfaces
  - Import as `import type { GameState, User } from '@/types'`
  - Includes:
    - `User`: `{ id, email, role: 'parent' | 'child', createdAt }`
    - `ChildProfile`: `{ id, parentId, nickname, ageBracket, xp, level }`
    - `GameSession`: `{ gameId, childId, difficulty, score, xp, streak, completedAt }`
    - `ApiResponse<T>`: `{ data?: T, error?: string }`
  - Avoid circular imports; types are top-level only

### src/styles/ — Global Styling
- **globals.css**: Tailwind directives + custom CSS variables for colors
  - Imports Nunito font via `@import url(...)`
  - Defines CSS variables: `--primary: #6C5CE7`, `--secondary: #00B894`, etc.
  - Uses Tailwind `@layer` for global utility overrides

---

## Import Conventions

### Correct Import Order (src/components/games/GameCard.tsx example)

```typescript
// 1. React and React hooks
import React, { useState } from 'react';

// 2. Next.js imports
import Link from 'next/link';
import Image from 'next/image';

// 3. Third-party libraries
import { motion } from 'framer-motion'; // if used

// 4. @/ path aliases (absolute imports from src/)
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils/cn';
import { isAgeAppropriate } from '@/lib/utils/age';

// 5. Relative imports
import { gameImages } from '../assets/images';

// 6. Type imports (using import type)
import type { Game, ChildProfile } from '@/types';

// 7. Styles
import './GameCard.css'; // if needed (prefer Tailwind)

export interface GameCardProps {
  game: Game;
  childAge: number;
  onClick?: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, childAge, onClick }) => {
  // component logic
};
```

---

## @/ Path Alias Usage

All imports from `src/` directory **must** use the `@/` alias. This:
- Enables fast refactoring (move files without breaking imports)
- Reduces relative path complexity (`../../../../components/Button` becomes `@/components/Button`)
- Makes imports clear and scannable

Set in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## Component Export Patterns

### Pages (Default Export)
```typescript
// src/app/(games)/library/page.tsx
export default function GameLibraryPage() {
  // page-specific logic
}
```

### Reusable Components (Named Export + Props Interface)
```typescript
// src/components/games/GameCard.tsx
export interface GameCardProps {
  game: Game;
  onPlay: (gameId: string) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onPlay }) => {
  // component logic
};
```

### Barrel Exports
```typescript
// src/components/layout/index.ts
export { Header } from './Header';
export { Footer } from './Footer';
export { Sidebar } from './Sidebar';

// Usage in another file:
import { Header, Footer } from '@/components/layout';
```

---

## Accessibility Standards

Every component must meet WCAG 2.1 AA:
- Interactive elements have focus rings: `focus:ring-2 ring-primary-500`
- Buttons have `aria-label` or visible text
- Inputs have associated `<label>` with `htmlFor`
- Images have `alt` text or `aria-hidden` if decorative
- Modals trap focus and have `aria-modal="true"`
- Color alone never conveys information (use icons + text)

---

## Testing Structure

Tests mirror src/ structure:
```
tests/
├── unit/
│   ├── components/
│   │   ├── ui/Button.test.tsx
│   │   └── games/GameCard.test.tsx
│   └── lib/
│       ├── auth/session.test.ts
│       ├── games/scoring.test.ts
│       └── utils/age.test.ts
├── integration/
│   ├── LoginFlow.test.tsx
│   └── GamePlayFlow.test.tsx
└── e2e/
    ├── auth.spec.ts
    └── gameplay.spec.ts
```

---

## Performance Best Practices

1. **Code Splitting**: Each route loads independently, use dynamic imports for heavy components
2. **Image Optimization**: Use `next/image` for auto-optimization
3. **Font Optimization**: Nunito imported via `next/font/google` with `font-display: swap`
4. **Data Fetching**: Use Server Components for data, memoize expensive computations
5. **Avoid Inline Styles**: Use Tailwind classes instead
6. **Minimize Client Components**: Keep 'use client' sections small and focused

---

## Common Patterns

### Server Component with Client Interaction
```typescript
// src/app/(games)/library/page.tsx — Server Component
import { GameCard } from '@/components/games/GameCard';
import { GameFilter } from './GameFilter'; // 'use client' wrapper

export default async function GameLibraryPage() {
  const games = await fetchGames(); // Server-side data fetch
  
  return (
    <>
      <GameFilter /> {/* Client component wraps interactive filter */}
      <div className="grid gap-4">
        {games.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </>
  );
}
```

### API Client Usage
```typescript
// src/app/(dashboard)/parent/page.tsx
import { apiClient } from '@/lib/api/client';

export default async function ParentDashboard() {
  const { data: children, error } = await apiClient.get('/profiles');
  
  if (error) {
    throw new Error('Failed to load children');
  }
  
  return (
    // render children list
  );
}
```

---

This structure keeps EduPlay maintainable, testable, and scalable as the game library grows.
