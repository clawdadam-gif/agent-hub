import Link from 'next/link';

export default function BrowsePage() {
  const sampleProducts = [
    {
      id: 1,
      title: "Felix - AI Entrepreneur",
      category: "Executive",
      price: 99,
      creator: "Felix Craft",
      description: "Your AI Entrepreneur — ships products, manages code, handles comms",
      image: "🤖",
      rating: 4.9,
      sales: 156
    },
    {
      id: 2,
      title: "Teagan - Content Marketing AI",
      category: "Content",
      price: 49,
      creator: "Felix Craft",
      description: "Content marketing AI with multi-agent writing pipeline",
      image: "✍️",
      rating: 4.8,
      sales: 89
    },
    {
      id: 3,
      title: "Programmatic SEO Engine",
      category: "Marketing",
      price: 19,
      creator: "Stan Shipper",
      description: "Ship hundreds of SEO-optimized pages from a single data source",
      image: "📈",
      rating: 4.7,
      sales: 234
    },
    {
      id: 4,
      title: "X/Twitter Agent",
      category: "Content",
      price: 9,
      creator: "Felix Craft",
      description: "Your AI runs its own Twitter account — posting, replying, and engaging",
      image: "🐦",
      rating: 4.6,
      sales: 312
    },
    {
      id: 5,
      title: "YouTube Research Tool",
      category: "Research",
      price: 0,
      creator: "Scheemunai",
      description: "Complete YouTube toolkit — transcripts, search, channels, playlists",
      image: "📺",
      rating: 4.9,
      sales: 567
    },
    {
      id: 6,
      title: "Coding Agent Loops",
      category: "Engineering",
      price: 0,
      creator: "Felix Craft",
      description: "Run persistent, self-healing AI coding sessions with tmux",
      image: "💻",
      rating: 4.8,
      sales: 445
    }
  ];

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
            <Link href="/browse" className="text-purple-400">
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
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Browse AI Agents</h1>
          <p className="text-gray-400 text-lg">
            Discover AI personas, skills, and tools to supercharge your workflow
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-4">
          <button className="px-4 py-2 bg-purple-600 rounded-lg">All</button>
          <button className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">Engineering</button>
          <button className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">Marketing</button>
          <button className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">Content</button>
          <button className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">Research</button>
          <button className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">Executive</button>
        </div>

        {/* Stats */}
        <div className="mb-8 text-gray-400">
          298 results • Sort by: Most Popular
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-colors block"
            >
              {/* Icon */}
              <div className="text-6xl mb-4">{product.image}</div>

              {/* Title & Category */}
              <div className="mb-2">
                <span className="text-xs text-purple-400 font-semibold">
                  {product.category}
                </span>
                <h2 className="text-xl font-bold text-white">{product.title}</h2>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {product.description}
              </p>

              {/* Creator */}
              <div className="text-xs text-gray-500 mb-4">
                by {product.creator}
              </div>

              {/* Price & Badge */}
              <div className="flex justify-between items-center">
                <div className="text-2xl font-bold text-white">
                  {product.price === 0 ? (
                    <span className="text-green-400">FREE</span>
                  ) : (
                    `$${product.price}`
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  ⭐ {product.rating} • {product.sales} sales
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="px-8 py-4 bg-gray-800 border border-gray-700 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
            Load more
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
