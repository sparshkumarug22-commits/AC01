import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center text-center px-4">
      <p className="text-[120px] font-black leading-none text-white/[0.04] tracking-[-0.05em] select-none">404</p>
      <h1 className="text-2xl font-black -mt-8 mb-3">Page not found</h1>
      <p className="text-sm text-white/40 mb-8 max-w-xs">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-orange-500 text-white px-7 py-3 rounded-full text-sm font-semibold hover:shadow-[0_8px_24px_rgba(245,80,10,0.35)] transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
}
