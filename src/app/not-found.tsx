"use client";
import Link from "next/link";
import { Home, Search, ArrowLeft, Cloud } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-custom min-h-screen bg-linear-to-b from-gray-50 to-white flex items-center justify-center px-4 py-5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative mb-8">
          <div className="text-[150px] lg:text-[200px] font-bold leading-none">
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              4
            </span>
            <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              0
            </span>
            <span className="bg-linear-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent">
              4
            </span>
          </div>

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's
            get you back on track!
          </p>

          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 max-w-md mx-auto">
            <p className="text-gray-600 mb-3 flex items-center justify-center gap-2">
              <Search className="w-5 h-5 text-blue-600" />
              You might be looking for:
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Home
              </Link>
              <Link
                href="/features"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Features
              </Link>
              <Link
                href="/pricing"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Pricing
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Support
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
            >
              <Cloud className="w-5 h-5" />
              Contact Support
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>

          {/* Fun Fact */}
          <div className="mt-12 p-4 bg-blue-50 rounded-lg max-w-md mx-auto">
            <p className="text-sm text-gray-600">
              💡 Did you know? Our 99.9% uptime guarantee means this page is the
              only thing you'll never find on our servers!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
