import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CS OKR Tracker",
  description: "OKR visibility and progress tracking for Customer Success teams",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <a href="/" className="text-base font-semibold text-gray-900">
              CS OKR Tracker
            </a>
            <nav className="flex items-center gap-6 text-sm text-gray-600">
              <a href="/dashboard" className="hover:text-gray-900">
                My OKRs
              </a>
              <a href="/manager" className="hover:text-gray-900">
                Team Dashboard
              </a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
