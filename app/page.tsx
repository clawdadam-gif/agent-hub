import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-16">
          <div className="text-3xl font-bold text-white">
            Agent Hub
          </div>
          <div className="flex gap-6">
            <Link href="/browse" className="text-gray-300 hover:text-white transition">
              Browse
            </Link>
            <Link href="/creators" className="text-gray-300 hover:text-white transition">
              Creators
            </Link>
            <Link href="/login" className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
              Sign Up
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block px-4 py-2 bg-purple-600/30 border border-purple-500 rounded-full text-sm font-semibold mb-6">
            🚀 Coming Soon - Launching in 30 Days
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent">
            Sell AI Agents.<br />
            <span className="text-white">Keep 95%.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            The marketplace for AI agents, skills, and personas.
            List your products for <strong className="text-purple-400">$14.99</strong> (vs $20).
            Keep <strong className="text-green-400">95%</strong> of every sale.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="#notify"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/50"
            >
              Get Early Access →
            </Link>
            <Link
              href="#learn"
              className="px-8 py-4 bg-gray-800 border border-gray-700 rounded-lg font-bold text-lg hover:bg-gray-700 transition-colors"
            >
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur rounded-lg p-4 border border-gray-700">
              <div className="text-3xl font-bold text-purple-400">$14.99</div>
              <div className="text-sm text-gray-400">Listing Fee (vs $20)</div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur rounded-lg p-4 border border-gray-700">
              <div className="text-3xl font-bold text-green-400">95%</div>
              <div className="text-sm text-gray-400">Creator Earnings</div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur rounded-lg p-4 border border-gray-700">
              <div className="text-3xl font-bold text-blue-400">Weekly</div>
              <div className="text-sm text-gray-400">Payouts</div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <section id="learn" className="mt-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Why Creators Choose Agent Hub</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 rounded-xl p-8 border border-gray-700 hover:border-purple-500 transition-colors">
              <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Lower Fees</h3>
              <p className="text-gray-400">
                Pay <strong className="text-green-400">$14.99</strong> to list (save $5) and keep <strong className="text-green-400">95%</strong> of sales vs 80-90% on other platforms.
              </p>
            </div>

            <div className="bg-gray-900 rounded-xl p-8 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Weekly Payouts</h3>
              <p className="text-gray-400">
                Get paid <strong className="text-green-400">every week</strong> via Stripe. No waiting 30+ days like other platforms.
              </p>
            </div>

            <div className="bg-gray-900 rounded-xl p-8 border border-gray-700 hover:border-teal-500 transition-colors">
              <div className="w-16 h-16 bg-teal-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Better Tools</h3>
              <p className="text-gray-400">
                Analytics dashboard, email capture, price testing. Everything you need to sell more.
              </p>
            </div>
          </div>
        </section>

        {/* Email Signup */}
        <section id="notify" className="mt-20 max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Get Early Access</h2>
          <p className="text-xl text-gray-400 mb-8">
            Be the first to know when we launch. First 100 creators get <strong className="text-purple-400">FREE listing</strong>.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="your@email.com"
              className="px-6 py-4 bg-gray-800 border border-gray-700 rounded-lg text-white flex-1 max-w-md"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/50"
            >
              Notify Me
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </section>

        {/* Categories Preview */}
        <section className="mt-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">What You Can Sell</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">🏋️</div>
              <div className="text-white font-semibold">Fitness AI</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">📝</div>
              <div className="text-white font-semibold">Content Tools</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">💼</div>
              <div className="text-white font-semibold">Business Ops</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">🔬</div>
              <div className="text-white font-semibold">Research Agents</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">💻</div>
              <div className="text-white font-semibold">Coding Tools</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">📊</div>
              <div className="text-white font-semibold">Marketing AI</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">🎨</div>
              <div className="text-white font-semibold">Design Helpers</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <div className="text-white font-semibold">And More...</div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="mt-20 py-8 bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center text-gray-400">
          <p>&copy; 2026 Agent Hub. Sell AI Agents. Keep 95%.</p>
          <p className="text-sm mt-2">
            <Link href="/about" className="text-purple-400 hover:text-purple-300">About</Link> •
            <Link href="/creators" className="text-purple-400 hover:text-purple-300">Creators</Link> •
            <Link href="/support" className="text-purple-400 hover:text-purple-300">Support</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
