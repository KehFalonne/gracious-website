import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Gracious University | Official Website",
    template: "%s | Gracious University",
  },
  description:
    "Explore programmes, admissions information, campus news, and the official Online Blackboard for Gracious University.",
  applicationName: "Gracious University",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_NG",
    description:
      "Explore programmes, admissions information, campus news, and the official Online Blackboard for Gracious University.",
    siteName: "Gracious University",
    images: [new URL("/og-image", siteUrl)],
  },
  twitter: { card: "summary_large_image", images: [new URL("/og-image", siteUrl)] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
