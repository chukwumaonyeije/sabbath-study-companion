import type { Metadata } from "next";
import { Alegreya } from "next/font/google";
import "./globals.css";

const alegreya = Alegreya({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sabbath Study Companion",
  description:
    "AI-powered Sabbath School reflection tool grounded in Seventh-day Adventist theology.",
  keywords: [
    "Sabbath School",
    "SDA",
    "Bible study",
    "Seventh-day Adventist",
    "reflection",
  ],
  authors: [{ name: "Sabbath Study Companion" }],
  openGraph: {
    title: "Sabbath Study Companion",
    description:
      "Summaries, spiritual insights, Bible references, and practical applications for Sabbath School reflections.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${alegreya.className} bg-slate-950 antialiased`}>
        {children}
      </body>
    </html>
  );
}
