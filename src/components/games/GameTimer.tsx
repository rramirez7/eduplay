'use client';

import React, { useEffect, useState } from 'react';

interface GameTimerProps {
  duration: number;
  onComplete: () => void;
  isPaused?: boolean;
}

/**
 * Game timer component with countdown display and color change when low
 */
export const GameTimer: React.FC<GameTimerProps> = ({
  duration,
  onComplete,
  isPaused = false,
}) => {
  const [timeRemaining, setTimeRemaining] = useState(duration);

  useEffect(() => {
    if (isPaused) return;

    if (timeRemaining <= 0) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          onComplete();
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeRemaining, isPaused, onComplete]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const isLow = timeRemaining < 30;

  return (
    <div
      className={`flex flex-col items-center justify-center p-4 rounded-lg font-mono text-2xl font-bold transition-colors ${
        isLow
          ? 'bg-red-100 text-red-700 animate-pulse'
          : 'bg-blue-100 text-blue-700'
      }`}
    >
      <p className="text-sm font-sans text-gray-600 mb-1">Time Remaining</p>
      <p>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </p>
      {isLow && <p className="text-xs font-sans mt-2">Hurry up!</p>}
    </div>
  );
};

export default GameTimer;
