# EduPlay src/components Component Library Context

## Component Organization

Components are organized by purpose and reusability, not by feature. This enables maximum code sharing across routes and reduces duplication.

---

## UI Primitives (components/ui/)

Foundational, reusable components that form the building blocks of all pages. Every UI primitive:
- Uses `React.forwardRef` for ref forwarding
- Exports a `ComponentNameProps` TypeScript interface
- Supports `className` prop for Tailwind overrides
- Implements full accessibility (ARIA labels, focus rings, keyboard nav)
- Has consistent sizing and styling via variants

### Button.tsx
```typescript
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth = false, className, ...props }, ref) => {
    const baseClasses = 'font-semibold transition focus:ring-2 ring-primary-500';
    const variantClasses = {
      primary: 'bg-primary-600 text-white hover:bg-primary-700',
      secondary: 'bg-secondary-600 text-white hover:bg-secondary-700',
      outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50',
      ghost: 'text-primary-600 hover:bg-primary-50',
    };
    const sizeClasses = {
      sm: 'px-3 py-1 text-sm rounded',
      md: 'px-4 py-2 text-base rounded-lg',
      lg: 'px-6 py-3 text-lg rounded-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
```

### Input.tsx
```typescript
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && <label className="block text-sm font-semibold text-neutral-800 mb-2">{label}</label>}
        <input
          ref={ref}
          className={cn(
            'w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 ring-primary-500 focus:border-transparent',
            error && 'border-red-500',
            className
          )}
          {...props}
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        {hint && <p className="text-neutral-600 text-xs mt-1">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
```

### Card.tsx
```typescript
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'bg-white rounded-lg border border-neutral-200 shadow-sm p-4 hover:shadow-md transition',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);

Card.displayName = 'Card';
```

### Badge.tsx
```typescript
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'subject' | 'age' | 'difficulty';
  label: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'primary', label, className }) => {
  const variantClasses = {
    primary: 'bg-primary-100 text-primary-700',
    secondary: 'bg-secondary-100 text-secondary-700',
    accent: 'bg-accent-100 text-accent-700',
    subject: 'bg-blue-100 text-blue-700',
    age: 'bg-green-100 text-green-700',
    difficulty: 'bg-orange-100 text-orange-700',
  };

  return (
    <span className={cn('px-2 py-1 text-xs font-semibold rounded-full', variantClasses[variant], className)}>
      {label}
    </span>
  );
};
```

### Avatar.tsx
```typescript
export interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar: React.FC<AvatarProps> = ({ src, initials, size = 'md', className }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-lg',
  };

  if (src) {
    return <img src={src} className={cn('rounded-full object-cover', sizeClasses[size], className)} />;
  }

  return (
    <div className={cn(
      'rounded-full bg-primary-100 text-primary-700 font-bold flex items-center justify-center',
      sizeClasses[size],
      className
    )}>
      {initials}
    </div>
  );
};
```

### ProgressBar.tsx
```typescript
export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0-100
  color?: 'primary' | 'secondary' | 'accent';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, color = 'primary', className }) => {
  const colorClasses = {
    primary: 'bg-primary-600',
    secondary: 'bg-secondary-600',
    accent: 'bg-accent-600',
  };

  return (
    <div className={cn('w-full h-2 bg-neutral-300 rounded-full overflow-hidden', className)}>
      <div
        className={cn('h-full transition-all', colorClasses[color])}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
};
```

### Modal.tsx
```typescript
export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, className }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div
        className={cn(
          'bg-white rounded-lg shadow-lg max-w-md w-full mx-4 p-6',
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {title && <h2 className="text-xl font-bold text-neutral-800 mb-4">{title}</h2>}
        {children}
      </div>
    </div>
  );
};
```

### Checkbox.tsx
```typescript
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className, ...props }, ref) => (
    <div className="flex items-start gap-2">
      <input
        ref={ref}
        type="checkbox"
        className={cn(
          'w-5 h-5 mt-1 border-2 border-neutral-300 rounded cursor-pointer focus:ring-2 ring-primary-500',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
      {label && (
        <label className="text-sm text-neutral-700 cursor-pointer">
          {label}
          {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
        </label>
      )}
    </div>
  )
);

Checkbox.displayName = 'Checkbox';
```

### Select.tsx
```typescript
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Array<{ value: string; label: string }>;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className, ...props }, ref) => (
    <div className="w-full">
      {label && <label className="block text-sm font-semibold text-neutral-800 mb-2">{label}</label>}
      <select
        ref={ref}
        className={cn(
          'w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 ring-primary-500 focus:border-transparent',
          error && 'border-red-500',
          className
        )}
        {...props}
      >
        <option value="">Select...</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  )
);

Select.displayName = 'Select';
```

---

## Game Components (components/games/)

Game-specific components used during gameplay and in the library.

### GameCard.tsx
See src/app/(games)/CLAUDE.md for full implementation.
- Displays single game with thumbnail, title, subject, age range, difficulty
- Click handler for game launch
- Age appropriateness check via lib/utils/age.ts

### ScoreDisplay.tsx
See src/app/(games)/CLAUDE.md for full implementation.
- Shows current score, XP earned, streak count
- Updates in real-time during gameplay
- Color-coded by value importance

### DifficultyIndicator.tsx
See src/app/(games)/CLAUDE.md for full implementation.
- Visual 5-star or dot representation
- Color gradient from green (easy) to red (expert)
- Shows current difficulty level

### GameTimer.tsx
See src/app/(games)/CLAUDE.md for full implementation.
- Countdown timer display (MM:SS format)
- Changes color at threshold (red when <30s remaining)
- Triggers callback on timeout

### GameControlBar.tsx
```typescript
export interface GameControlBarProps {
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
  onQuit: () => void;
}

export const GameControlBar: React.FC<GameControlBarProps> = ({
  isPaused,
  onPause,
  onResume,
  onQuit,
}) => {
  return (
    <div className="bg-white border-t border-neutral-300 p-4 flex justify-center gap-4">
      {isPaused ? (
        <Button variant="secondary" onClick={onResume}>
          Resume
        </Button>
      ) : (
        <Button variant="outline" onClick={onPause}>
          Pause
        </Button>
      )}
      <Button variant="ghost" onClick={onQuit}>
        Quit
      </Button>
    </div>
  );
};
```

### AchievementNotification.tsx
```typescript
export interface AchievementNotificationProps {
  type: 'level-up' | 'badge' | 'milestone';
  title: string;
  description?: string;
  icon?: string;
  onDismiss: () => void;
}

export const AchievementNotification: React.FC<AchievementNotificationProps> = ({
  type,
  title,
  description,
  icon,
  onDismiss,
}) => {
  React.useEffect(() => {
    const timer = setTimeout(onDismiss, 3000); // Auto-dismiss after 3s
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const typeClasses = {
    'level-up': 'bg-accent-50 border-accent-500 text-accent-700',
    'badge': 'bg-primary-50 border-primary-500 text-primary-700',
    'milestone': 'bg-secondary-50 border-secondary-500 text-secondary-700',
  };

  return (
    <div className={cn('fixed top-4 right-4 border-l-4 p-4 rounded shadow-lg max-w-md', typeClasses[type])}>
      <div className="flex items-start gap-3">
        {icon && <div className="text-2xl">{icon}</div>}
        <div>
          <h3 className="font-bold">{title}</h3>
          {description && <p className="text-sm mt-1">{description}</p>}
        </div>
        <button onClick={onDismiss} className="text-2xl leading-none">&times;</button>
      </div>
    </div>
  );
};
```

---

## Layout Components (components/layout/)

Page frame components that provide consistent structure across route groups.

### Header.tsx
```typescript
export const Header: React.FC = () => {
  const router = useRouter();
  const session = useSession(); // Placeholder

  return (
    <header className="bg-white border-b border-neutral-300 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Image src="/logo.svg" alt="EduPlay" width={40} height={40} />
        <span className="font-bold text-2xl text-primary-600">EduPlay</span>
      </div>

      <nav className="flex gap-6">
        <Link href="/dashboard/parent" className="text-neutral-700 hover:text-primary-600">Dashboard</Link>
        <Link href="/games/library" className="text-neutral-700 hover:text-primary-600">Games</Link>
      </nav>

      <div className="flex items-center gap-4">
        <Avatar initials={session?.user?.initials} size="sm" />
        <button
          onClick={() => router.push('/api/auth/logout')}
          className="text-neutral-700 text-sm hover:text-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
};
```

### Footer.tsx
```typescript
export const Footer: React.FC = () => (
  <footer className="bg-neutral-900 text-white py-8 px-6 mt-12">
    <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8 mb-8">
      <div>
        <h3 className="font-bold mb-2">EduPlay</h3>
        <p className="text-neutral-400 text-sm">Learning through play, ages 4-12.</p>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Resources</h4>
        <ul className="space-y-1 text-sm text-neutral-400">
          <li><Link href="/privacy">Privacy Policy</Link></li>
          <li><Link href="/terms">Terms of Service</Link></li>
          <li><Link href="/coppa">COPPA Compliance</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Contact</h4>
        <p className="text-sm text-neutral-400">support@eduplay.com</p>
      </div>
    </div>
    <div className="border-t border-neutral-800 pt-4 text-center text-neutral-500 text-xs">
      &copy; 2026 EduPlay. All rights reserved.
    </div>
  </footer>
);
```

### Sidebar.tsx
```typescript
export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <aside className="w-64 bg-neutral-900 text-white p-6 flex flex-col h-screen">
      <h1 className="text-2xl font-bold mb-8">EduPlay</h1>

      <nav className="space-y-2 flex-1">
        <NavLink href="/dashboard/parent" active={isActive('/dashboard/parent')} label="Dashboard" />
        <NavLink href="/games/library" active={isActive('/games')} label="Games" />
        <NavLink href="/settings" active={isActive('/settings')} label="Settings" />
      </nav>

      <div className="border-t border-neutral-700 pt-4">
        <NavLink href="/logout" label="Logout" />
      </div>
    </aside>
  );
};

interface NavLinkProps {
  href: string;
  label: string;
  active?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href, label, active }) => (
  <Link
    href={href}
    className={cn(
      'block px-4 py-2 rounded transition',
      active ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-white'
    )}
  >
    {label}
  </Link>
);
```

### AuthCard.tsx
```typescript
export interface AuthCardProps {
  children: React.ReactNode;
}

export const AuthCard: React.FC<AuthCardProps> = ({ children }) => (
  <Card className="w-full max-w-md shadow-lg">
    {children}
  </Card>
);
```

### GameNavBar.tsx
```typescript
export const GameNavBar: React.FC = () => {
  const router = useRouter();

  return (
    <nav className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
      <Link href="/games/library" className="text-white font-semibold text-lg">EduPlay</Link>
      <button
        onClick={() => router.push('/dashboard/child')}
        className="text-white text-sm hover:underline"
      >
        Menu
      </button>
    </nav>
  );
};
```

---

## Barrel Exports (components/ui/index.ts, components/layout/index.ts)

```typescript
// src/components/ui/index.ts
export { Button } from './Button';
export { Input } from './Input';
export { Card } from './Card';
export { Badge } from './Badge';
export { Avatar } from './Avatar';
export { ProgressBar } from './ProgressBar';
export { Modal } from './Modal';
export { Checkbox } from './Checkbox';
export { Select } from './Select';

// src/components/layout/index.ts
export { Header } from './Header';
export { Footer } from './Footer';
export { Sidebar } from './Sidebar';
export { AuthCard } from './AuthCard';
export { GameNavBar } from './GameNavBar';
```

---

## Component Props Pattern

All components follow this pattern:

```typescript
export interface ComponentNameProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
}

export const ComponentName = React.forwardRef<HTMLElement, ComponentNameProps>(
  ({ variant = 'primary', size = 'md', disabled = false, className, children, ...props }, ref) => {
    return (
      <element
        ref={ref}
        className={cn('base classes', 'variant classes', 'size classes', className)}
        disabled={disabled}
        {...props}
      >
        {children}
      </element>
    );
  }
);

ComponentName.displayName = 'ComponentName';
```

---

## Accessibility Requirements

Every component MUST meet WCAG 2.1 AA:
- Focus rings: `focus:ring-2 ring-primary-500`
- Labels: `<label htmlFor="input-id">Label</label>`
- Alt text: `alt="description"` on images
- ARIA: `aria-label`, `aria-required`, `aria-invalid` where needed
- Keyboard navigation: Tab through all interactive elements
- Color contrast: Text passes WCAG AA (4.5:1 for normal text)
- Semantic HTML: `<button>`, `<input>`, `<label>`, not just `<div>` with click handlers

---

This component library forms the foundation of EduPlay's UI consistency and developer productivity.
