'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Avatar } from '../ui/Avatar';

interface SidebarProps {
  userName: string;
  userAvatar?: string;
  activeItem?: string;
  onLogout?: () => void;
}

/**
 * Dashboard sidebar with navigation items and user profile
 */
export const Sidebar: React.FC<SidebarProps> = ({
  userName,
  userAvatar = '',
  activeItem = 'dashboard',
  onLogout,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', emoji: '📊', href: '/dashboard' },
    { id: 'children', label: 'My Children', emoji: '👶', href: '/dashboard/children' },
    { id: 'progress', label: 'Progress', emoji: '📈', href: '/dashboard/progress' },
    { id: 'settings', label: 'Settings', emoji: '⚙️', href: '/dashboard/settings' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 z-50 transition-all duration-300 ${
          isCollapsed ? '-translate-x-full md:translate-x-0 md:w-20' : 'w-64'
        }`}
      >
        {/* Top Section - User Profile */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Avatar
              src={userAvatar}
              alt={userName}
              size="md"
              fallback={userName.slice(0, 2).toUpperCase()}
            />
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">{userName}</p>
                <p className="text-xs text-gray-500">Parent Account</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="mt-8 px-3 flex-1">
          <div className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeItem === item.id
                    ? 'bg-blue-100 text-blue-600 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                title={isCollapsed ? item.label : ''}
              >
                <span className="text-xl">{item.emoji}</span>
                {!isCollapsed && <span>{item.label}</span>}
              </Link>
            ))}
          </div>
        </nav>

        {/* Bottom Section - Logout */}
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
            title={isCollapsed ? 'Logout' : ''}
          >
            <span className="text-xl">🚪</span>
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed bottom-6 left-6 md:hidden bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40"
        aria-label="Toggle sidebar"
      >
        {isCollapsed ? '→' : '←'}
      </button>
    </>
  );
};

export default Sidebar;
