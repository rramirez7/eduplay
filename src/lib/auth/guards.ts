/**
 * Route protection utilities for authentication and authorization
 */

import { getSession, hasParentalConsent, type User } from './session';

/**
 * Require authentication - redirects to login if no session
 */
export function requireAuth(): User {
  const session = getSession();

  if (!session) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    throw new Error('Not authenticated');
  }

  return session.user;
}

/**
 * Require parent role
 */
export function requireParent(): User {
  const user = requireAuth();

  if (user.role !== 'parent') {
    if (typeof window !== 'undefined') {
      window.location.href = '/unauthorized';
    }
    throw new Error('Parent role required');
  }

  return user;
}

/**
 * Require child role
 */
export function requireChild(): User {
  const user = requireAuth();

  if (user.role !== 'child') {
    if (typeof window !== 'undefined') {
      window.location.href = '/unauthorized';
    }
    throw new Error('Child role required');
  }

  return user;
}

/**
 * Require parental consent (COPPA compliance)
 */
export function requireConsent(): void {
  requireParent();

  if (!hasParentalConsent()) {
    if (typeof window !== 'undefined') {
      window.location.href = '/consent';
    }
    throw new Error('Parental consent required');
  }
}

/**
 * Check if user is authenticated (returns boolean, doesn't throw)
 */
export function isAuthenticated(): boolean {
  return getSession() !== null;
}

/**
 * Check if user is a parent (returns boolean, doesn't throw)
 */
export function isParent(): boolean {
  const session = getSession();
  return session?.user.role === 'parent';
}

/**
 * Check if user is a child (returns boolean, doesn't throw)
 */
export function isChild(): boolean {
  const session = getSession();
  return session?.user.role === 'child';
}

export type { User };
