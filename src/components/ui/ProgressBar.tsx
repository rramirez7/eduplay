import React from 'react';

type ProgressVariant = 'default' | 'xp' | 'health';

interface ProgressBarProps {
  value: number;
  variant?: ProgressVariant;
  showLabel?: boolean;
  animated?: boolean;
  maxValue?: number;
  className?: string;
}

const variantStyles: Record<ProgressVariant, string> = {
  default: 'bg-blue-600',
  xp: 'bg-gradient-to-r from-purple-500 to-pink-500',
  health: 'bg-gradient-to-r from-green-500 to-emerald-600',
};

/**
 * Animated progress bar component
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  variant = 'default',
  showLabel = true,
  animated = true,
  maxValue = 100,
  className = '',
}) => {
  const percentage = Math.min(Math.max(value, 0), maxValue);
  const progress = (percentage / maxValue) * 100;

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-2">
        {showLabel && (
          <>
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm font-medium text-gray-700">
              {Math.round(progress)}%
            </span>
          </>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full ${variantStyles[variant]} rounded-full transition-all duration-500 ${
            animated ? 'ease-out' : ''
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
