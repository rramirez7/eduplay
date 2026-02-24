'use client';

import React, { useEffect, useState } from 'react';

interface ScoreDisplayProps {
  score: number;
  maxScore: number;
  label?: string;
}

/**
 * Score display component with animated counter and star rating
 */
export const ScoreDisplay: React.FC<ScoreDisplayProps> = ({
  score,
  maxScore,
  label = 'Score',
}) => {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let animationFrameId: NodeJS.Timeout;
    const duration = 1000;
    const start = Date.now();

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      setDisplayScore(Math.floor(score * progress));

      if (progress < 1) {
        animationFrameId = setTimeout(animate, 16);
      }
    };

    animate();

    return () => clearTimeout(animationFrameId);
  }, [score]);

  const percentage = maxScore > 0 ? (score / maxScore) * 100 : 0;
  const stars = Math.min(Math.floor(percentage / 20) + 1, 5);

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border border-yellow-200">
      <p className="text-sm text-gray-600 mb-2">{label}</p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-4xl font-bold text-gray-900">{displayScore}</p>
          <p className="text-sm text-gray-500 mt-1">
            of {maxScore} points
          </p>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-2xl transition-opacity ${
                i < stars ? 'opacity-100' : 'opacity-30'
              }`}
            >
              ⭐
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScoreDisplay;
