import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-surface-50 to-secondary-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        {/* Fun 404 Illustration */}
        <div className="text-9xl mb-8 animate-bounce">
          😕
        </div>

        <h1 className="text-6xl md:text-7xl font-bold gradient-text mb-4">
          404
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Page Not Found!
        </h2>

        <p className="text-xl text-gray-600 mb-8">
          Oops! It looks like you've wandered off the learning path. This page doesn't exist, but there are plenty of fun games waiting for you!
        </p>

        {/* Floating Icons */}
        <div className="flex justify-center gap-4 mb-12 text-5xl">
          <span className="animate-pulse">🎮</span>
          <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>
            🧩
          </span>
          <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>
            🎨
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary px-8 py-4 text-lg">
            🏠 Back to Home
          </Link>
          <Link href="/library" className="btn-secondary px-8 py-4 text-lg">
            🎮 Play Games
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <p className="text-gray-600 mb-4">Having trouble? Try:</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
            <Link
              href="/parent"
              className="text-primary-600 hover:text-primary-700 font-semibold underline"
            >
              Parent Dashboard
            </Link>
            <Link
              href="/"
              className="text-primary-600 hover:text-primary-700 font-semibold underline"
            >
              Home Page
            </Link>
            <Link
              href="/library"
              className="text-primary-600 hover:text-primary-700 font-semibold underline"
            >
              Game Library
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
