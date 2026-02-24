'use client';

import Link from 'next/link';

export default function GamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-surface-50 to-secondary-50">
      {/* Game Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <span className="text-3xl">🎮</span>
            <span className="font-bold text-2xl gradient-text hidden sm:inline">
              EduPlay Games
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              href="/library"
              className="px-4 py-2 rounded-lg text-primary-600 font-semibold hover:bg-primary-50 transition"
            >
              Library
            </Link>
            <Link
              href="/parent"
              className="px-4 py-2 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition"
            >
              Dashboard
            </Link>
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold cursor-pointer hover:scale-110 transition">
              C
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
