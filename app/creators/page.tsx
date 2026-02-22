import Link from 'next/link';

export default function CreatorsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Agent Hub
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-300 hover:text-white transition">
              Home
            </Link>
            <Link href="/browse" className="text-gray-300 hover:text-white transition">
              Browse
            </Link>
            <Link href="/creators" className="text-purple-400">
              Creators
            </Link>
            <Link href="/login" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Sell Your AI Agents
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
          List your AI personas, skills, and tools. Keep <strong className="text-green-400">95%</strong> of every sale.
          Get paid <strong className="text-green-400">weekly</strong>.
        </p>

        {/* Pricing Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-b from-purple-900/50 to-blue-900/50 rounded-xl p-8 border border-purple-500 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-sm font-semibold">
              Most Popular
            </div>
            <h2 className="text-2xl font-bold mb-2">Creator Listing</h2>
            <div className="text-5xl font-bold mb-4">$14.99<span className="text-lg text-gray-400">/product</span></div>
            <p className="text-sm text-purple-300 mb-6">One-time listing fee + 5% commission</p>

            <ul className="space-y-3 mb-8 text-left max-w-md mx-auto">
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>List unlimited products</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Keep 95% of every sale</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Weekly payouts via Stripe</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Analytics dashboard</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Marketing tools included</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Creator support & community</span>
              </li>
            </ul>

            <button className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/50">
              Become a Creator →
            </button>
          </div>
        </div>

        {/* Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Why Agent Hub?</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4 text-green-400">Agent Hub</h3>
              <ul className="space-y-2 text-gray-300">
                <li>✓ $14.99 listing fee</li>
                <li>✓ 5% commission</li>
                <li>✓ Weekly payouts</li>
                <li>✓ Analytics dashboard</li>
                <li>✓ Marketing tools</li>
                <li>✓ Creator support</li>
              </ul>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4 text-red-400">Others</h3>
              <ul className="space-y-2 text-gray-300">
                <li>✗ $20 listing fee</li>
                <li>✗ 10-20% commission</li>
                <li>✗ Monthly payouts</li>
                <li>✗ Basic analytics</li>
                <li>✗ No marketing tools</li>
                <li>✗ Limited support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Start Selling in 3 Steps</h2>

          <div className="space-y-6">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 text-xl font-bold">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Sign Up as Creator</h3>
                <p className="text-gray-400">
                  Create your account in seconds. Connect your Stripe account for payouts.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-xl font-bold">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">List Your Products</h3>
                <p className="text-gray-400">
                  Upload your AI agents, skills, or tools. Add descriptions, pricing, and screenshots.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0 text-xl font-bold">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Start Earning</h3>
                <p className="text-gray-400">
                  Buyers purchase your products. You keep 95%. Get paid weekly via Stripe.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto text-left">
          <h2 className="text-3xl font-bold mb-8 text-center">Creator FAQ</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">What can I sell?</h3>
              <p className="text-gray-400">
                AI personas, agents, skills, tools, templates, integrations — anything that helps others automate with AI.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">How do payouts work?</h3>
              <p className="text-gray-400">
                We pay out weekly via Stripe Connect. Once your balance reaches $50+, you'll receive automatic transfers every Friday.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">What files can I upload?</h3>
              <p className="text-gray-400">
                ZIP archives (code), PDFs (guides), videos (tutorials), and more. Files are securely delivered to buyers after purchase.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">Can I update my products?</h3>
              <p className="text-gray-400">
                Yes! You can update your products anytime. Buyers get automatic access to the latest version.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl border border-purple-500">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Selling?</h2>
          <p className="text-xl text-gray-300 mb-8">
            First 100 creators get <strong className="text-green-400">FREE listing</strong> ($14.99 value).
          </p>
          <button className="px-8 py-4 bg-white text-gray-900 rounded-lg font-bold text-lg hover:scale-105 transition-transform">
            Become a Creator Now →
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 py-8 bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center text-gray-400">
          <p>&copy; 2026 Agent Hub. Sell AI Agents. Keep 95%.</p>
        </div>
      </footer>
    </div>
  );
}
