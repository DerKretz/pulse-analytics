import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-1">
          <span className="text-lg font-bold text-indigo-600">Pulse</span>
          <span className="text-lg font-semibold text-gray-800">Analytics</span>
        </div>

        <div className="flex items-center gap-8 text-sm font-medium text-gray-500">
          <Link href="/features" className="hover:text-gray-900 transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-gray-900 transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-gray-900 transition-colors">About</Link>
          <Link href="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
        </div>

        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Pulse Analytics. All rights reserved.
        </p>
      </div>
    </footer>
  );
}