'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function GamePlayPage() {
  const [gameState, setGameState] = useState<'loading' | 'playing' | 'paused' | 'completed'>('loading');
  const [score] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes in seconds
  const [progress] = useState(45);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setGameState('completed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  useEffect(() => {
    // Simulate game loading
    const timer = setTimeout(() => {
      setGameState('playing');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePause = () => {
    setGameState((current) => (current === 'paused' ? 'playing' : 'paused'));
  };

  const handleQuit = () => {
    // Handle quit with confirmation
    if (confirm('Are you sure you want to quit? Your progress will not be saved.')) {
      window.location.href = '/library';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-surface-50 to-secondary-100 flex flex-col">
      {/* Top Control Bar */}
      <div className="bg-white shadow-md px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link
              href="/library"
              className="px-4 py-2 text-gray-700 font-semibold hover:bg-gray-100 rounded-lg transition"
            >
              ← Back
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Math Quest</h1>
              <p className="text-sm text-gray-600">Level 5</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="hidden sm:flex gap-8 items-center">
            <div className="text-center">
              <p className="text-sm text-gray-600">Score</p>
              <p className="text-3xl font-bold text-primary-600">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Time</p>
              <p className="text-3xl font-bold text-secondary-600">
                {formatTime(timeRemaining)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-4xl">
          {gameState === 'loading' && (
            <div className="bg-white rounded-2xl p-12 text-center shadow-xl">
              <div className="mb-8">
                <div className="inline-block">
                  <div className="w-16 h-16 border-4 border-primary-300 border-t-primary-600 rounded-full animate-spin"></div>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Loading Game...
              </h2>
              <p className="text-gray-600">Getting everything ready for you!</p>
            </div>
          )}

          {gameState === 'playing' && (
            <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <p className="text-gray-600 font-semibold mb-2">Score</p>
                  <p className="text-5xl font-bold text-primary-600">{score}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 font-semibold mb-2">Time Remaining</p>
                  <p className="text-5xl font-bold text-secondary-600">
                    {formatTime(timeRemaining)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 font-semibold mb-2">Progress</p>
                  <p className="text-5xl font-bold text-accent-600">{progress}%</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-700 font-semibold">Level Progress</p>
                  <p className="text-sm text-gray-600">{progress}/100</p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Game Canvas Placeholder */}
              <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-12 text-center mb-8 min-h-80 flex items-center justify-center border-2 border-dashed border-primary-300">
                <div>
                  <div className="text-6xl mb-4">🎮</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Game Canvas
                  </h3>
                  <p className="text-gray-600">
                    Interactive game content would load here
                  </p>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handlePause}
                  className="btn-primary flex-1 py-3 text-lg"
                >
                  ⏸️ Pause
                </button>
                <button
                  onClick={handleQuit}
                  className="btn-outline flex-1 py-3 text-lg"
                >
                  🚪 Quit Game
                </button>
              </div>
            </div>
          )}

          {gameState === 'paused' && (
            <div className="bg-white rounded-2xl p-12 text-center shadow-xl">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Game Paused</h2>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-gray-600 mb-2">Current Score</p>
                  <p className="text-4xl font-bold text-primary-600">{score}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-2">Time Remaining</p>
                  <p className="text-4xl font-bold text-secondary-600">
                    {formatTime(timeRemaining)}
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handlePause}
                  className="btn-primary flex-1 py-3 text-lg"
                >
                  ▶️ Resume Game
                </button>
                <button
                  onClick={handleQuit}
                  className="btn-outline flex-1 py-3 text-lg"
                >
                  🚪 Quit Game
                </button>
              </div>
            </div>
          )}

          {gameState === 'completed' && (
            <div className="bg-white rounded-2xl p-12 text-center shadow-xl">
              <div className="text-7xl mb-6">🎉</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                Level Complete!
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Great job! You've completed this level.
              </p>

              {/* Results */}
              <div className="grid grid-cols-3 gap-4 mb-8 bg-gradient-to-r from-primary-50 to-secondary-50 p-8 rounded-xl">
                <div>
                  <p className="text-gray-600 text-sm mb-2">Final Score</p>
                  <p className="text-4xl font-bold text-primary-600">{score}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-2">XP Earned</p>
                  <p className="text-4xl font-bold text-secondary-600">+250</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-2">Rank</p>
                  <p className="text-4xl font-bold text-accent-600">S+</p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/library"
                  className="btn-secondary flex-1 py-3 text-lg text-center"
                >
                  🎮 Back to Library
                </Link>
                <button className="btn-primary flex-1 py-3 text-lg">
                  ➡️ Next Level
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Stats Bar (visible on small screens) */}
      {gameState === 'playing' && (
        <div className="sm:hidden bg-white border-t border-gray-200 p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-gray-600">Score</p>
              <p className="text-2xl font-bold text-primary-600">{score}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Time</p>
              <p className="text-2xl font-bold text-secondary-600">
                {formatTime(timeRemaining)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Progress</p>
              <p className="text-2xl font-bold text-accent-600">{progress}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
