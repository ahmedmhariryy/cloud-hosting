"use client";
import Link from "next/link";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div
      className="flex items-center justify-center bg-slate-900 text-white px-4"
      style={{ height: `calc(100vh - 84px)` }}
    >
      <div className="text-center max-w-md w-full">
        <h1 className="text-3xl font-bold mb-3">Something went wrong!</h1>

        <p className="text-red-400 mb-4">{error?.message}</p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="px-5 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700"
          >
            Try Again
          </button>

          <Link
            href="/"
            className="px-5 py-2 border border-indigo-500 rounded-lg"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
