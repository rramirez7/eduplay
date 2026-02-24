'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Avatar } from '../ui/Avatar';

interface HeaderProps {
  isLoggedIn?: boolean;
  userName?: string;
  userAvatar?: string;
}

/**
 * Responsive header component with navigation and authentication buttons
 */
export const Header: React.FC<HeaderProps> = ({
  isLoggedIn = false,
  userName = '',
  userAvatar = '',
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 ${
        hasScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl">
            <span>🎮</span>
            <span className="text-blue-600">EduPlay</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/games"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Games
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">{userName}</span>
                <Avatar
                  src={userAvatar}
                  alt={userName}
                  size="md"
                  fallback={userName.slice(0, 2).toUpperCase()}
                />
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="text-2xl">☰</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200">
            <Link
              href="/"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              Home
            </Link>
            <Link
              href="/games"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              Games
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              About
            </Link>
            <div className="border-t border-gray-200 mt-4 pt-4 px-4">
              {isLoggedIn ? (
                <div className="flex items-center gap-2 mb-4">
                  <Avatar
                    src={userAvatar}
                    alt={userName}
                    size="sm"
                    fallback={userName.slice(0, 2).toUpperCase()}
                  />
                  <span className="text-sm text-gray-700">{userName}</span>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="block px-4 py-2 text-center text-gray-700 hover:bg-gray-100 rounded-lg mb-2"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="block px-4 py-2 text-center bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
