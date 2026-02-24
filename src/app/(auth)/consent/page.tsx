'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ConsentPage() {
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'id' | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!selectedMethod) {
      alert('Please select a verification method');
      return;
    }
    setLoading(true);
    // Simulated verification logic
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Parental Consent Required
        </h1>
        <p className="text-gray-600">
          We take children's safety seriously. COPPA compliance requires
          parental consent.
        </p>
      </div>

      {/* Explanation Box */}
      <div className="bg-primary-50 border-2 border-primary-200 rounded-xl p-6">
        <h2 className="font-bold text-lg text-primary-900 mb-3">Why This is Required</h2>
        <p className="text-gray-700 leading-relaxed">
          EduPlay is designed for children ages 4-12, and COPPA (Children's
          Online Privacy Protection Act) requires us to verify that you are the
          parent or guardian. This protects your child's privacy and ensures
          compliance with federal law. We collect only essential data for
          learning progress tracking and will never sell your information.
        </p>
      </div>

      {/* Verification Methods */}
      <div className="space-y-4">
        <h2 className="font-bold text-lg text-gray-900">Verify Identity</h2>

        {/* Credit Card Method */}
        <div
          onClick={() => setSelectedMethod('card')}
          className={`p-4 border-2 rounded-xl cursor-pointer transition ${
            selectedMethod === 'card'
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-200 hover:border-primary-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="radio"
              checked={selectedMethod === 'card'}
              onChange={() => setSelectedMethod('card')}
              className="w-5 h-5"
            />
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">Credit Card Verification</h3>
              <p className="text-sm text-gray-600">
                Micro-charge and refund to verify card ownership. $0.00 final
                charge.
              </p>
            </div>
            <span className="text-2xl">💳</span>
          </div>
        </div>

        {/* ID Verification Method */}
        <div
          onClick={() => setSelectedMethod('id')}
          className={`p-4 border-2 rounded-xl cursor-pointer transition ${
            selectedMethod === 'id'
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-200 hover:border-primary-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="radio"
              checked={selectedMethod === 'id'}
              onChange={() => setSelectedMethod('id')}
              className="w-5 h-5"
            />
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">ID Verification</h3>
              <p className="text-sm text-gray-600">
                Upload a government-issued ID for secure verification.
              </p>
            </div>
            <span className="text-2xl">🪪</span>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
        <h3 className="font-bold text-blue-900 mb-2">Your Privacy</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>✓ We don't sell personal data</li>
          <li>✓ No third-party tracking or advertising</li>
          <li>✓ Secure encryption for all data</li>
          <li>✓ Parents have full account control</li>
        </ul>
      </div>

      {/* Verify Button */}
      <button
        onClick={handleVerify}
        disabled={!selectedMethod || loading}
        className="btn-primary w-full py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Verifying...' : 'Verify & Continue'}
      </button>

      {/* Terms Link */}
      <div className="text-center text-sm text-gray-600">
        By continuing, you accept our{' '}
        <Link href="#" className="text-primary-600 font-semibold">
          Parental Consent Agreement
        </Link>{' '}
        and{' '}
        <Link href="#" className="text-primary-600 font-semibold">
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
