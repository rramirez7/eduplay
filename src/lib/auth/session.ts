/**
 * Session management utilities
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'parent' | 'child';
  avatar?: string;
  createdAt: string;
}

export interface Session {
  user: User;
  expiresAt: string;
}

/**
 * Get the current user session from cookie/storage
 */
export function getSession(): Session | null {
  try {
    if (typeof window !== 'undefined') {
      const sessionJson = sessionStorage.getItem('session') || localStorage.getItem('session');
      if (sessionJson) {
        return JSON.parse(sessionJson) as Session;
      }
    }
    return null;
  } catch (error) {
    console.error('Failed to parse session:', error);
    return null;
  }
}

/**
 * Get the current user from session
 */
export function getCurrentUser(): User | null {
  const session = getSession();
  return session?.user || null;
}

/**
 * Create a new session
 */
export function createSession(session: Session): void {
  if (typeof window !== 'undefined') {
    const sessionJson = JSON.stringify(session);
    localStorage.setItem('session', sessionJson);
    sessionStorage.setItem('session', sessionJson);
    if (session.user.role === 'child') {
      localStorage.setItem('current_child_id', session.user.id);
    }
  }
}

/**
 * Destroy the current session
 */
export function destroySession(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('session');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_child_id');
    sessionStorage.removeItem('session');
    sessionStorage.removeItem('auth_token');
  }
}

/**
 * Check if user has parental consent (COPPA compliance)
 */
export function hasParentalConsent(): boolean {
  try {
    if (typeof window !== 'undefined') {
      const consentJson = localStorage.getItem('parental_consent');
      if (consentJson) {
        const consent = JSON.parse(consentJson);
        return consent.given === true && new Date(consent.expiresAt) > new Date();
      }
    }
    return false;
  } catch (error) {
    console.error('Failed to check parental consent:', error);
    return false;
  }
}

/**
 * Set parental consent (COPPA compliance)
 */
export function setParentalConsent(expiresAt: Date): void {
  if (typeof window !== 'undefined') {
    const consent = {
      given: true,
      expiresAt: expiresAt.toISOString(),
      grantedAt: new Date().toISOString(),
    };
    localStorage.setItem('parental_consent', JSON.stringify(consent));
  }
}
