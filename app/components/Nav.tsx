import Link from "next/link";

export default function Nav() {
  return (
    <nav className="w-full border-b border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1">
          <span className="text-xl font-bold text-indigo-600">Pulse</span>
          <span className="text-xl font-semibold text-gray-800">Analytics</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/features" className="hover:text-gray-900 transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-gray-900 transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-gray-900 transition-colors">About</Link>
          <Link href="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Log in
          </Link>
          <Link
            href="#"
            className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Start free trial
          </Link>
        </div>
      </div>
    </nav>
  );
}