import React from 'react';

type BadgeVariant = 'subject' | 'difficulty' | 'age';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const subjectColorMap: Record<string, string> = {
  'Math': 'bg-blue-100 text-blue-800',
  'Science': 'bg-purple-100 text-purple-800',
  'Reading': 'bg-accent-100 text-accent-800',
  'Art': 'bg-pink-100 text-pink-800',
};

const difficultyColorMap: Record<string, string> = {
  'Easy': 'bg-green-100 text-green-800',
  'Medium': 'bg-yellow-100 text-yellow-800',
  'Hard': 'bg-red-100 text-red-800',
};

/**
 * Badge component for displaying labels and tags
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'subject', className = '', children, ...props }, ref) => {
    let variantStyles = 'bg-gray-100 text-gray-800';

    if (variant === 'subject') {
      variantStyles =
        subjectColorMap[String(children)] || 'bg-gray-100 text-gray-800';
    } else if (variant === 'difficulty') {
      variantStyles =
        difficultyColorMap[String(children)] || 'bg-gray-100 text-gray-800';
    } else if (variant === 'age') {
      variantStyles = 'bg-indigo-100 text-indigo-800';
    }

    const classes = `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles} ${className}`;

    return (
      <span ref={ref} className={classes} {...props}>
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export type { BadgeProps };
export default Badge;
