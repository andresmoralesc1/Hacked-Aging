import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md text-center">
        <p className="text-7xl font-extrabold text-emerald-500 mb-2">404</p>
        <h1 className="text-3xl font-bold text-foreground mb-3">Page not found</h1>
        <p className="text-muted-foreground mb-8">
          The longevity protocol you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition"
          >
            <Home className="h-4 w-4" /> Home
          </Link>
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border hover:bg-muted transition"
          >
            <Search className="h-4 w-4" /> Take Assessment
          </Link>
        </div>
      </div>
    </div>
  );
}