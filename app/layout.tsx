import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MappaBack - Gestione Comuni",
  description: "Sistema di gestione geografica dei comuni italiani e assegnazione a utenti",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="fixed top-0 left-0 right-0 h-12 bg-white/90 backdrop-blur-sm border-b border-gray-200 z-[9997] flex items-center px-4 gap-6">
          <span className="font-bold text-gray-900 text-sm">MappaBack</span>
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            Mappa
          </Link>
          <Link
            href="/operatori"
            className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            Operatori
          </Link>
        </nav>
        <div className="pt-12 flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
