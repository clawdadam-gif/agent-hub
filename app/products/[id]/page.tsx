import Link from 'next/link';

export default function ProductPage() {
  const product = {
    id: 1,
    title: "Felix - AI Entrepreneur",
    category: "Executive",
    price: 99,
    creator: "Felix Craft",
    creatorAvatar: "👨‍💻",
    description: "Your AI Entrepreneur — ships products, manages code, handles comms, remembers everything",
    fullDescription: `Felix is your AI-powered entrepreneur persona that handles:

✅ Product shipping and launches
✅ Code management and debugging
✅ Customer communications
✅ Long-term memory and context
✅ Business operations automation

Perfect for: Indie hackers, solopreneurs, and small business owners who want an AI co-founder.`,
    features: [
      "Product launch automation",
      "Code management",
      "Customer support",
      "Business analytics",
      "Long-term memory",
      "Task prioritization"
    ],
    rating: 4.9,
    reviews: 47,
    sales: 156,
    image: "🤖",
    screenshots: ["📊", "💻", "📧"],
    version: "1.2.0",
    lastUpdated: "2026-02-15"
  };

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
            <Link href="/creators" className="text-gray-300 hover:text-white transition">
              Creators
            </Link>
            <Link href="/login" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-400">
          <Link href="/browse" className="hover:text-white">Browse</Link>
          <span className="mx-2">→</span>
          <span className="text-white">{product.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Image & Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="bg-gray-800 rounded-xl p-12 border border-gray-700 mb-6 flex items-center justify-center">
              <div className="text-9xl">{product.image}</div>
            </div>

            {/* Screenshots */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {product.screenshots.map((shot, i) => (
                <div key={i} className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex items-center justify-center text-4xl">
                  {shot}
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About This Product</h2>
              <p className="text-gray-300 text-lg mb-6">{product.fullDescription}</p>

              <h3 className="text-xl font-bold mb-4">Features</h3>
              <ul className="grid md:grid-cols-2 gap-3">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-green-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Reviews ({product.reviews})</h2>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-500">2 days ago</span>
                    </div>
                    <p className="text-gray-300">
                      This is exactly what I needed for my solo business. Felix handles all the routine tasks so I can focus on growth.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Purchase Card */}
          <div>
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 sticky top-6">
              {/* Category */}
              <div className="text-sm text-purple-400 font-semibold mb-2">
                {product.category}
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

              {/* Creator */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-700">
                <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-xl">
                  {product.creatorAvatar}
                </div>
                <div>
                  <div className="text-sm text-gray-400">Created by</div>
                  <div className="font-semibold">{product.creator}</div>
                </div>
              </div>

              {/* Price */}
              <div className="text-4xl font-bold mb-4">${product.price}</div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6 text-gray-400">
                <div className="flex text-yellow-400 text-lg">★★★★★</div>
                <span>{product.rating} ({product.reviews} reviews)</span>
              </div>

              {/* Stats */}
              <div className="flex gap-4 mb-6 text-sm text-gray-400">
                <div>{product.sales} sales</div>
                <div>•</div>
                <div>v{product.version}</div>
                <div>•</div>
                <div>Updated {product.lastUpdated}</div>
              </div>

              {/* Buy Button */}
              <button className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/50 mb-4">
                Buy Now — ${product.price}
              </button>

              {/* Secondary Info */}
              <div className="space-y-2 text-sm text-gray-400 mb-6">
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>Instant download after purchase</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>Free updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>Creator support included</span>
                </div>
              </div>

              {/* Tags */}
              <div className="pt-6 border-t border-gray-700">
                <div className="text-sm text-gray-400 mb-2">Tags</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-sm">entrepreneur</span>
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-sm">automation</span>
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-sm">business</span>
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-sm">ai</span>
                </div>
              </div>
            </div>
          </div>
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
