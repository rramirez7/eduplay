# EduPlay CLAUDE.md Context Files Index

This directory contains 8 comprehensive CLAUDE.md context files that serve as single-source-of-truth documentation for the EduPlay project. Each file is specific to a directory level and provides guidance on conventions, patterns, and decisions for that level.

## File Locations and Content

### 1. Root: `/CLAUDE.md`
**Purpose**: High-level project overview and configuration
**Key Sections**:
- Project mission and target age group (4-12)
- Complete tech stack (Next.js 14, TypeScript 5, Tailwind CSS 3.4, React 18)
- Architecture overview with directory structure
- Route groups: (auth), (dashboard), (games)
- Key design decisions (App Router, Tailwind, pnpm, TypeScript strict)
- COPPA compliance framework (non-negotiable)
- Brand identity (Nunito font, colors: #6C5CE7 purple, #00B894 teal, #FDCB6E gold)
- Development commands and CI/CD pipeline

### 2. Source Code Organization: `/src/CLAUDE.md`
**Purpose**: Code organization principles and conventions
**Key Sections**:
- Folder structure: app/ (routes), components/ (UI), lib/ (logic), types/ (definitions)
- Component organization: UI primitives (ui/), game-specific (games/), page frames (layout/)
- Business logic organization: API client, auth, game engine, utilities
- Import conventions and @/ alias requirements
- Component export patterns (default for pages, named for components)
- Barrel exports via index.ts
- Accessibility standards (WCAG 2.1 AA)
- Testing structure mirroring src/
- Performance best practices

### 3. Routing Architecture: `/src/app/CLAUDE.md`
**Purpose**: Next.js 14 App Router setup and patterns
**Key Sections**:
- Complete route map with all endpoints
- Root layout.tsx (Nunito font via next/font/google, metadata, global styles)
- Route groups: (auth), (dashboard), (games) and their purposes
- loading.tsx and error.tsx patterns with examples
- Server components (default) vs. Client components (when needed)
- URL structure and navigation with useRouter
- Suspense boundaries for data fetching

### 4. Authentication & COPPA: `/src/app/(auth)/CLAUDE.md`
**Purpose**: Complete authentication flow and parental consent
**Key Sections**:
- Authentication flow diagram: Login → Register → COPPA Consent → Child Creation
- Session structure: parent (24h) vs. child (configurable 10-120min)
- Mandatory COPPA consent verification before child data collection
- /login/page.tsx with email/password, future OAuth
- /register/page.tsx with email validation, password complexity, age verification (18+)
- **CRITICAL** /consent/page.tsx with three mandatory checkboxes + verification method selection:
  * Micro-charge: $0.50 via Stripe
  * Government ID: Yoti/Jumio integration
- Session guards: requireAuth(), requireParent(), requireConsent(), requireChild()
- Backend API endpoints for auth and verification

### 5. Game Engine & Mechanics: `/src/app/(games)/CLAUDE.md`
**Purpose**: Game system architecture and learning mechanics
**Key Sections**:
- Game lifecycle: discovery → initialization → play → completion
- GameState interface with difficulty (1-5), score, XP, streak, timing
- Game engine functions:
  * `initializeGame()`: Create new game state
  * `recordAnswer()`: Apply scoring formula after each answer
  * `checkLevelUp()`: Detect progression to next level
- Adaptive difficulty algorithm:
  * Exponential moving average (EMA) of success rate
  * Increase at >80% accuracy, decrease at <50%
  * Never jump more than 1 level, min 1, max 5
- Scoring formula: `base × difficulty_multiplier × time_bonus × streak_multiplier`
- XP Table: [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500] (10 levels)
- Game library (/games/library) with subject/difficulty/age filters
- Game play (/games/play/[gameId]) with real-time canvas and state updates
- Game components: GameCard, ScoreDisplay, DifficultyIndicator, GameTimer, GameControlBar

### 6. Component Library: `/src/components/CLAUDE.md`
**Purpose**: Reusable component patterns and implementation
**Key Sections**:
- Component organization: UI primitives (ui/), game-specific (games/), layout (layout/)
- UI primitives with React.forwardRef:
  * Button (variants: primary, secondary, outline, ghost; sizes: sm, md, lg)
  * Input (with label, error, hint)
  * Card (container with border and shadow)
  * Badge (labeled tag with variants)
  * Avatar (with fallback initials)
  * ProgressBar (horizontal indicator)
  * Modal (dialog overlay)
  * Checkbox (accessible)
  * Select (dropdown)
- Game components:
  * GameCard (library display with thumbnail, age range, difficulty)
  * ScoreDisplay (live score, XP, streak)
  * DifficultyIndicator (visual 1-5 representation)
  * GameTimer (countdown MM:SS format)
  * GameControlBar (pause/resume/quit)
  * AchievementNotification (toast for level-up/badges)
- Layout components:
  * Header (logo, navigation, user menu)
  * Footer (links, copyright)
  * Sidebar (navigation for dashboard)
  * AuthCard (centered card for auth pages)
  * GameNavBar (overlay nav for games)
- Props pattern and accessibility requirements (WCAG 2.1 AA)
- Barrel exports via index.ts

### 7. Business Logic & Utilities: `/src/lib/CLAUDE.md`
**Purpose**: Reusable functions, API client, and logic
**Key Sections**:
- API client: `ApiClient` class with generic fetch wrapper
  * `ApiResponse<T>` type with data/error handling
  * Auto-injects Authorization header from httpOnly cookie
  * Returns `{ data?, error? }` pattern
- ENDPOINTS constants:
  * AUTH: /login, /register, /logout, /verify-consent, /verify-payment, /verify-id
  * USERS, PROFILES, GAMES, SESSIONS, PERFORMANCE
- Session management:
  * `getSession()`: Retrieve from httpOnly cookie
  * `createSession(payload)`: Create JWT with expiry
  * `destroySession()`: Clear on logout
  * `updateSession(updates)`: Update flags
- Route guards (server-side redirect):
  * `requireAuth()`: Redirect to /login if no session
  * `requireParent()`: Redirect if not parent role
  * `requireConsent()`: Redirect to /consent if not consentVerified
  * `requireChild()`: Redirect if not child session
- Input validation with error messages:
  * `validateEmail()`: RFC5322 compliant
  * `validatePassword()`: Min 8 chars, uppercase, number
  * `validateAge()`: Min 18 for parents, 4-12 for children
  * `validateChildName()`: 2-20 chars, no email patterns
- Game engine functions:
  * `initializeGame()`, `recordAnswer()`, `checkLevelUp()`
  * `calculateNextDifficulty()`: Adaptive algorithm
  * `calculateScore()`: Multi-factor formula
- Utility functions:
  * `cn()`: Merge and deduplicate classNames
  * `getBracket(age)`: Return age bracket (early/primary/upper)
  * `isAgeAppropriate()`: Check game suitability

### 8. Testing Strategy: `/tests/CLAUDE.md`
**Purpose**: Test organization, patterns, and coverage requirements
**Key Sections**:
- Testing frameworks:
  * Jest + React Testing Library for unit/integration
  * Playwright for e2e
- Test directory structure mirroring src/
- Unit tests for critical logic:
  * Scoring formula with all multiplier combinations
  * Difficulty algorithm with edge cases
  * Age bracket calculations
  * Input validation
  * UI component rendering and interaction
- Integration tests:
  * LoginFlow.test.tsx: Form submission, error handling, redirection
  * GamePlayFlow.test.tsx: Game initialization and scoring
  * ConsentFlow.test.tsx: COPPA consent verification
- E2E tests (Playwright):
  * Full authentication flow (register, consent, verification)
  * Complete gameplay flow (library → play → score)
  * COPPA compliance verification
- Test data factories for mocking
- Coverage targets:
  * 90%+ for lib/games/ (critical scoring logic)
  * 90%+ for lib/auth/ (security-critical)
  * 80% overall
  * 70% for components (visual)
- COPPA-specific tests: Verify consent before child data collection

## How to Use These Files

1. **New Developer Onboarding**: Start with root CLAUDE.md, then read src/CLAUDE.md, then navigate to specific area (routing, components, etc.)

2. **Working on a Feature**: 
   - If working on auth → read src/app/(auth)/CLAUDE.md
   - If building game → read src/app/(games)/CLAUDE.md
   - If creating components → read src/components/CLAUDE.md
   - If writing logic → read src/lib/CLAUDE.md

3. **Writing Tests**: Reference tests/CLAUDE.md for test patterns, naming, and coverage requirements

4. **Understanding Conventions**: Read src/CLAUDE.md for import order, component exports, naming conventions

## Key Principles Across All Files

- **COPPA-First**: Every auth decision prioritizes child safety and parental consent
- **Type Safety**: TypeScript strict mode enforced throughout
- **Accessibility**: WCAG 2.1 AA for all interactive elements
- **Server-First**: Use Server Components by default, Client Components only when needed
- **Testing**: All business logic (especially games/) thoroughly tested
- **Performance**: Code splitting, image optimization, font optimization
- **Consistency**: Tailwind utilities only (no CSS modules), named exports for components, @/ aliases for imports

## File Locations

All files are located in the repository:

```
/CLAUDE.md                                 (236 lines)
/src/CLAUDE.md                             (348 lines)
/src/app/CLAUDE.md                         (528 lines)
/src/app/(auth)/CLAUDE.md                  (697 lines)
/src/app/(games)/CLAUDE.md                 (594 lines)
/src/components/CLAUDE.md                  (614 lines)
/src/lib/CLAUDE.md                         (656 lines)
/tests/CLAUDE.md                           (697 lines)
```

Total: 4,370 lines of comprehensive, project-specific documentation.

---

Last updated: 2026-02-24
EduPlay is committed to transforming learning through play for children ages 4-12, with COPPA compliance as a foundational principle.
