import React from 'react';

type DifficultySize = 'sm' | 'md' | 'lg';

interface DifficultyIndicatorProps {
  level: number;
  size?: DifficultySize;
}

const sizeMap: Record<DifficultySize, string> = {
  sm: 'w-3 h-3 gap-1',
  md: 'w-4 h-4 gap-1.5',
  lg: 'w-5 h-5 gap-2',
};

/**
 * Difficulty indicator showing filled dots up to the specified level
 */
export const DifficultyIndicator: React.FC<DifficultyIndicatorProps> = ({
  level,
  size = 'md',
}) => {
  const normalizedLevel = Math.min(Math.max(level, 1), 5);
  const sizeClass = sizeMap[size];

  return (
    <div className={`flex ${sizeClass}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`${sizeMap[size].split(' ')[0]} ${sizeMap[size].split(' ')[1]} rounded-full transition-colors ${
            i < normalizedLevel
              ? 'bg-blue-600'
              : i < normalizedLevel + 1
                ? 'bg-blue-300'
                : 'bg-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

export default DifficultyIndicator;
