import type { Metadata } from "next";
import './globals.css'
import Navbar from '@/components/Navbar';
import TokenRefreshLoader from '@/components/TokenRefreshLoader';

export const metadata: Metadata = {
  title: "Product App",
  description: "Minimal product listing app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-text-primary">
        <TokenRefreshLoader />
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
