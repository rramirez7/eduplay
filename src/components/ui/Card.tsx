import React from 'react';

type CardVariant = 'default' | 'game' | 'elevated';
type CardPadding = 'sm' | 'md' | 'lg' | 'none';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-white rounded-xl border border-gray-200 shadow-sm',
  game: 'bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100 shadow-md hover:shadow-lg transition-shadow',
  elevated: 'bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow',
};

const paddingStyles: Record<CardPadding, string> = {
  sm: 'p-3',
  md: 'p-6',
  lg: 'p-8',
  none: 'p-0',
};

/**
 * Card component for displaying content with various styles
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      padding = 'md',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const classes = `${variantStyles[variant]} ${paddingStyles[padding]} ${className}`;

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export type { CardProps };
export default Card;
