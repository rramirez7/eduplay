'use client';

import Link from 'next/link';
import { Header, Footer } from '@/components/layout';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary-50 via-surface-50 to-secondary-50 py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold gradient-text leading-tight">
                  Learn Through Play
                </h1>
                <p className="text-xl md:text-2xl text-gray-600">
                  Make learning fun! EduPlay is an engaging educational
                  platform where kids ages 4-12 learn math, science, reading,
                  and art through interactive games.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="/library"
                    className="btn-primary text-center text-lg px-8 py-4"
                  >
                    Explore Games
                  </Link>
                  <Link
                    href="/login"
                    className="btn-outline text-center text-lg px-8 py-4"
                  >
                    Parent Login
                  </Link>
                </div>

                <div className="pt-4">
                  <p className="text-sm text-gray-500">
                    ✓ COPPA Compliant · ✓ Age-Appropriate · ✓ Safe Learning
                  </p>
                </div>
              </div>

              {/* Right Mascot Area */}
              <div className="flex justify-center items-center">
                <div className="relative w-80 h-80 flex items-center justify-center">
                  {/* Animated background circle */}
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary-300 to-accent-300 rounded-full opacity-20 animate-pulse"></div>

                  {/* Mascot container with animation */}
                  <div className="relative z-10 text-center space-y-4 animate-bounce">
                    <div className="text-8xl">🧩</div>
                    <div className="text-7xl animate-spin" style={{ animationDuration: '3s' }}>
                      🎮
                    </div>
                    <div className="text-8xl">🎨</div>
                  </div>

                  {/* Floating shapes */}
                  <div className="absolute top-10 right-10 text-5xl animate-bounce">
                    🌟
                  </div>
                  <div className="absolute bottom-10 left-10 text-5xl animate-bounce" style={{ animationDelay: '0.2s' }}>
                    ⭐
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold gradient-text mb-4">
                Why Choose EduPlay?
              </h2>
              <p className="text-xl text-gray-600">
                Designed by educators, loved by parents and kids
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1: Adaptive Learning */}
              <div className="card p-8 text-center hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">🧠</div>
                <h3 className="text-2xl font-bold mb-3 text-primary-600">
                  Adaptive Learning
                </h3>
                <p className="text-gray-600">
                  Games adjust difficulty based on your child's progress,
                  keeping them challenged and engaged.
                </p>
              </div>

              {/* Feature 2: Safe & COPPA Compliant */}
              <div className="card p-8 text-center hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">🛡️</div>
                <h3 className="text-2xl font-bold mb-3 text-secondary-600">
                  Safe & COPPA Compliant
                </h3>
                <p className="text-gray-600">
                  No ads, no personal data collection, and full parental
                  controls. Your child's privacy is our priority.
                </p>
              </div>

              {/* Feature 3: Progress Tracking */}
              <div className="card p-8 text-center hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">📊</div>
                <h3 className="text-2xl font-bold mb-3 text-accent-600">
                  Progress Tracking
                </h3>
                <p className="text-gray-600">
                  Watch your child grow! Detailed reports show learning gains
                  across all subjects and skills.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-500 to-secondary-500">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
              <div>
                <div className="text-5xl font-bold mb-2">50+</div>
                <p className="text-lg">Educational Games</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">4-12</div>
                <p className="text-lg">Age Range</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">4</div>
                <p className="text-lg">Core Subjects</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent-50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Ready to start learning?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Sign up today and give your child access to hundreds of
              educational games.
            </p>
            <Link
              href="/register"
              className="btn-secondary text-center text-lg px-8 py-4 inline-block"
            >
              Create Free Account
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
