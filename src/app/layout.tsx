import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InterviewAI - AI-Powered Interview Preparation Platform",
  description: "Ace your next interview with AI-powered mock interviews, real-time feedback, and personalized coaching. Practice with 10,000+ questions for top tech companies.",
  keywords: "interview preparation, mock interview, AI interview, tech interview, behavioral interview, system design, coding interview, FAANG",
  authors: [{ name: "InterviewAI" }],
  openGraph: {
    title: "InterviewAI - Ace Your Next Interview",
    description: "AI-powered interview preparation platform with mock interviews, real-time feedback, and analytics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
