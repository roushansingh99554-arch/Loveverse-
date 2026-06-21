// app/p/[slug]/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[#0B0B14] text-white">
      <div className="text-5xl mb-4">💔</div>
      <h1 className="font-semibold text-2xl mb-2">This page doesn&apos;t exist</h1>
      <p className="text-white/60 mb-8 max-w-sm">
        The link might be broken, or the page may have been removed.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full font-semibold"
        style={{ background: 'linear-gradient(120deg, #FF6B9D, #7C5CFC)' }}
      >
        Create your own page
      </Link>
    </div>
  );
}
