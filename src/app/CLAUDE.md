# EduPlay src/app/ Routing Context

## Routing Architecture

EduPlay uses Next.js 14 App Router with **route groups** to organize the application by user flows and authentication states. This approach:
- Isolates authentication concerns in (auth)
- Provides dedicated layouts for parent and child experiences in (dashboard)
- Centralizes game-related routes in (games)
- Enables different visual treatments per flow without redundant code

Route groups are denoted by parentheses: `(auth)`, `(dashboard)`, `(games)`. They do NOT appear in the URL.

---

## Complete Route Map

```
/                              → Root landing page (public, server component)
├── (auth)/
│   ├── layout.tsx            → Auth flow layout (centered card UI)
│   ├── login                 → Parent login page
│   ├── register              → Parent registration page
│   └── consent               → COPPA parental consent verification
├── (dashboard)/
│   ├── layout.tsx            → Dashboard layout (sidebar + main content)
│   ├── parent                → Parent dashboard (child management, progress)
│   └── child                 → Child dashboard (play history, achievements, stats)
├── (games)/
│   ├── layout.tsx            → Games flow layout (game nav bar)
│   ├── library               → Game library (grid, filters, search)
│   └── play/[gameId]         → Game play page (canvas, score, controls)
├── not-found.tsx             → Custom 404 page
└── error.tsx                 → Global error boundary (if created)
```

---

## Root Layout and Page

### src/app/layout.tsx
```typescript
import { Nunito } from 'next/font/google';
import { Metadata } from 'next';
import '@/styles/globals.css';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'EduPlay - Learning Through Games',
  description: 'Educational gaming platform for kids ages 4-12',
  viewport: { width: 'device-width', initialScale: 1 },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunito.className}>
      <body className="bg-light-gray-50 text-neutral-800">
        {children}
      </body>
    </html>
  );
}
```

Key decisions:
- Nunito font loaded via `next/font/google` with `display: swap` for fast first paint
- Global styles imported here; all colors defined in Tailwind and CSS variables
- No providers needed yet (may add if auth context added later)
- Metadata set for SEO and basic page info

### src/app/page.tsx
```typescript
// Landing page: public, server component, can have interactive sections

export default function HomePage() {
  return (
    <>
      {/* Hero section, feature overview */}
      <HeroSection />
      
      {/* Interactive CTA sections wrapped in 'use client' if needed */}
      <CtaSection />
      
      {/* Games showcase, testimonials */}
      <GamesShowcase />
    </>
  );
}
```

---

## (auth) Route Group — Authentication Flow

### Purpose
Handle parent registration, login, and COPPA parental consent verification. All routes redirect to dashboard if already authenticated.

### src/app/(auth)/layout.tsx
```typescript
'use client';

import { AuthCard } from '@/components/layout/AuthCard';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center p-4">
      <AuthCard>
        {children}
      </AuthCard>
    </div>
  );
}
```

Features:
- Centered card UI with gradient background
- AuthCard component wraps all child pages for consistent styling
- Client component (needs interactivity for session checking)

### src/app/(auth)/login/page.tsx
```typescript
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Call NextAuth signIn or custom API
      // On success, redirect to /dashboard/parent
      // On error, set error message
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="text-3xl font-bold text-primary-600">Welcome Back</h1>
      <p className="text-neutral-600">Sign in to manage your children's learning</p>
      
      <Input
        type="email"
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      
      <Input
        type="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      
      {error && <p className="text-red-600 text-sm">{error}</p>}
      
      <Button type="submit" disabled={isLoading} variant="primary" fullWidth>
        {isLoading ? 'Signing in...' : 'Sign In'}
      </Button>
      
      <p className="text-center text-neutral-600">
        New to EduPlay? <Link href="/register" className="text-primary-600 font-semibold">Create account</Link>
      </p>
    </form>
  );
}
```

### src/app/(auth)/register/page.tsx
```typescript
// Parent registration: email, password, age verification
// Email verification required before proceeding to consent
// Password must be min 8 chars, uppercase + number (validated via lib/auth/validation.ts)
```

### src/app/(auth)/consent/page.tsx
```typescript
// COPPA parental consent verification workflow:
// 1. Display consent form (legal language, parent acknowledgments)
// 2. Offer verification method: micro-charge ($0.50 via Stripe) or ID verification (Yoti/Jumio)
// 3. On success, set consentVerified flag in session
// 4. Redirect to /dashboard/parent to create first child profile
// 
// CRITICAL: Do NOT proceed without verified consent
// All child PII collection blocked until this page completed
```

---

## (dashboard) Route Group — Parent and Child Dashboards

### Purpose
Central hub for parents to manage children and for children to access their learning content. Separate layouts and pages for parent vs. child roles.

### src/app/(dashboard)/layout.tsx
```typescript
'use client';

import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { requireAuth } from '@/lib/auth/guards';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Verify session in parent component or use useEffect hook
  // Redirect to /login if unauthorized
  
  return (
    <div className="flex h-screen bg-light-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
```

### src/app/(dashboard)/parent/page.tsx
```typescript
// Parent Dashboard: Server component with 'use client' sections for interactivity
// 
// Displays:
// 1. List of child profiles managed by this parent
// 2. "Add Child" button (prompts for child nickname, age)
// 3. Progress summary for each child (XP, level, games played, time spent)
// 4. Quick actions: edit child profile, view detailed stats, manage controls
// 
// Calls lib/auth/guards.ts requireParent() to verify role
// Fetches child profiles via apiClient.get('/profiles')
```

### src/app/(dashboard)/child/page.tsx
```typescript
// Child Dashboard: Personalized hub for learning
// 
// Displays:
// 1. Welcome greeting with child's nickname and avatar
// 2. Current level, XP, streak counter
// 3. "Play Games" button (redirect to /games/library)
// 4. Recent achievements, badges unlocked
// 5. Time tracking (if parental controls enabled)
// 6. Leaderboard (optional, compare against own previous scores)
// 
// Calls lib/auth/guards.ts requireChild() to verify session
// Uses lib/utils/age.ts to show age-appropriate content
```

---

## (games) Route Group — Game Library and Play

### Purpose
Game discovery and play experience. Includes library with filtering and the game canvas.

### src/app/(games)/layout.tsx
```typescript
'use client';

import { GameNavBar } from '@/components/layout/GameNavBar';

export default function GamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex flex-col bg-primary-50">
      <GameNavBar /> {/* Overlay navigation, pause/quit in play mode */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
```

### src/app/(games)/library/page.tsx
```typescript
// Game Library: Server component with client filter UI
// 
// Displays:
// 1. Grid of GameCard components (3-4 columns responsive)
// 2. Filters: Subject (Math, Science, Reading, Art), Difficulty, Age Bracket
// 3. Search bar to find games by name or description
// 4. Sort options: Most Popular, Recently Added, Best Rating
// 
// Calls lib/utils/age.ts isAgeAppropriate() to filter by child age
// Responsive grid: md:grid-cols-2, lg:grid-cols-3
// 
// GameCard shows:
// - Game thumbnail image
// - Title and description (2 lines max)
// - Subject badge (Math, Science, etc.)
// - Difficulty indicator (1-5 stars)
// - Age range label (4-6 years, 7-9 years, etc.)
// - XP reward
```

### src/app/(games)/play/[gameId]/page.tsx
```typescript
// Game Play Canvas: Renders actual game, captures score and performance
// 
// Dynamic route parameter: gameId from URL
// 
// Displays:
// 1. Game canvas (canvas element or interactive React components)
// 2. ScoreDisplay: current score, XP earned, streak
// 3. DifficultyIndicator: visual representation of current difficulty
// 4. GameTimer: countdown timer or elapsed time
// 5. GameControlBar: Pause, Resume, Quit buttons
// 
// During gameplay:
// - Update game state via lib/games/engine.ts
// - Apply scoring formula via lib/games/scoring.ts
// - Check for level-up against XP_TABLE
// - Adapt difficulty via lib/games/difficulty.ts based on performance
// 
// On game completion:
// - Save GameSession to database
// - Update child's XP and level
// - Show achievement notifications if level-up or badge unlocked
// - Redirect to results page or library
// 
// Session validation: requireChild() from guards, ensure consent verified
```

---

## Loading and Error Handling

### loading.tsx Files
```typescript
// src/app/(games)/library/loading.tsx
// Shown while library is fetching games from database
export default function GameLibraryLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-lg h-64 animate-pulse" />
      ))}
    </div>
  );
}
```

### error.tsx Files
```typescript
// src/app/(games)/error.tsx
'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export default function GamesErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Games error:', error);
  }, [error]);

  return (
    <div className="h-screen flex items-center justify-center bg-secondary-50">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-neutral-800 mb-4">Oops!</h1>
        <p className="text-neutral-600 mb-6">Something went wrong loading games</p>
        <Button onClick={reset} variant="primary">
          Try Again
        </Button>
      </div>
    </div>
  );
}
```

---

## not-found.tsx

```typescript
// src/app/not-found.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center bg-light-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-600 mb-4">404</h1>
        <p className="text-2xl text-neutral-800 mb-2">Page Not Found</p>
        <p className="text-neutral-600 mb-8">The page you're looking for doesn't exist</p>
        <Link href="/">
          <Button variant="primary">Go Home</Button>
        </Link>
      </div>
    </div>
  );
}
```

---

## Server vs. Client Components

### Server Components (Default)
Use for:
- Fetching data from database (future Prisma)
- Session validation
- Rendering lists of static content
- SEO-critical pages

```typescript
// src/app/(games)/library/page.tsx
export default async function GameLibraryPage() {
  const games = await fetchGames();
  // No 'use client' directive
  return (
    // render games
  );
}
```

### Client Components (When Interactivity Needed)
Use for:
- Forms with client-side validation
- Interactive filters
- Event handlers (onClick, onChange)
- React hooks (useState, useEffect)
- Real-time game updates

```typescript
'use client'; // Directive at top of file

import { useState } from 'react';

export default function GameFilter() {
  const [difficulty, setDifficulty] = useState<number | null>(null);
  
  return (
    // interactive filter UI
  );
}
```

**Best Practice**: Keep client components small and isolated. Page component can be server, but wrap interactive sections in client components.

---

## URL Structure and Navigation

```typescript
// Navigate between routes using Link or useRouter
import Link from 'next/link';

// Parent viewing child progress
<Link href={`/dashboard/parent`}>Dashboard</Link>

// Child entering game
<Link href={`/games/play/${gameId}`}>Play Game</Link>

// Using useRouter for programmatic navigation
'use client';
import { useRouter } from 'next/navigation'; // App Router uses 'next/navigation', not 'next/router'

export function GameCard({ gameId, onPlay }) {
  const router = useRouter();
  
  const handlePlay = () => {
    router.push(`/games/play/${gameId}`);
  };
  
  return <button onClick={handlePlay}>Play</button>;
}
```

---

## Key Principles

1. **Minimal Logic in Pages**: Pages delegate to components and lib/ utilities
2. **Server Components First**: Use them for data fetching and rendering
3. **Client Components Last**: Only when interactivity is required
4. **Route Groups for Organization**: (auth), (dashboard), (games) keep flows separate
5. **Shared Layouts per Group**: Each group has own layout.tsx for consistent UI
6. **Error Boundaries**: error.tsx per route group for graceful error handling
7. **Loading States**: loading.tsx files show skeleton or spinner while data loads
8. **No Middleware Logic in Pages**: Use guards from lib/auth/guards.ts instead

This routing structure makes EduPlay scalable and maintainable as new features are added.
