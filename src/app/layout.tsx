import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Alegreya } from "next/font/google";
import "./globals.css";

const alegreya = Alegreya({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sabbath-study-companion.vercel.app"),
  title: "Sabbath Study Companion",
  description:
    "AI-powered Sabbath School reflection tool grounded in Seventh-day Adventist theology.",
  applicationName: "Sabbath Study Companion",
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
    siteName: "Sabbath Study Companion",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabbath Study Companion",
    description:
      "AI-powered Sabbath School reflection tool grounded in Seventh-day Adventist theology.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${alegreya.className} bg-slate-950 antialiased`}>
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
