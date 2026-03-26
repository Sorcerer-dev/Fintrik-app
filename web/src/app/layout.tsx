import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Fintrik — Smart Wealth, Smarter Moves",
  description:
    "AI-native wealth assistant that senses, categorizes, and optimizes your finances in real-time using agentic workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col" style={{ background: "#0a0e1a" }}>
        {children}
      </body>
    </html>
  );
}
