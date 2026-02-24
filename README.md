# EduPlay 🎮📚

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

## Project Description

EduPlay is a web-based educational gaming platform designed for children ages 4-12, combining engaging gameplay with proven learning methodologies. The platform features adaptive difficulty algorithms that automatically adjust challenge levels based on individual performance, ensuring optimal learning progression for each child. Built with COPPA compliance and robust parental controls at its core, EduPlay provides a safe, secure environment where parents can monitor progress and set content restrictions.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 14.2 | Framework with App Router |
| **React** | 18 | UI Component Library |
| **TypeScript** | 5 | Type Safety & Developer Experience |
| **Tailwind CSS** | 3.4 | Utility-first Styling |
| **Jest** | Latest | Unit & Integration Testing |
| **Playwright** | Latest | End-to-End Testing |
| **pnpm** | Latest | Package Manager |

## Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        LP["Landing Page"]
        AUTH["Auth Pages<br/>Login/Register"]
        COPPA["COPPA Consent"]
        DB["Dashboard<br/>Parent & Child"]
        GL["Game Library"]
        GP["Game Play"]
    end

    subgraph "Route Groups"
        RG1["(auth)"]
        RG2["(dashboard)"]
        RG3["(games)"]
    end

    subgraph "Component Layer"
        UI["UI Components<br/>Button, Input, Card, Badge"]
        GC["Game Components<br/>GameCard, ScoreDisplay, Timer"]
        LC["Layout Components<br/>Header, Footer, Sidebar"]
    end

    subgraph "Library Layer"
        API["API Client<br/>Fetch & Endpoints"]
        AUTH_LIB["Auth & Session<br/>Route Guards"]
        GE["Game Engine<br/>Difficulty, Scoring"]
        UTILS["Utils<br/>cn, Validation"]
    end

    subgraph "External Services"
        DATABASE["Database<br/>PostgreSQL/MongoDB"]
        STRIPE["Stripe<br/>COPPA Compliance"]
        EMAIL["Email Service<br/>Notifications"]
    end

    LP --> RG1
    AUTH --> RG1
    COPPA --> RG1
    DB --> RG2
    GL --> RG3
    GP --> RG3

    RG1 --> AUTH_LIB
    RG2 --> UI
    RG2 --> LC
    RG3 --> GC
    RG3 --> UI

    UI --> API
    GC --> GE
    LC --> API

    API --> DATABASE
    AUTH_LIB --> DATABASE
    GE --> DATABASE
    AUTH_LIB --> STRIPE
    API --> EMAIL

    style LP fill:#e1f5ff
    style AUTH fill:#e1f5ff
    style COPPA fill:#e1f5ff
    style DB fill:#e1f5ff
    style GL fill:#e1f5ff
    style GP fill:#e1f5ff
```

## Project Structure

```
eduplay/
├── .github/
│   └── workflows/
│       └── ci.yml                 # CI/CD pipeline
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx       # Login page
│   │   │   ├── register/
│   │   │   │   └── page.tsx       # Registration page
│   │   │   ├── coppa-consent/
│   │   │   │   └── page.tsx       # COPPA parental consent
│   │   │   └── layout.tsx         # Auth layout wrapper
│   │   ├── (dashboard)/
│   │   │   ├── parent/
│   │   │   │   └── page.tsx       # Parent dashboard
│   │   │   ├── child/
│   │   │   │   └── page.tsx       # Child dashboard
│   │   │   └── layout.tsx         # Dashboard layout
│   │   ├── (games)/
│   │   │   ├── library/
│   │   │   │   └── page.tsx       # Game library & selection
│   │   │   ├── [gameId]/
│   │   │   │   └── page.tsx       # Game play page
│   │   │   └── layout.tsx         # Games layout
│   │   ├── layout.tsx             # Root layout (Nunito font)
│   │   ├── page.tsx               # Landing page
│   │   └── api/                   # API routes
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   └── ...                # Other UI primitives
│   │   ├── games/
│   │   │   ├── game-card.tsx
│   │   │   ├── score-display.tsx
│   │   │   ├── timer.tsx
│   │   │   └── ...                # Game-specific components
│   │   └── layout/
│   │       ├── header.tsx
│   │       ├── footer.tsx
│   │       ├── sidebar.tsx
│   │       └── ...                # Layout components
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts          # Fetch client instance
│   │   │   └── endpoints.ts       # API endpoints
│   │   ├── auth/
│   │   │   ├── session.ts         # Session management
│   │   │   └── guards.ts          # Route protection
│   │   ├── games/
│   │   │   ├── engine.ts          # Game logic engine
│   │   │   ├── difficulty.ts      # Adaptive difficulty
│   │   │   ├── scoring.ts         # XP & scoring system
│   │   │   └── validation.ts      # Game validation
│   │   └── utils/
│   │       ├── cn.ts              # Classname utility
│   │       ├── age.ts             # Age calculations
│   │       └── validation.ts      # Input validation
│   ├── types/
│   │   ├── game.ts
│   │   ├── user.ts
│   │   ├── auth.ts
│   │   └── index.ts               # Centralized type exports
│   └── styles/
│       ├── globals.css
│       ├── variables.css
│       └── animations.css
├── tests/
│   ├── unit/
│   │   ├── lib/
│   │   ├── utils/
│   │   └── ...                    # Unit tests
│   ├── integration/
│   │   ├── api/
│   │   └── ...                    # Integration tests
│   └── e2e/
│       ├── auth.spec.ts
│       ├── gameplay.spec.ts
│       └── ...                    # E2E tests
├── .env.example                   # Environment variables template
├── .eslintrc.json
├── .prettierrc
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── package.json
├── pnpm-lock.yaml
├── CLAUDE.md                      # AI Context & Development Guide
└── README.md                      # This file
```

## Getting Started

### Prerequisites

- **Node.js** 20.0 or higher
- **pnpm** 8.0 or higher ([install pnpm](https://pnpm.io/installation))

### Installation & Setup

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/eduplay.git
cd eduplay
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Configure environment variables**

```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys and configuration (see [Environment Variables](#environment-variables) section).

4. **Start the development server**

```bash
pnpm dev
```

5. **Open in browser**

Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

## Available Scripts

| Script | Command | Description |
|---|---|---|
| **dev** | `pnpm dev` | Start Next.js development server with hot reload |
| **build** | `pnpm build` | Build optimized production bundle |
| **start** | `pnpm start` | Start production server |
| **lint** | `pnpm lint` | Run ESLint to check code quality |
| **format** | `pnpm format` | Format code with Prettier |
| **test** | `pnpm test` | Run Jest unit & integration tests |
| **test:watch** | `pnpm test:watch` | Run tests in watch mode during development |
| **test:coverage** | `pnpm test:coverage` | Generate test coverage reports |
| **test:e2e** | `pnpm test:e2e` | Run Playwright end-to-end tests |
| **type-check** | `pnpm type-check` | Run TypeScript compiler in check mode |
| **debug** | `pnpm debug` | Start dev server with Node debugger |

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes | Base URL for API calls (e.g., `http://localhost:3000`) |
| `DATABASE_URL` | Yes | Database connection string (PostgreSQL/MongoDB) |
| `JWT_SECRET` | Yes | Secret key for JWT token signing |
| `NEXT_PUBLIC_COPPA_CLIENT_ID` | Yes | Stripe verification client ID for COPPA compliance |
| `STRIPE_SECRET_KEY` | Yes | Stripe API secret key for payment/compliance |
| `SMTP_HOST` | Yes | Email service SMTP server hostname |
| `SMTP_PORT` | Yes | Email service SMTP port |
| `SMTP_USER` | Yes | Email service username |
| `SMTP_PASSWORD` | Yes | Email service password |
| `NEXT_PUBLIC_APP_NAME` | No | Application display name (default: `EduPlay`) |
| `LOG_LEVEL` | No | Logging level: `debug`, `info`, `warn`, `error` (default: `info`) |
| `NODE_ENV` | No | Environment: `development`, `production`, `test` |

## Key Features

- **Adaptive Difficulty Engine** — Automatically adjusts game difficulty based on player performance and age group
- **COPPA-Compliant Parental Consent** — Built-in verification and consent collection for children under 13
- **Age-Appropriate Content Filtering** — Dynamic content filtering ensures age-appropriate challenges and themes
- **Real-Time Game Scoring with XP System** — Immediate feedback with experience points and achievement badges
- **Parent Dashboard** — Comprehensive child account management, progress tracking, and activity monitoring
- **Responsive Design** — Mobile-first approach with full support for tablets, smartphones, and desktops
- **Accessibility** — WCAG 2.1 AA compliance with keyboard navigation and screen reader support
- **Offline Support** — Service worker caching for seamless offline gameplay
- **Multi-Language Support** — Internationalization ready for global markets

## Contributing

We welcome contributions from the community! Please follow our contribution guidelines:

1. **Fork** the repository and create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** and ensure code quality
   ```bash
   pnpm lint
   pnpm format
   ```

3. **Write or update tests** for your changes
   ```bash
   pnpm test
   ```

4. **Run all tests** before committing
   ```bash
   pnpm test
   pnpm test:e2e
   pnpm type-check
   ```

5. **Create a Pull Request** with a clear description of your changes

Please note: all pull requests must pass linting, type checks, and tests before being reviewed.

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ for educators and learners everywhere**
