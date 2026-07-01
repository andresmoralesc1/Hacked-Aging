"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center px-4 bg-background text-foreground">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-bold mb-3">Critical error</h1>
          <p className="text-muted-foreground mb-6">
            The application failed to load. Please refresh the page.
          </p>
          <button
            onClick={reset}
            className="px-5 py-2.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition"
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}