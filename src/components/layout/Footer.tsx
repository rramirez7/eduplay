import React from 'react';
import Link from 'next/link';

/**
 * Site footer with branding, links, and copyright information
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Branding */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎮</span>
              <span className="text-white font-bold text-lg">EduPlay</span>
            </div>
            <p className="text-sm text-gray-400">
              Making learning fun and engaging for curious minds.
            </p>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/coppa"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  COPPA Notice
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@eduplay.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Email Support
                </a>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-lg"
              >
                f
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-lg"
              >
                𝕏
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-lg"
              >
                in
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              &copy; {currentYear} EduPlay. All rights reserved.
            </p>
            <p className="text-sm text-gray-400">
              Made with ❤️ for curious minds
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
