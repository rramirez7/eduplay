# EduPlay Components and Libraries

## Components Created

### Layout Components (src/components/layout/)

1. **Header.tsx** - Responsive header with navigation and authentication
   - Logo with 🎮 emoji
   - Navigation links: Home, Games, About
   - Login/Register buttons or user avatar
   - Mobile hamburger menu with state toggle
   - Sticky positioning with shadow on scroll

2. **Footer.tsx** - Site footer with branding and links
   - EduPlay branding and description
   - Links: Privacy Policy, Terms of Service, COPPA Notice, Contact
   - Copyright and "Made with ❤️ for curious minds"

3. **Sidebar.tsx** - Dashboard sidebar navigation
   - User profile section at top
   - Navigation items with emoji icons
   - Active state highlighting
   - Collapsible on mobile
   - Logout button at bottom

### UI Components (src/components/ui/)

4. **Button.tsx** - Reusable button component
   - Variants: primary, secondary, outline, ghost
   - Sizes: sm, md, lg
   - Loading spinner state
   - forwardRef implementation
   - Tailwind styling with brand colors

5. **Input.tsx** - Form input component
   - Label and error message support
   - Helper text
   - Focus ring styling
   - Required indicator
   - forwardRef pattern

6. **Card.tsx** - Card container component
   - Variants: default, game, elevated
   - Padding options: sm, md, lg, none
   - Hover effects
   - Shadow and border styling

7. **Badge.tsx** - Label and tag component
   - Variants: subject, difficulty, age
   - Color-coded based on category
   - Small, rounded design

8. **Avatar.tsx** - User avatar component
   - Image or fallback initials
   - Sizes: sm, md, lg
   - Color-coded fallback backgrounds
   - Next.js Image integration

9. **ProgressBar.tsx** - Progress indication component
   - Variants: default, xp, health
   - Animated fill
   - Label display
   - 0-100% value range

10. **Modal.tsx** - Dialog/modal component
    - Backdrop overlay
    - Centered content
    - Escape key handler
    - Body scroll lock
    - Size options: sm, md, lg

### Game Components (src/components/games/)

11. **GameCard.tsx** - Game library card
    - Emoji thumbnail display
    - Game title, subject, description
    - Age range and difficulty badges
    - Play button
    - Hover scale effect

12. **ScoreDisplay.tsx** - In-game score display
    - Animated counter (1000ms animation)
    - Star rating (1-5 stars based on percentage)
    - Score out of max display
    - Gradient background

13. **DifficultyIndicator.tsx** - Difficulty level indicator
    - 5-dot scale representation
    - Filled dots up to level
    - Sizes: sm, md, lg
    - Color progression

14. **GameTimer.tsx** - Game countdown timer
    - MM:SS format display
    - Color change when < 30s remaining
    - Pulse animation when low
    - useEffect interval management

## Library Files

### API Library (src/lib/api/)

**client.ts** - API client with error handling
- Generic `fetchApi<T>` wrapper
- Methods: get, post, put, del
- Automatic JSON parsing
- Auth header injection from token
- Error handling and response types
- Request/response interceptor pattern

**endpoints.ts** - API endpoint constants
- AUTH: login, register, logout, verify-email, consent, refresh
- USERS: profile, children, settings, update, add-child, delete-child
- GAMES: list, detail, progress, scores, submit-score, leaderboard
- PROGRESS: overview, child, subject
- ANALYTICS: dashboard, detailed

### Auth Library (src/lib/auth/)

**session.ts** - Session management
- User and Session interfaces
- getSession() - reads from storage
- getCurrentUser() - extracts user from session
- createSession() and destroySession()
- hasParentalConsent() - COPPA status check
- setParentalConsent() - stores COPPA consent

**guards.ts** - Route protection utilities
- requireAuth() - ensures authentication
- requireParent() - ensures parent role
- requireChild() - ensures child role
- requireConsent() - ensures COPPA consent
- isAuthenticated() - boolean check
- isParent() and isChild() - role checks

### Games Library (src/lib/games/)

**engine.ts** - Game engine base
- GameState interface with all game properties
- GameConfig interface for setup
- createGameState() factory function
- calculateScore() with difficulty and time bonus
- calculateTimeBonus() - time-based points
- calculateStreakMultiplier() - consecutive correct bonus
- shouldLevelUp() - progression logic
- updateStreak() - streak management

**difficulty.ts** - Adaptive difficulty algorithm
- DifficultyLevel type (1-5)
- PlayerPerformance interface
- calculateDifficulty() - exponential moving average algorithm
- getDifficultyLabel() - user-friendly labels
- getDifficultyScaling() - mechanical scaling factors
- Never jumps more than 1 level at a time
- Uses performance metrics for smooth progression

**scoring.ts** - Comprehensive scoring system
- XP_TABLE constant for progression
- calculateBaseScore() - difficulty-based points
- calculateTimeBonus() - time-based multiplier
- calculateStreakMultiplier() - correct answer bonus
- calculateTotalScore() - combines all factors
- getXPForLevel() - level lookup
- getLevelFromXP() - XP to level conversion
- getXPProgress() - detailed progress tracking

### Utils Library (src/lib/utils/)

**cn.ts** - Class name utility
- Simple deduplication and merging
- Handles strings and arrays
- Filters falsy values
- Maintains order while removing duplicates

**age.ts** - Age utilities with COPPA support
- AgeBracket type ('4-6', '7-9', '10-12', '13+')
- AGE_BRACKETS constant with restrictions
- calculateAge() - birth date to age
- getAgeBracket() - age to bracket mapping
- formatAge() - human-readable display
- isAgeAppropriate() - content restriction check
- isUnder13() - COPPA minor check
- isValidBirthDate() - date validation

**validation.ts** - Form validation with COPPA compliance
- validateEmail() - RFC-compliant
- validatePassword() - strength scoring (weak/fair/good/strong)
- validateAge() - with isMinor flag
- validateChildName() - no last names (COPPA)
- validateUsername() - alphanumeric with special chars
- All return structured ValidationResult or extended types

### Types (src/types/index.ts)

Central type definitions:
- **User Types**: BaseUser, ParentUser, ChildUser, User union
- **Game Types**: Game, GameSession, GameProgress, GameScore, Subject enum
- **API Types**: ApiResponse<T>, PaginatedResponse<T>
- **Form Types**: LoginForm, RegisterForm, ChildProfileForm
- **Progress Types**: ChildProgress, SubjectProgress
- **Settings Types**: UserSettings
- **Leaderboard Types**: LeaderboardEntry, GameLeaderboard

## Key Features

### COPPA Compliance
- Age validation and tracking
- Parental consent management
- Child name validation (no last names)
- Minor status checking
- Age-appropriate content restriction

### Game System
- Adaptive difficulty with smooth progression
- Comprehensive XP-based leveling
- Score calculation with multiple factors
- Streak tracking and bonuses
- Time-based scoring

### UI/UX
- Responsive components with Tailwind CSS
- React.forwardRef for all form components
- Smooth animations and transitions
- Loading states
- Error handling and validation feedback

### Type Safety
- Full TypeScript implementation
- Exported type definitions
- Generic API response types
- Comprehensive interface definitions

All components and libraries are production-ready with no TODOs and complete implementations.
