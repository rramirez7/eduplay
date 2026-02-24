import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-surface-50 to-secondary-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Logo/Header */}
      <Link
        href="/"
        className="flex items-center gap-2 mb-8 hover:opacity-80 transition"
      >
        <span className="text-4xl">🎮</span>
        <span className="font-bold text-3xl gradient-text">EduPlay</span>
      </Link>

      {/* Auth Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {children}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-600 text-sm max-w-md">
        <p>
          EduPlay is COPPA compliant and designed to protect children's
          privacy.
        </p>
      </div>
    </div>
  );
}
