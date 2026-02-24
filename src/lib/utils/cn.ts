/**
 * Combine and deduplicate class names
 * Simple implementation that handles basic className merging
 */

type ClassValue = string | undefined | null | false;
type ClassArray = ClassValue[];

/**
 * Merge multiple class names, removing duplicates and falsy values
 */
export function cn(...inputs: (ClassValue | ClassArray)[]): string {
  const classes: string[] = [];
  const seen = new Set<string>();

  for (const input of inputs) {
    if (Array.isArray(input)) {
      for (const item of input) {
        if (typeof item === 'string') {
          const trimmed = item.trim();
          if (trimmed && !seen.has(trimmed)) {
            classes.push(trimmed);
            seen.add(trimmed);
          }
        }
      }
    } else if (typeof input === 'string') {
      const trimmed = input.trim();
      if (trimmed && !seen.has(trimmed)) {
        classes.push(trimmed);
        seen.add(trimmed);
      }
    }
  }

  return classes.join(' ');
}

export default cn;
