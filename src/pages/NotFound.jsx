import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-20">
      <h1 className="font-display text-5xl text-ink-900 mb-3">404</h1>
      <p className="text-ink-700/70 mb-6">The page you're looking for doesn't exist.</p>
      <Link to="/" className="rounded-full px-6 py-3 bg-gold-500 text-ink-950 font-semibold">Back to Home</Link>
    </div>
  );
}
