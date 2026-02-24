'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Game, Achievement } from '@/types';

export default function ChildDashboard() {
  const [achievements] = useState<Achievement[]>([
    {
      id: '1',
      title: 'Math Master',
      description: 'Complete 10 math games',
      icon: '🏆',
      childId: '1',
      unlockedAt: new Date('2024-02-20'),
    },
    {
      id: '2',
      title: 'Reading Champion',
      description: 'Finish 5 reading games',
      icon: '📖',
      childId: '1',
      unlockedAt: new Date('2024-02-15'),
    },
    {
      id: '3',
      title: 'Science Explorer',
      description: 'Complete all science games',
      icon: '🔬',
      childId: '1',
      unlockedAt: new Date('2024-02-10'),
    },
    {
      id: '4',
      title: 'Artist',
      description: 'Unlock all art games',
      icon: '🎨',
      childId: '1',
      unlockedAt: new Date('2024-02-05'),
    },
  ]);

  const [recommendedGames] = useState<Game[]>([
    {
      id: '1',
      title: 'Math Quest',
      description: 'Solve math puzzles and level up',
      imageUrl: '🧮',
      subject: 'Math',
      minAge: 6,
      maxAge: 10,
      difficulty: 'Medium',
      playCount: 45,
      rating: 4.8,
    },
    {
      id: '2',
      title: 'Word Explorer',
      description: 'Learn new words through adventure',
      imageUrl: '📚',
      subject: 'Reading',
      minAge: 5,
      maxAge: 9,
      difficulty: 'Easy',
      playCount: 62,
      rating: 4.9,
    },
    {
      id: '3',
      title: 'Science Genius',
      description: 'Discover scientific concepts',
      imageUrl: '🔬',
      subject: 'Science',
      minAge: 7,
      maxAge: 12,
      difficulty: 'Medium',
      playCount: 38,
      rating: 4.7,
    },
    {
      id: '4',
      title: 'Art Studio',
      description: 'Create beautiful pixel art',
      imageUrl: '🎨',
      subject: 'Art',
      minAge: 4,
      maxAge: 10,
      difficulty: 'Easy',
      playCount: 51,
      rating: 4.9,
    },
  ]);

  const lastPlayedGame = {
    title: 'Math Quest',
    progress: 75,
    xpEarned: 250,
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Fun Greeting */}
      <div className="bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Hey Emma! 👋
            </h1>
            <p className="text-lg opacity-90">
              You're doing amazing! Keep learning and having fun.
            </p>
          </div>
          <div className="text-8xl hidden md:block">🌟</div>
        </div>
      </div>

      {/* Continue Playing */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          Continue Playing
        </h2>
        <div className="card p-8 bg-gradient-to-r from-primary-50 to-secondary-50 hover:shadow-lg transition">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-gray-900 mb-3">
                {lastPlayedGame.title}
              </h3>
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-600 font-semibold">Progress</p>
                  <p className="text-lg font-bold text-primary-600">
                    {lastPlayedGame.progress}%
                  </p>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-4">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-secondary-500 h-4 rounded-full transition-all"
                    style={{ width: `${lastPlayedGame.progress}%` }}
                  ></div>
                </div>
              </div>
              <p className="text-gray-600">
                XP Earned: <span className="font-bold text-accent-600">+{lastPlayedGame.xpEarned}</span>
              </p>
            </div>
            <Link
              href="/play"
              className="btn-primary px-8 py-4 text-lg whitespace-nowrap"
            >
              Continue ▶️
            </Link>
          </div>
        </div>
      </section>

      {/* Achievement Badges */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          Your Achievements 🏆
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="card p-6 flex flex-col items-center text-center hover:scale-110 transition-transform"
            >
              <div className="text-6xl mb-3">{achievement.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{achievement.title}</h3>
              <p className="text-xs text-gray-600">{achievement.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Games */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          Games For You
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedGames.map((game) => (
            <div
              key={game.id}
              className="card overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
            >
              {/* Game Image/Icon */}
              <div className="h-40 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center text-6xl">
                {game.imageUrl}
              </div>

              {/* Game Info */}
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-1">
                  {game.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">{game.description}</p>

                {/* Tags */}
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="text-xs font-semibold px-3 py-1 bg-primary-100 text-primary-700 rounded-full">
                    {game.subject}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full">
                    {game.difficulty}
                  </span>
                </div>

                {/* Rating and Play Count */}
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                  <div className="text-sm">
                    <span className="text-accent-600 font-bold">★</span>{' '}
                    <span className="text-gray-600">{game.rating}</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {game.playCount} plays
                  </span>
                </div>

                {/* Play Button */}
                <Link
                  href={`/play?gameId=${game.id}`}
                  className="btn-secondary w-full text-center py-2 text-sm block"
                >
                  Play Now 🎮
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fun Encouragement */}
      <section className="bg-accent-100 border-2 border-accent-300 rounded-2xl p-8 text-center">
        <p className="text-2xl font-bold text-gray-900 mb-4">
          You're on a 7-day learning streak! 🔥
        </p>
        <p className="text-gray-700 mb-6">
          Keep it up! Play one more game today to unlock a bonus achievement.
        </p>
        <Link
          href="/library"
          className="btn-primary inline-block"
        >
          Explore All Games
        </Link>
      </section>
    </div>
  );
}
