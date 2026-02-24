/**
 * Tests for age utility functions
 */

import {
  getAgeBracket,
  formatAge,
  isAgeAppropriate,
  isUnder13,
  isValidBirthDate,
  AGE_BRACKETS,
} from '@/lib/utils/age';

describe('getAgeBracket', () => {
  it('should return 4-6 for age 4-6', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 5, today.getMonth(), today.getDate());

    const bracket = getAgeBracket(birthDate);

    expect(bracket).toBe('4-6');
  });

  it('should return 7-9 for age 7-9', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 8, today.getMonth(), today.getDate());

    const bracket = getAgeBracket(birthDate);

    expect(bracket).toBe('7-9');
  });

  it('should return 10-12 for age 10-12', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 11, today.getMonth(), today.getDate());

    const bracket = getAgeBracket(birthDate);

    expect(bracket).toBe('10-12');
  });

  it('should return 13+ for age 13 and above', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 20, today.getMonth(), today.getDate());

    const bracket = getAgeBracket(birthDate);

    expect(bracket).toBe('13+');
  });

  it('should accept string date format', () => {
    const today = new Date();
    const dateString = new Date(today.getFullYear() - 5, today.getMonth(), today.getDate())
      .toISOString()
      .split('T')[0];

    const bracket = getAgeBracket(dateString);

    expect(bracket).toBe('4-6');
  });
});

describe('formatAge', () => {
  it('should return human-readable age', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 8, today.getMonth(), today.getDate());

    const formatted = formatAge(birthDate);

    expect(formatted).toContain('8');
    expect(formatted).toContain('years old');
  });

  it('should return 1 year old for 1-year-olds', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());

    const formatted = formatAge(birthDate);

    expect(formatted).toBe('1 year old');
  });

  it('should return plural form for 2+ years', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 10, today.getMonth(), today.getDate());

    const formatted = formatAge(birthDate);

    expect(formatted).toContain('years old');
    expect(formatted).not.toContain('1 year old');
  });

  it('should accept string date format', () => {
    const today = new Date();
    const dateString = new Date(today.getFullYear() - 5, today.getMonth(), today.getDate())
      .toISOString()
      .split('T')[0];

    const formatted = formatAge(dateString);

    expect(formatted).toContain('5');
    expect(formatted).toContain('years old');
  });
});

describe('isAgeAppropriate', () => {
  it('should filter content correctly for 4-6 bracket', () => {
    const age46 = '4-6' as const;

    expect(isAgeAppropriate('beginner', age46)).toBe(true);
    expect(isAgeAppropriate('intermediate', age46)).toBe(false);
    expect(isAgeAppropriate('advanced', age46)).toBe(false);
  });

  it('should filter content correctly for 7-9 bracket', () => {
    const age79 = '7-9' as const;

    expect(isAgeAppropriate('beginner', age79)).toBe(true);
    expect(isAgeAppropriate('intermediate', age79)).toBe(true);
    expect(isAgeAppropriate('advanced', age79)).toBe(false);
  });

  it('should filter content correctly for 10-12 bracket', () => {
    const age1012 = '10-12' as const;

    expect(isAgeAppropriate('beginner', age1012)).toBe(true);
    expect(isAgeAppropriate('intermediate', age1012)).toBe(true);
    expect(isAgeAppropriate('advanced', age1012)).toBe(true);
  });

  it('should filter content correctly for 13+ bracket', () => {
    const age13plus = '13+' as const;

    expect(isAgeAppropriate('beginner', age13plus)).toBe(true);
    expect(isAgeAppropriate('intermediate', age13plus)).toBe(true);
    expect(isAgeAppropriate('advanced', age13plus)).toBe(true);
  });

  it('should be case insensitive', () => {
    const age46 = '4-6' as const;

    expect(isAgeAppropriate('INTERMEDIATE', age46)).toBe(false);
    expect(isAgeAppropriate('Intermediate', age46)).toBe(false);
  });
});

describe('isUnder13', () => {
  it('should return true for children under 13', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 10, today.getMonth(), today.getDate());

    const result = isUnder13(birthDate);

    expect(result).toBe(true);
  });

  it('should return false for 13-year-olds', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());

    const result = isUnder13(birthDate);

    expect(result).toBe(false);
  });

  it('should return false for adults', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 25, today.getMonth(), today.getDate());

    const result = isUnder13(birthDate);

    expect(result).toBe(false);
  });

  it('should accept string date format', () => {
    const today = new Date();
    const dateString = new Date(today.getFullYear() - 8, today.getMonth(), today.getDate())
      .toISOString()
      .split('T')[0];

    const result = isUnder13(dateString);

    expect(result).toBe(true);
  });
});

describe('isValidBirthDate', () => {
  it('should return true for valid birth dates between 4 and 120', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 8, today.getMonth(), today.getDate());

    const result = isValidBirthDate(birthDate);

    expect(result).toBe(true);
  });

  it('should return false for ages under 4', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 2, today.getMonth(), today.getDate());

    const result = isValidBirthDate(birthDate);

    expect(result).toBe(false);
  });

  it('should return false for ages over 120', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 150, today.getMonth(), today.getDate());

    const result = isValidBirthDate(birthDate);

    expect(result).toBe(false);
  });

  it('should accept string date format', () => {
    const today = new Date();
    const dateString = new Date(today.getFullYear() - 6, today.getMonth(), today.getDate())
      .toISOString()
      .split('T')[0];

    const result = isValidBirthDate(dateString);

    expect(result).toBe(true);
  });
});

describe('AGE_BRACKETS constant', () => {
  it('should have correct configuration for 4-6', () => {
    const bracket = AGE_BRACKETS['4-6'];

    expect(bracket.label).toBe('Ages 4-6');
    expect(bracket.minAge).toBe(4);
    expect(bracket.maxAge).toBe(6);
    expect(bracket.contentRestrictions).toContain('intermediate');
    expect(bracket.contentRestrictions).toContain('advanced');
  });

  it('should have correct configuration for 7-9', () => {
    const bracket = AGE_BRACKETS['7-9'];

    expect(bracket.label).toBe('Ages 7-9');
    expect(bracket.minAge).toBe(7);
    expect(bracket.maxAge).toBe(9);
    expect(bracket.contentRestrictions).toContain('advanced');
  });

  it('should have correct configuration for 10-12', () => {
    const bracket = AGE_BRACKETS['10-12'];

    expect(bracket.label).toBe('Ages 10-12');
    expect(bracket.minAge).toBe(10);
    expect(bracket.maxAge).toBe(12);
    expect(bracket.contentRestrictions.length).toBe(0);
  });

  it('should have correct configuration for 13+', () => {
    const bracket = AGE_BRACKETS['13+'];

    expect(bracket.label).toBe('Age 13+');
    expect(bracket.minAge).toBe(13);
    expect(bracket.maxAge).toBe(120);
    expect(bracket.contentRestrictions.length).toBe(0);
  });
});
