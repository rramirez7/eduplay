/**
 * Age-related utility functions for COPPA compliance
 */

export type AgeBracket = '4-6' | '7-9' | '10-12' | '13+';
type ContentRestriction = 'intermediate' | 'advanced';

export const AGE_BRACKETS = {
  '4-6': {
    label: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    contentRestrictions: ['intermediate', 'advanced'] as ContentRestriction[],
  },
  '7-9': {
    label: 'Ages 7-9',
    minAge: 7,
    maxAge: 9,
    contentRestrictions: ['advanced'] as ContentRestriction[],
  },
  '10-12': {
    label: 'Ages 10-12',
    minAge: 10,
    maxAge: 12,
    contentRestrictions: [] as ContentRestriction[],
  },
  '13+': {
    label: 'Age 13+',
    minAge: 13,
    maxAge: 120,
    contentRestrictions: [] as ContentRestriction[],
  },
} as const;

/**
 * Calculate age from birth date
 */
function calculateAge(birthDate: Date): number {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

/**
 * Get age bracket for a birth date
 */
export function getAgeBracket(birthDate: Date | string): AgeBracket {
  const date = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  const age = calculateAge(date);

  if (age >= 13) return '13+';
  if (age >= 10) return '10-12';
  if (age >= 7) return '7-9';
  return '4-6';
}

/**
 * Format age from birth date
 */
export function formatAge(birthDate: Date | string): string {
  const date = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  const age = calculateAge(date);

  return age === 1 ? '1 year old' : `${age} years old`;
}

/**
 * Check if content is age appropriate
 */
export function isAgeAppropriate(
  contentRating: string,
  userAgeBracket: AgeBracket
): boolean {
  const bracket = AGE_BRACKETS[userAgeBracket];
  return !bracket.contentRestrictions.includes(contentRating.toLowerCase() as ContentRestriction);
}

/**
 * Check if user is under 13 (COPPA requirement)
 */
export function isUnder13(birthDate: Date | string): boolean {
  const age = calculateAge(
    typeof birthDate === 'string' ? new Date(birthDate) : birthDate
  );
  return age < 13;
}

/**
 * Validate birth date is reasonable (between ages 4 and 120)
 */
export function isValidBirthDate(birthDate: Date | string): boolean {
  const date = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  const age = calculateAge(date);

  return age >= 4 && age <= 120;
}
