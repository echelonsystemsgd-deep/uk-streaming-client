import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | ChitramTV UK",
  description:
    "The page you requested could not be found. Return to the ChitramTV UK homepage or browse our live Indian TV channel directory.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-gray-200 shadow-sm">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-[#dd0e1c] font-black text-2xl">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2c3640]">
          Page Not Found
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved. Explore our 500+ live channel guide or return to our homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[#dd0e1c] hover:bg-[#b80b16] text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
          >
            Go to Homepage
          </Link>
          <Link
            href="/channels"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-bold rounded-lg transition-colors"
          >
            View Channels
          </Link>
        </div>
      </div>
    </div>
  );
}

