import React from 'react';
import Link from 'next/link';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { DifficultyIndicator } from './DifficultyIndicator';

interface GameCardProps {
  id: string;
  title: string;
  subject: string;
  description: string;
  ageRange: string;
  difficulty: number;
  thumbnailEmoji: string;
  href: string;
}

/**
 * Game library card component with thumbnail, info, and play button
 */
export const GameCard: React.FC<GameCardProps> = ({
  title,
  subject,
  description,
  ageRange,
  difficulty,
  thumbnailEmoji,
  href,
}) => {
  return (
    <Link href={href}>
      <Card variant="game" className="h-full transition-transform hover:scale-105 cursor-pointer">
        <div className="space-y-4">
          {/* Thumbnail */}
          <div className="flex items-center justify-center h-32 bg-white rounded-lg border border-blue-100">
            <span className="text-6xl">{thumbnailEmoji}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{title}</h3>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2">{description}</p>

          {/* Metadata */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="subject">{subject}</Badge>
            <Badge variant="age">{ageRange}</Badge>
          </div>

          {/* Difficulty */}
          <div className="flex items-center justify-between pt-2 border-t border-blue-100">
            <div>
              <p className="text-xs text-gray-500 mb-1">Difficulty</p>
              <DifficultyIndicator level={difficulty} size="sm" />
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Play
            </button>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default GameCard;
