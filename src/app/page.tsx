import type { Metadata } from "next";
import HomePageContent from "./home-page-content";
import { getSiteUrl } from "@/lib/seo";

export const revalidate = 60;

const title = "Gracious University | Programmes and Admissions";
const description =
  "Explore Gracious University programmes, admissions information, campus news, and the official Online Blackboard.";
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Gracious University",
    url: siteUrl,
    images: [new URL("/og-image", siteUrl)],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [new URL("/og-image", siteUrl)],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: "Gracious University",
  alternateName: "GRHIEX",
  description,
  url: siteUrl.toString(),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <HomePageContent />
    </>
  );
}
