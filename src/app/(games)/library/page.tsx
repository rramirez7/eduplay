'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Game } from '@/types';

export default function GameLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Math' | 'Science' | 'Reading' | 'Art'>('All');

  const allGames: Game[] = [
    {
      id: '1',
      title: 'Math Quest',
      description: 'Solve math puzzles and level up your skills',
      imageUrl: '🧮',
      subject: 'Math',
      minAge: 6,
      maxAge: 12,
      difficulty: 'Medium',
      playCount: 1250,
      rating: 4.8,
    },
    {
      id: '2',
      title: 'Number Jump',
      description: 'Jump on numbers to solve equations',
      imageUrl: '🦘',
      subject: 'Math',
      minAge: 5,
      maxAge: 9,
      difficulty: 'Easy',
      playCount: 980,
      rating: 4.7,
    },
    {
      id: '3',
      title: 'Math Monsters',
      description: 'Defeat monsters with your math skills',
      imageUrl: '👾',
      subject: 'Math',
      minAge: 7,
      maxAge: 11,
      difficulty: 'Hard',
      playCount: 750,
      rating: 4.6,
    },
    {
      id: '4',
      title: 'Word Explorer',
      description: 'Learn new words through adventure',
      imageUrl: '📚',
      subject: 'Reading',
      minAge: 5,
      maxAge: 10,
      difficulty: 'Easy',
      playCount: 1100,
      rating: 4.9,
    },
    {
      id: '5',
      title: 'Spelling Bee Challenge',
      description: 'Spell your way to victory',
      imageUrl: '🐝',
      subject: 'Reading',
      minAge: 6,
      maxAge: 11,
      difficulty: 'Medium',
      playCount: 820,
      rating: 4.7,
    },
    {
      id: '6',
      title: 'Story Creator',
      description: 'Create and read interactive stories',
      imageUrl: '📖',
      subject: 'Reading',
      minAge: 7,
      maxAge: 12,
      difficulty: 'Medium',
      playCount: 650,
      rating: 4.8,
    },
    {
      id: '7',
      title: 'Science Genius',
      description: 'Discover scientific concepts through experiments',
      imageUrl: '🔬',
      subject: 'Science',
      minAge: 7,
      maxAge: 12,
      difficulty: 'Medium',
      playCount: 890,
      rating: 4.7,
    },
    {
      id: '8',
      title: 'Planet Explorer',
      description: 'Explore planets and learn about space',
      imageUrl: '🪐',
      subject: 'Science',
      minAge: 6,
      maxAge: 11,
      difficulty: 'Easy',
      playCount: 1050,
      rating: 4.8,
    },
    {
      id: '9',
      title: 'Ocean Mystery',
      description: 'Solve mysteries in the ocean depths',
      imageUrl: '🌊',
      subject: 'Science',
      minAge: 5,
      maxAge: 9,
      difficulty: 'Easy',
      playCount: 760,
      rating: 4.6,
    },
    {
      id: '10',
      title: 'Art Studio',
      description: 'Create beautiful pixel art and digital paintings',
      imageUrl: '🎨',
      subject: 'Art',
      minAge: 4,
      maxAge: 10,
      difficulty: 'Easy',
      playCount: 1300,
      rating: 4.9,
    },
    {
      id: '11',
      title: 'Music Master',
      description: 'Learn music and compose your own songs',
      imageUrl: '🎵',
      subject: 'Art',
      minAge: 5,
      maxAge: 12,
      difficulty: 'Medium',
      playCount: 680,
      rating: 4.7,
    },
    {
      id: '12',
      title: 'Fashion Designer',
      description: 'Design outfits and learn color theory',
      imageUrl: '👗',
      subject: 'Art',
      minAge: 6,
      maxAge: 11,
      difficulty: 'Easy',
      playCount: 920,
      rating: 4.8,
    },
  ];

  const categories = ['All', 'Math', 'Science', 'Reading', 'Art'] as const;

  const filteredGames = allGames.filter((game) => {
    const matchesCategory = selectedCategory === 'All' || game.subject === selectedCategory;
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl p-8 shadow-md">
        <h1 className="text-4xl font-bold gradient-text mb-2">Game Library</h1>
        <p className="text-lg text-gray-600">
          Choose from {allGames.length}+ educational games for kids ages 4-12
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl p-6 shadow-md space-y-4">
        {/* Search Bar */}
        <div>
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus-ring focus:border-primary-500 transition text-lg"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                selectedCategory === category
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-primary-50'
              }`}
            >
              {category === 'Math' && '🧮'}
              {category === 'Science' && '🔬'}
              {category === 'Reading' && '📚'}
              {category === 'Art' && '🎨'}
              {category === 'All' && '✨'}
              {' '}
              {category}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-600">
          Showing {filteredGames.length} game{filteredGames.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Games Grid */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="card overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              {/* Game Image/Icon */}
              <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform">
                {game.imageUrl}
              </div>

              {/* Game Info */}
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
                  {game.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {game.description}
                </p>

                {/* Subject Badge */}
                <div className="flex gap-2 mb-3 flex-wrap">
                  <span className="text-xs font-semibold px-3 py-1 bg-primary-100 text-primary-700 rounded-full">
                    {game.subject}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full">
                    {game.difficulty}
                  </span>
                </div>

                {/* Age Range */}
                <p className="text-xs text-gray-500 mb-3">
                  Ages {game.minAge}-{game.maxAge}
                </p>

                {/* Rating and Stats */}
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                  <div className="text-sm">
                    <span className="text-accent-600 font-bold">★</span>{' '}
                    <span className="text-gray-700 font-semibold">{game.rating}</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {(game.playCount ?? 0).toLocaleString()} plays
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
      ) : (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            No games found
          </h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your search or filters to find the perfect game.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="btn-primary"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
