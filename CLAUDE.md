# EduPlay Project Context

## Project Overview

**EduPlay** is an educational gaming platform designed for children ages 4-12. It combines engaging game mechanics with pedagogically sound learning objectives, all while maintaining strict COPPA (Children's Online Privacy Protection Act) compliance for parental consent and data protection.

### Core Mission
Transform learning into play. Every game is designed to teach while entertaining, with adaptive difficulty that grows with each child.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router for server-first architecture)
- **Language**: TypeScript 5 (strict mode enabled)
- **Styling**: Tailwind CSS 3.4 (utility-first, no CSS modules)
- **UI Framework**: React 18 (server components by default, client components when needed)
- **Package Manager**: pnpm (fast, disk-efficient)
- **Authentication**: NextAuth.js (JWT in httpOnly cookies)
- **Database**: PostgreSQL (via Prisma ORM in future phases)
- **Testing**: Jest + React Testing Library (unit/integration) + Playwright (e2e)
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions

---

## Architecture Overview

### Directory Structure
```
src/
├── app/                    # Route handlers and page components
│   ├── (auth)/            # Login, register, COPPA consent flow
│   ├── (dashboard)/       # Parent and child dashboards
│   ├── (games)/           # Game library and play routes
│   ├── layout.tsx         # Root layout with font + metadata
│   ├── page.tsx           # Landing page
│   └── not-found.tsx      # Custom 404
├── components/            # Reusable React components
│   ├── ui/               # Primitive UI components (Button, Input, Card, etc.)
│   ├── games/            # Game-specific components (GameCard, ScoreDisplay, etc.)
│   └── layout/           # Page frame components (Header, Footer, Sidebar)
├── lib/                   # Business logic and utilities
│   ├── api/              # Fetch client and endpoint definitions
│   ├── auth/             # Session management, guards, validation
│   ├── games/            # Game engine, difficulty, scoring logic
│   └── utils/            # Helper functions (cn, age, validation)
├── types/                # Central TypeScript type definitions
└── styles/               # Global styles (globals.css)
```

### Route Groups
```
(auth)
  /login           - Parent login page
  /register        - Parent registration page
  /consent         - COPPA consent flow (micro-charge or ID verification)

(dashboard)
  /parent          - Parent dashboard (manage children, view progress)
  /child           - Child dashboard (play history, achievements)

(games)
  /library         - Game library with filters (subject, age, difficulty)
  /play            - Game play canvas and controls
```

### Key Design Decisions

1. **App Router over Pages Router**: Server components reduce JavaScript sent to clients, improve SEO, enable native database queries
2. **Tailwind over CSS Modules**: Consistency across components, faster styling iterations, reduced bundle size
3. **TypeScript Strict Mode**: Catch bugs at compile time, improve code confidence
4. **pnpm over npm/yarn**: Faster installations, monorepo-ready, better disk space usage
5. **No external state management**: React Context + Server Components handle most state; local component state for UI interactions
6. **COPPA-first architecture**: Parental consent workflow is mandatory, child data collection strictly guarded

---

## Coding Conventions

### Component Patterns
- **Named exports** for utility functions and middleware
- **Default exports** for page components (app/ routes)
- **Named exports** for reusable components and component libraries
- **Arrow functions** for all function declarations (consistency)
- **Barrel exports** via `index.ts` files in component directories

### Import Order
1. React and React hooks
2. Next.js imports (next/image, next/link, etc.)
3. Third-party libraries
4. @/ path aliases (from src/)
5. Relative imports
6. Type imports (using `import type`)
7. Styles (CSS/SCSS)

### Naming Conventions
- **Components**: PascalCase (Button.tsx, GameCard.tsx)
- **Functions/Utils**: camelCase (cn.ts, getSession.ts)
- **Types/Interfaces**: PascalCase (GameState, PlayerPerformance)
- **Constants**: UPPER_SNAKE_CASE (XP_TABLE, API_BASE_URL)
- **Files**: Match exported symbol names

### Error Handling
- Wrap API calls in try/catch, return `{ data?, error? }` pattern
- Use error.tsx per route group with ErrorBoundary pattern
- Client-side validation before submission, server-side validation always
- Never expose sensitive errors to frontend (log to server, return generic message)

### TypeScript Usage
- Enable `strict: true` in tsconfig.json
- Prefer explicit return types for functions
- Use discriminated unions for async states (loading, success, error)
- Import types with `import type` to avoid circular dependencies

---

## Brand Identity

### Color Palette
- **Primary Purple**: #6C5CE7 (brand primary, CTA buttons, active states)
- **Secondary Teal**: #00B894 (success states, secondary CTAs, progress)
- **Accent Gold**: #FDCB6E (highlights, badges, achievement notifications)
- **Neutral Gray**: #2D3436 (text, borders)
- **Light Gray**: #F5F6FA (backgrounds, subtle dividers)

### Typography
- **Font Family**: Nunito (imported via next/font/google)
- **Font Weights**: 400 (regular), 600 (semibold), 700 (bold)
- **Headings**: Nunito Bold (700)
- **Body**: Nunito Regular (400)

### Tailwind Configuration
All brand colors are defined in `tailwind.config.ts`:
```typescript
colors: {
  primary: { 500: '#6C5CE7', ... },
  secondary: { 500: '#00B894', ... },
  accent: { 500: '#FDCB6E', ... }
}
```

Use Tailwind utility classes: `text-primary-500`, `bg-secondary-100`, `border-accent-500`

---

## COPPA Compliance (Non-Negotiable)

### Core Rules
1. **No child PII collection** without verified parental consent
   - Do NOT store child's full name, email, or birth date without consent
   - Store only: child nickname, age bracket (0-3 years), anonymous game data
2. **Parental consent workflow** is mandatory before child account creation
3. **Consent verification**: Micro-charge ($0.50 via Stripe) or ID verification (Yoti/Jumio)
4. **Session isolation**: Parent and child have separate sessions; children cannot access parent data
5. **Data retention**: Child profile data deleted 90 days after parent account deletion
6. **No third-party cookies** for child-initiated requests
7. **No behavioral targeting** for children under 13

### Implementation Points
- `lib/auth/guards.ts` includes `requireConsent()` to block child data access
- Consent flow: login → verify parent identity → COPPA form → micro-charge → child profile creation
- All child data queries include consent check: `if (!session.consentVerified) throw new UnauthorizedError()`

---

## Development Commands

```bash
# Install dependencies
pnpm install

# Development server (hot reload on port 3000)
pnpm dev

# Type checking
pnpm type-check

# Linting and formatting
pnpm lint
pnpm lint:fix
pnpm format

# Testing
pnpm test:unit        # Jest unit tests
pnpm test:integration # Integration tests
pnpm test:e2e         # Playwright e2e tests
pnpm test:coverage    # Coverage report

# Build for production
pnpm build
pnpm start
```

---

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3000
DATABASE_URL=postgresql://...
STRIPE_SECRET_KEY=sk_...
STRIPE_PUBLISHABLE_KEY=pk_...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
```

See `.env.example` for full list.

---

## CI/CD Pipeline

GitHub Actions runs on every pull request:
1. **Lint**: ESLint + Prettier check
2. **Type Check**: `pnpm type-check`
3. **Unit Tests**: Jest with 80%+ coverage requirement
4. **Build**: `pnpm build` must succeed

All checks must pass before merge to main.

---

## Performance Goals
- **Core Web Vitals**: LCP <2.5s, FID <100ms, CLS <0.1
- **Bundle Size**: <150KB gzipped
- **Time to Interactive**: <3s on 4G
- **Game Load Time**: <1s

---

## Resources
- Next.js App Router: https://nextjs.org/docs/app
- COPPA Rules: https://www.ftc.gov/coppa
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs
