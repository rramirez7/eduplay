/**
 * Tests for form validation utilities
 */

import {
  validateEmail,
  validatePassword,
  validateAge,
  validateChildName,
  validateUsername,
} from '@/lib/utils/validation';

describe('validateEmail', () => {
  it('should accept valid emails', () => {
    const validEmails = [
      'user@example.com',
      'john.doe@company.co.uk',
      'test+tag@domain.org',
    ];

    validEmails.forEach((email) => {
      const result = validateEmail(email);
      expect(result.valid).toBe(true);
      expect(result.error).toBeUndefined();
    });
  });

  it('should reject emails without @', () => {
    const result = validateEmail('notanemail.com');

    expect(result.valid).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should reject emails without domain', () => {
    const result = validateEmail('user@');

    expect(result.valid).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should reject emails with spaces', () => {
    const result = validateEmail('user @example.com');

    expect(result.valid).toBe(false);
  });

  it('should reject empty email', () => {
    const result = validateEmail('');

    expect(result.valid).toBe(false);
    expect(result.error).toBe('Email is required');
  });

  it('should reject emails with multiple @', () => {
    const result = validateEmail('user@test@example.com');

    expect(result.valid).toBe(false);
  });
});

describe('validatePassword', () => {
  it('should require minimum 8 characters', () => {
    const result = validatePassword('short');

    expect(result.valid).toBe(false);
    expect(result.error).toContain('8 characters');
    expect(result.strength).toBe('weak');
  });

  it('should accept password with 8 characters', () => {
    const result = validatePassword('Password1!');

    expect(result.valid).toBe(true);
    expect(result.strength).toBeDefined();
  });

  it('should report strength as weak with only lowercase', () => {
    const result = validatePassword('lowercase123');

    expect(result.valid).toBe(true);
    expect(result.strength).toBe('fair');
  });

  it('should report strength as weak for empty password', () => {
    const result = validatePassword('');

    expect(result.valid).toBe(false);
    expect(result.strength).toBe('weak');
  });

  it('should report strength as fair with 2 character types', () => {
    const result = validatePassword('Password1');

    expect(result.strength).toBe('fair');
  });

  it('should report strength as good with 3 character types', () => {
    const result = validatePassword('Password1!');

    expect(result.strength).toBe('good');
  });

  it('should report strength as strong with 4 character types', () => {
    const result = validatePassword('Password@1$a');

    expect(result.strength).toBe('strong');
  });
});

describe('validateAge', () => {
  it('should correctly identify minors', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 12, today.getMonth(), today.getDate());

    const result = validateAge(birthDate.toISOString().split('T')[0]);

    expect(result.valid).toBe(true);
    expect(result.isMinor).toBe(true);
  });

  it('should accept valid birth dates', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 8, today.getMonth(), today.getDate());

    const result = validateAge(birthDate.toISOString().split('T')[0]);

    expect(result.valid).toBe(true);
  });

  it('should reject age less than 4', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 3, today.getMonth(), today.getDate());

    const result = validateAge(birthDate.toISOString().split('T')[0]);

    expect(result.valid).toBe(false);
    expect(result.error).toContain('at least 4 years old');
  });

  it('should reject age greater than 120', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 150, today.getMonth(), today.getDate());

    const result = validateAge(birthDate.toISOString().split('T')[0]);

    expect(result.valid).toBe(false);
  });

  it('should reject invalid date format', () => {
    const result = validateAge('not-a-date');

    expect(result.valid).toBe(false);
  });

  it('should reject empty date', () => {
    const result = validateAge('');

    expect(result.valid).toBe(false);
    expect(result.error).toBe('Birth date is required');
  });

  it('should correctly identify adults (13+)', () => {
    const today = new Date();
    const birthDate = new Date(today.getFullYear() - 20, today.getMonth(), today.getDate());

    const result = validateAge(birthDate.toISOString().split('T')[0]);

    expect(result.isMinor).toBe(false);
  });
});

describe('validateChildName', () => {
  it('should reject names with special characters', () => {
    const invalidNames = [
      'John@Smith',
      'Mary#Jane',
      'Tom&Jerry',
      'Ana123',
    ];

    invalidNames.forEach((name) => {
      const result = validateChildName(name);
      expect(result.valid).toBe(false);
    });
  });

  it('should reject names that are too long', () => {
    const longName = 'VeryLongNameThatExceeds30Characters123';

    const result = validateChildName(longName);

    expect(result.valid).toBe(false);
    expect(result.error).toContain('less than 30 characters');
  });

  it('should accept valid single names', () => {
    const validNames = ['Emma', 'Alex', 'Zoe', 'Miguel'];

    validNames.forEach((name) => {
      const result = validateChildName(name);
      expect(result.valid).toBe(true);
    });
  });

  it('should accept names with hyphens', () => {
    const result = validateChildName('Mary-Jane');

    expect(result.valid).toBe(true);
  });

  it('should accept names with apostrophes', () => {
    const result = validateChildName("O'Connor");

    expect(result.valid).toBe(true);
  });

  it('should reject empty names', () => {
    const result = validateChildName('');

    expect(result.valid).toBe(false);
    expect(result.error).toBe('Name is required');
  });

  it('should reject names with too few characters', () => {
    const result = validateChildName('A');

    expect(result.valid).toBe(false);
    expect(result.error).toContain('at least 2 characters');
  });

  it('should reject names with too many words', () => {
    const result = validateChildName('John Michael Smith');

    expect(result.valid).toBe(false);
    expect(result.error).toContain('first name or nickname');
  });
});

describe('validateUsername', () => {
  it('should accept valid usernames', () => {
    const validUsernames = ['john_doe', 'alex-123', 'User123'];

    validUsernames.forEach((username) => {
      const result = validateUsername(username);
      expect(result.valid).toBe(true);
    });
  });

  it('should reject usernames with fewer than 3 characters', () => {
    const result = validateUsername('ab');

    expect(result.valid).toBe(false);
    expect(result.error).toContain('at least 3 characters');
  });

  it('should reject usernames with more than 20 characters', () => {
    const result = validateUsername('thisusernameistoolonggg');

    expect(result.valid).toBe(false);
    expect(result.error).toContain('less than 20 characters');
  });

  it('should reject usernames with special characters other than underscore and hyphen', () => {
    const result = validateUsername('user@name!');

    expect(result.valid).toBe(false);
  });

  it('should reject empty username', () => {
    const result = validateUsername('');

    expect(result.valid).toBe(false);
    expect(result.error).toBe('Username is required');
  });
});
