# EduPlay (auth) Route Group Context

## Authentication Architecture

The (auth) route group handles the complete parent onboarding and COPPA compliance workflow. Unlike typical auth systems, EduPlay has a critical additional step: **parental consent verification** before any child data can be accessed.

---

## Authentication Flow Diagram

```
1. Landing Page
        ↓
2. Login or Register
        ├─→ LOGIN: Parent enters email/password → Dashboard
        └─→ REGISTER: Email, password → Email verification → COPPA consent
                                              ↓
3. Parental Consent Verification (COPPA)
   - Parent accepts legal language
   - Choose verification method:
     a) Micro-charge $0.50 (Stripe)
     b) Government ID verification (Yoti/Jumio)
   - On success: consentVerified flag set
        ↓
4. Create Child Profile
   - Parent enters child nickname + age
   - Session now includes childId
        ↓
5. Redirect to /dashboard/parent or /games/library
```

---

## Session Structure

### Parent Session (After Login)
```typescript
{
  sessionId: string;
  parentId: string;
  email: string;
  role: 'parent';
  consentVerified: boolean; // CRITICAL
  expiresAt: number; // 24 hours from creation
}
```

### Child Session (After Child Profile Selection)
```typescript
{
  sessionId: string;
  parentId: string;
  childId: string;
  childNickname: string;
  age: number; // 4-12
  role: 'child';
  consentVerified: true; // ALWAYS true for child sessions
  expiresAt: number; // Configurable: 10-120 minutes
}
```

**Critical**: Child sessions can ONLY be created if parent session has `consentVerified: true`.

---

## Route Details

### src/app/(auth)/login/page.tsx

**Purpose**: Parent login with email and password. Optional OAuth (Google, Apple) in future.

```typescript
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiClient } from '@/lib/api/client';

interface LoginFormState {
  email: string;
  password: string;
  error: string | null;
  isLoading: boolean;
}

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState<LoginFormState>({
    email: '',
    password: '',
    error: null,
    isLoading: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setForm(f => ({ ...f, isLoading: true, error: null }));

    try {
      // Call login API endpoint
      const { data: session, error } = await apiClient.post('/api/auth/login', {
        email: form.email,
        password: form.password,
      });

      if (error) {
        setForm(f => ({ ...f, error: 'Invalid email or password' }));
        return;
      }

      // Redirect based on consent status
      if (session.consentVerified) {
        router.push('/dashboard/parent');
      } else {
        router.push('/consent');
      }
    } catch (err) {
      setForm(f => ({ ...f, error: 'An error occurred. Please try again.' }));
    } finally {
      setForm(f => ({ ...f, isLoading: false }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full max-w-md">
      <div>
        <h1 className="text-3xl font-bold text-primary-600 mb-2">Welcome Back</h1>
        <p className="text-neutral-600 text-sm">Sign in to manage your children's learning</p>
      </div>

      <Input
        type="email"
        label="Email"
        placeholder="parent@example.com"
        value={form.email}
        onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
        required
        disabled={form.isLoading}
      />

      <Input
        type="password"
        label="Password"
        placeholder="••••••••"
        value={form.password}
        onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
        required
        disabled={form.isLoading}
      />

      {form.error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {form.error}
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        fullWidth
        disabled={form.isLoading || !form.email || !form.password}
      >
        {form.isLoading ? 'Signing in...' : 'Sign In'}
      </Button>

      <p className="text-center text-neutral-600 text-sm">
        New to EduPlay?{' '}
        <Link href="/register" className="text-primary-600 font-semibold hover:underline">
          Create account
        </Link>
      </p>

      {/* Future: OAuth buttons */}
      {/* <div className="mt-6 space-y-3">
        <button className="w-full border border-neutral-300 text-neutral-700 py-2 rounded">
          Sign in with Google
        </button>
        <button className="w-full border border-neutral-300 text-neutral-700 py-2 rounded">
          Sign in with Apple
        </button>
      </div> */}
    </form>
  );
}
```

**Error Handling**:
- Invalid email/password: Show generic "Invalid email or password" (don't reveal which field)
- Network error: Show "An error occurred. Please try again."
- Rate limiting: After 5 failed attempts, lock account for 15 minutes

**Redirect Logic**:
- If `consentVerified: true` → `/dashboard/parent`
- If `consentVerified: false` → `/consent` (first-time parents)
- If no session → show login form

---

### src/app/(auth)/register/page.tsx

**Purpose**: Parent registration with email validation, password complexity, age verification.

```typescript
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { apiClient } from '@/lib/api/client';
import {
  validateEmail,
  validatePassword,
  validateAge,
} from '@/lib/auth/validation';

interface RegistrationFormState {
  email: string;
  password: string;
  confirmPassword: string;
  age: string;
  agreeToTerms: boolean;
  errors: Record<string, string>;
  isLoading: boolean;
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<RegistrationFormState>({
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    agreeToTerms: false,
    errors: {},
    isLoading: false,
  });

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    // Email validation
    const emailValidation = validateEmail(form.email);
    if (!emailValidation.valid) {
      errors.email = emailValidation.error || 'Invalid email';
    }

    // Password validation
    const passwordValidation = validatePassword(form.password);
    if (!passwordValidation.valid) {
      errors.password = passwordValidation.error || 'Password too weak';
    }

    // Confirm password
    if (form.password !== form.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    // Age validation
    const ageValidation = validateAge(parseInt(form.age));
    if (!ageValidation.valid) {
      errors.age = ageValidation.error || 'Must be 18 or older';
    }

    // Terms agreement
    if (!form.agreeToTerms) {
      errors.agreeToTerms = 'You must agree to the terms';
    }

    setForm(f => ({ ...f, errors }));
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setForm(f => ({ ...f, isLoading: true }));

    try {
      // Register account
      const { data: result, error } = await apiClient.post('/api/auth/register', {
        email: form.email,
        password: form.password,
        age: parseInt(form.age),
      });

      if (error) {
        setForm(f => ({
          ...f,
          errors: { submit: error || 'Registration failed' },
        }));
        return;
      }

      // Redirect to email verification or consent
      router.push('/consent');
    } catch (err) {
      setForm(f => ({
        ...f,
        errors: { submit: 'An error occurred. Please try again.' },
      }));
    } finally {
      setForm(f => ({ ...f, isLoading: false }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full max-w-md">
      <div>
        <h1 className="text-3xl font-bold text-primary-600 mb-2">Create Account</h1>
        <p className="text-neutral-600 text-sm">Join EduPlay to start your child's learning journey</p>
      </div>

      <Input
        type="email"
        label="Email"
        placeholder="parent@example.com"
        value={form.email}
        onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
        error={form.errors.email}
        required
        disabled={form.isLoading}
      />

      <Input
        type="password"
        label="Password"
        placeholder="••••••••"
        value={form.password}
        onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
        error={form.errors.password}
        hint="Min 8 characters, uppercase letter, and number required"
        required
        disabled={form.isLoading}
      />

      <Input
        type="password"
        label="Confirm Password"
        placeholder="••••••••"
        value={form.confirmPassword}
        onChange={(e) => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
        error={form.errors.confirmPassword}
        required
        disabled={form.isLoading}
      />

      <Input
        type="number"
        label="Age"
        placeholder="18"
        value={form.age}
        onChange={(e) => setForm(f => ({ ...f, age: e.target.value }))}
        error={form.errors.age}
        min="18"
        max="150"
        required
        disabled={form.isLoading}
      />

      <Checkbox
        label="I agree to the Terms of Service and Privacy Policy"
        checked={form.agreeToTerms}
        onChange={(checked) => setForm(f => ({ ...f, agreeToTerms: checked }))}
        error={form.errors.agreeToTerms}
      />

      {form.errors.submit && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {form.errors.submit}
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        fullWidth
        disabled={form.isLoading || !form.email || !form.password || !form.age}
      >
        {form.isLoading ? 'Creating account...' : 'Create Account'}
      </Button>

      <p className="text-center text-neutral-600 text-sm">
        Already have an account?{' '}
        <Link href="/login" className="text-primary-600 font-semibold hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
```

**Password Requirements** (from lib/auth/validation.ts):
- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one number (0-9)
- At least one special character (!@#$%^&*) recommended but not required

**Age Requirement**:
- Parent must be at least 18 years old
- Validated server-side to prevent registration of underage accounts

---

### src/app/(auth)/consent/page.tsx

**Purpose**: COPPA parental consent verification. This is the CRITICAL gate before any child data collection.

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { apiClient } from '@/lib/api/client';

type VerificationMethod = 'micro-charge' | 'id-verification' | null;

interface ConsentFormState {
  understandsKidsData: boolean;
  understandsParentalControl: boolean;
  understandsRetention: boolean;
  verificationMethod: VerificationMethod;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
}

export default function ConsentPage() {
  const router = useRouter();
  const [form, setForm] = useState<ConsentFormState>({
    understandsKidsData: false,
    understandsParentalControl: false,
    understandsRetention: false,
    verificationMethod: null,
    isLoading: false,
    error: null,
    successMessage: null,
  });

  const allCheckboxesChecked =
    form.understandsKidsData &&
    form.understandsParentalControl &&
    form.understandsRetention;

  const handleVerifyConsent = async (method: VerificationMethod) => {
    if (!allCheckboxesChecked || !method) {
      setForm(f => ({
        ...f,
        error: 'Please review and accept all terms, then select a verification method.',
      }));
      return;
    }

    setForm(f => ({ ...f, isLoading: true, error: null }));

    try {
      // Send verification request to backend
      const { data: result, error } = await apiClient.post(
        '/api/auth/verify-consent',
        { method }
      );

      if (error) {
        setForm(f => ({ ...f, error: error || 'Verification failed' }));
        return;
      }

      // Redirect based on method
      if (method === 'micro-charge') {
        // Redirect to Stripe payment page
        window.location.href = result.paymentUrl;
      } else if (method === 'id-verification') {
        // Redirect to Yoti/Jumio flow
        window.location.href = result.verificationUrl;
      }
    } catch (err) {
      setForm(f => ({
        ...f,
        error: 'An error occurred. Please try again.',
      }));
    } finally {
      setForm(f => ({ ...f, isLoading: false }));
    }
  };

  return (
    <div className="space-y-6 w-full max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-primary-600 mb-2">Parental Consent</h1>
        <p className="text-neutral-600">
          EduPlay is committed to protecting children's privacy under COPPA (Children's Online Privacy Protection Act).
        </p>
      </div>

      {/* COPPA Notice Box */}
      <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-neutral-800">About Your Child's Data</h2>
        <p className="text-neutral-700 text-sm">
          By creating a child profile, you confirm that:
        </p>

        <div className="space-y-3">
          <Checkbox
            label={
              <>
                <span className="font-semibold">I am a parent or legal guardian</span>
                {' '}of this child and am at least 18 years old.
              </>
            }
            checked={form.understandsKidsData}
            onChange={(checked) =>
              setForm(f => ({ ...f, understandsKidsData: checked }))
            }
          />

          <Checkbox
            label={
              <>
                <span className="font-semibold">I understand that EduPlay will collect learning data</span>
                {' '}(game scores, answers, time spent) to personalize my child's experience and improve our services.
              </>
            }
            checked={form.understandsParentalControl}
            onChange={(checked) =>
              setForm(f => ({ ...f, understandsParentalControl: checked }))
            }
          />

          <Checkbox
            label={
              <>
                <span className="font-semibold">I understand that child data is deleted 90 days</span>
                {' '}after I close my parent account, unless I provide extended permission.
              </>
            }
            checked={form.understandsRetention}
            onChange={(checked) =>
              setForm(f => ({ ...f, understandsRetention: checked }))
            }
          />
        </div>

        <p className="text-neutral-600 text-xs mt-4">
          For more information, see our{' '}
          <a href="/privacy" className="text-primary-600 underline">Privacy Policy</a>
          {' '}and{' '}
          <a href="/terms" className="text-primary-600 underline">Terms of Service</a>.
        </p>
      </div>

      {/* Verification Methods */}
      {allCheckboxesChecked && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-neutral-800">Verify Your Identity</h2>
          <p className="text-neutral-600 text-sm">
            To comply with COPPA, we need to verify you're a parent. Choose one:
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Micro-charge Option */}
            <button
              onClick={() => handleVerifyConsent('micro-charge')}
              disabled={form.isLoading}
              className={`border-2 rounded-lg p-4 text-left transition ${
                form.verificationMethod === 'micro-charge'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-neutral-300 hover:border-primary-400'
              }`}
            >
              <h3 className="font-semibold text-neutral-800 mb-1">Micro-Charge</h3>
              <p className="text-neutral-600 text-sm mb-3">
                We'll charge $0.50 to your credit card (which you can immediately refund).
              </p>
              <Button
                variant="primary"
                size="sm"
                disabled={form.isLoading}
              >
                {form.isLoading ? 'Processing...' : 'Verify via Card'}
              </Button>
            </button>

            {/* ID Verification Option */}
            <button
              onClick={() => handleVerifyConsent('id-verification')}
              disabled={form.isLoading}
              className={`border-2 rounded-lg p-4 text-left transition ${
                form.verificationMethod === 'id-verification'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-neutral-300 hover:border-primary-400'
              }`}
            >
              <h3 className="font-semibold text-neutral-800 mb-1">Government ID</h3>
              <p className="text-neutral-600 text-sm mb-3">
                Upload a photo of your driver's license or passport (secure verification via Yoti).
              </p>
              <Button
                variant="secondary"
                size="sm"
                disabled={form.isLoading}
              >
                {form.isLoading ? 'Processing...' : 'Upload ID'}
              </Button>
            </button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {form.error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {form.error}
        </div>
      )}

      {/* Success Message */}
      {form.successMessage && (
        <div className="bg-secondary-50 border border-secondary-200 text-secondary-700 px-4 py-3 rounded">
          {form.successMessage}
        </div>
      )}
    </div>
  );
}
```

**COPPA Compliance Notes**:
1. **Mandatory Checkboxes**: Parent MUST acknowledge all three statements before verification
2. **Verification Methods**:
   - **Micro-charge**: $0.50 charge to credit card (parent can refund). Simplest method.
   - **ID Verification**: Yoti/Jumio API integration for gov ID upload
3. **Backend Response**: Must return consent token for session update
4. **No Data Collection Until Verified**: Child profiles cannot be created without `consentVerified: true`

---

## Session Guards (lib/auth/guards.ts)

All auth routes should use these guards:

```typescript
// Redirect to /login if not authenticated
export const requireAuth = async () => {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  return session;
};

// Redirect to /consent if parent hasn't verified consent
export const requireConsent = async () => {
  const session = await requireAuth();
  if (!session.consentVerified) {
    redirect('/consent');
  }
  return session;
};

// Ensure parent role
export const requireParent = async () => {
  const session = await requireAuth();
  if (session.role !== 'parent') {
    redirect('/login');
  }
  return session;
};
```

---

## Backend API Endpoints (Future Implementation)

- `POST /api/auth/login` - Parent login
- `POST /api/auth/register` - Parent registration
- `POST /api/auth/verify-consent` - Initiate consent verification
- `POST /api/auth/callback/micro-charge` - Handle Stripe payment callback
- `POST /api/auth/callback/id-verification` - Handle Yoti/Jumio callback
- `POST /api/auth/logout` - Clear session

---

This (auth) group is the gatekeep
er of the entire EduPlay platform. Every decision prioritizes child safety and COPPA compliance.
