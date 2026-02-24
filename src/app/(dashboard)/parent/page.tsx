'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Child } from '@/types';

export default function ParentDashboard() {
  const [children] = useState<Child[]>([
    {
      id: '1',
      name: 'Emma',
      email: 'emma@example.com',
      age: 7,
      avatar: '👧',
      avatarUrl: '👧',
      parentId: 'parent1',
      role: 'child',
      dateOfBirth: '2017-05-15',
      ageBracket: '7-9',
      level: 5,
      totalXP: 2450,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Lucas',
      email: 'lucas@example.com',
      age: 9,
      avatar: '👦',
      avatarUrl: '👦',
      parentId: 'parent1',
      role: 'child',
      dateOfBirth: '2015-03-22',
      ageBracket: '7-9',
      level: 8,
      totalXP: 4200,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Welcome Back!</h1>
        <p className="text-lg opacity-90">
          Here's an overview of your children's learning progress.
        </p>
      </div>

      {/* Activity Summary */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Activity Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6">
            <div className="text-5xl mb-3">🎮</div>
            <p className="text-gray-600 text-sm">Games Played This Week</p>
            <p className="text-4xl font-bold text-primary-600">18</p>
          </div>
          <div className="card p-6">
            <div className="text-5xl mb-3">⏱️</div>
            <p className="text-gray-600 text-sm">Total Learning Time</p>
            <p className="text-4xl font-bold text-secondary-600">12 hrs</p>
          </div>
          <div className="card p-6">
            <div className="text-5xl mb-3">🌟</div>
            <p className="text-gray-600 text-sm">Achievements Unlocked</p>
            <p className="text-4xl font-bold text-accent-600">7</p>
          </div>
        </div>
      </section>

      {/* Children Profiles */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Your Children</h2>
          <button className="btn-primary px-4 py-2">+ Add Child</button>
        </div>

        {children.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {children.map((child) => (
              <div key={child.id} className="card p-6 hover:shadow-xl transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-5xl">{child.avatarUrl || '👧'}</span>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {child.name}
                        </h3>
                        <p className="text-gray-600">Age {child.age}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-gray-600 text-sm">Level</p>
                    <p className="text-2xl font-bold text-primary-600">
                      {child.level}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Total XP</p>
                    <p className="text-2xl font-bold text-secondary-600">
                      {child.totalXP.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* XP Progress Bar */}
                <div className="mb-6">
                  <p className="text-xs text-gray-600 mb-2">
                    Progress to Level {child.level + 1}
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full"
                      style={{ width: '65%' }}
                    ></div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link
                    href={`/child?id=${child.id}`}
                    className="btn-secondary flex-1 py-2 text-center text-sm"
                  >
                    View Profile
                  </Link>
                  <button className="btn-outline flex-1 py-2 text-sm">
                    ⚙️ Settings
                  </button>
                </div>
              </div>
            ))}

            {/* Add Child Card */}
            <div className="card p-6 flex flex-col items-center justify-center min-h-72 hover:shadow-xl transition cursor-pointer group">
              <div className="text-6xl mb-4 group-hover:scale-110 transition">
                ➕
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Add Another Child
              </h3>
              <p className="text-gray-600 text-center text-sm">
                Add up to 6 children to your family account
              </p>
            </div>
          </div>
        ) : (
          <div className="card p-12 text-center">
            <div className="text-6xl mb-4">👨‍👩‍👧‍👦</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No children added yet
            </h3>
            <p className="text-gray-600 mb-6">
              Create a profile for your child to get started.
            </p>
            <button className="btn-primary">Add Your First Child</button>
          </div>
        )}
      </section>

      {/* Quick Settings */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Quick Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="#"
            className="card p-6 hover:shadow-xl transition hover:border-primary-200 border-2 border-transparent"
          >
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="font-bold text-lg text-gray-900">Parental Controls</h3>
            <p className="text-gray-600 text-sm">
              Set screen time limits and content filters
            </p>
          </Link>
          <Link
            href="#"
            className="card p-6 hover:shadow-xl transition hover:border-primary-200 border-2 border-transparent"
          >
            <div className="text-3xl mb-3">📧</div>
            <h3 className="font-bold text-lg text-gray-900">Email Preferences</h3>
            <p className="text-gray-600 text-sm">
              Manage your notification settings
            </p>
          </Link>
          <Link
            href="#"
            className="card p-6 hover:shadow-xl transition hover:border-primary-200 border-2 border-transparent"
          >
            <div className="text-3xl mb-3">🛡️</div>
            <h3 className="font-bold text-lg text-gray-900">Privacy & Safety</h3>
            <p className="text-gray-600 text-sm">
              Review COPPA compliance and data handling
            </p>
          </Link>
          <Link
            href="#"
            className="card p-6 hover:shadow-xl transition hover:border-primary-200 border-2 border-transparent"
          >
            <div className="text-3xl mb-3">💳</div>
            <h3 className="font-bold text-lg text-gray-900">Billing</h3>
            <p className="text-gray-600 text-sm">
              View subscription and payment methods
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
