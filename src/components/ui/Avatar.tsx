import React from 'react';
import Image from 'next/image';

type AvatarSize = 'sm' | 'md' | 'lg';

interface AvatarProps {
  src?: string;
  alt: string;
  size?: AvatarSize;
  fallback?: string;
  className?: string;
}

const sizeMap: Record<AvatarSize, { container: string; text: string }> = {
  sm: { container: 'w-8 h-8 text-xs', text: 'text-xs' },
  md: { container: 'w-10 h-10 text-sm', text: 'text-sm' },
  lg: { container: 'w-16 h-16 text-lg', text: 'text-lg' },
};

const colors = [
  'bg-red-500',
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-yellow-500',
  'bg-pink-500',
  'bg-indigo-500',
  'bg-cyan-500',
];

/**
 * Avatar component with image or fallback initials
 */
export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'md',
  fallback = '?',
  className = '',
}) => {
  const sizeStyles = sizeMap[size];
  const colorIndex = fallback.charCodeAt(0) % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full border-2 border-white overflow-hidden flex-shrink-0 ${sizeStyles.container} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          unoptimized
        />
      ) : (
        <div className={`w-full h-full ${bgColor} flex items-center justify-center text-white font-bold ${sizeStyles.text}`}>
          {fallback}
        </div>
      )}
    </div>
  );
};

export default Avatar;
