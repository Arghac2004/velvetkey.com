import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8 bg-slate-50">
      <h1 className="text-6xl font-extrabold text-velvet-800 mb-2">404</h1>
      <h2 className="text-2xl font-bold text-slate-800 mb-3">Page Not Found</h2>
      <p className="text-slate-500 mb-6 max-w-sm">
        The page you are looking for does not exist on VelvetKey.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white font-semibold rounded-full shadow transition"
      >
        Back to Home
      </Link>
    </div>
  )
}
