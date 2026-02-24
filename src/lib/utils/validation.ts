/**
 * Form validation utilities with COPPA compliance
 */

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface PasswordValidationResult extends ValidationResult {
  strength?: 'weak' | 'fair' | 'good' | 'strong';
}

export interface AgeValidationResult extends ValidationResult {
  isMinor?: boolean;
}

/**
 * Validate email format
 */
export function validateEmail(email: string): ValidationResult {
  if (!email) {
    return { valid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }

  return { valid: true };
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): PasswordValidationResult {
  if (!password) {
    return { valid: false, error: 'Password is required', strength: 'weak' };
  }

  if (password.length < 8) {
    return {
      valid: false,
      error: 'Password must be at least 8 characters',
      strength: 'weak',
    };
  }

  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*]/.test(password);

  const strengthScore = [hasUppercase, hasLowercase, hasNumbers, hasSpecialChar].filter(
    Boolean
  ).length;

  let strength: 'weak' | 'fair' | 'good' | 'strong' = 'weak';
  if (strengthScore >= 4) strength = 'strong';
  else if (strengthScore >= 3) strength = 'good';
  else if (strengthScore >= 2) strength = 'fair';

  return { valid: true, strength };
}

/**
 * Validate birth date for age requirements
 */
export function validateAge(dateString: string): AgeValidationResult {
  if (!dateString) {
    return { valid: false, error: 'Birth date is required' };
  }

  const birthDate = new Date(dateString);

  if (isNaN(birthDate.getTime())) {
    return { valid: false, error: 'Please enter a valid date' };
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  if (age < 4) {
    return {
      valid: false,
      error: 'User must be at least 4 years old',
      isMinor: true,
    };
  }

  if (age > 120) {
    return { valid: false, error: 'Please enter a valid birth date' };
  }

  return {
    valid: true,
    isMinor: age < 13,
  };
}

/**
 * Validate child name (no PII like full names for COPPA compliance)
 * Only allows first names or nicknames, no last names
 */
export function validateChildName(name: string): ValidationResult {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Name is required' };
  }

  if (name.trim().length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }

  if (name.trim().length > 30) {
    return { valid: false, error: 'Name must be less than 30 characters' };
  }

  const parts = name.trim().split(/\s+/);

  // Only allow one or two words (first name or first + nickname)
  if (parts.length > 2) {
    return {
      valid: false,
      error: 'Please use only a first name or nickname',
    };
  }

  // Check for valid characters (letters, spaces, hyphens, apostrophes)
  const validPattern = /^[a-zA-Z\s\-']+$/;
  if (!validPattern.test(name)) {
    return {
      valid: false,
      error: 'Name can only contain letters, spaces, hyphens, and apostrophes',
    };
  }

  return { valid: true };
}

/**
 * Validate username
 */
export function validateUsername(username: string): ValidationResult {
  if (!username) {
    return { valid: false, error: 'Username is required' };
  }

  if (username.length < 3) {
    return {
      valid: false,
      error: 'Username must be at least 3 characters',
    };
  }

  if (username.length > 20) {
    return {
      valid: false,
      error: 'Username must be less than 20 characters',
    };
  }

  const validPattern = /^[a-zA-Z0-9_-]+$/;
  if (!validPattern.test(username)) {
    return {
      valid: false,
      error: 'Username can only contain letters, numbers, underscores, and hyphens',
    };
  }

  return { valid: true };
}
