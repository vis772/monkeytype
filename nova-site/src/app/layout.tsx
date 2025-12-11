import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { StickyHeader } from "@/components/StickyHeader";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Monkeytype Nova | Modern Typing Experience",
  description:
    "Experience the next generation of typing practice with Monkeytype Nova. Fast, accurate, and beautiful typing tests designed for enthusiasts.",
  keywords: [
    "typing test",
    "typing speed",
    "wpm test",
    "typing practice",
    "monkeytype",
  ],
  authors: [{ name: "Monkeytype Team" }],
  creator: "Monkeytype",
  publisher: "Monkeytype",
  metadataBase: new URL(
    process.env["SITE_URL"] ?? "https://monkeytype-nova.com"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Monkeytype Nova",
    title: "Monkeytype Nova | Modern Typing Experience",
    description:
      "Experience the next generation of typing practice with Monkeytype Nova. Fast, accurate, and beautiful typing tests.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Monkeytype Nova",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Monkeytype Nova | Modern Typing Experience",
    description:
      "Experience the next generation of typing practice with Monkeytype Nova.",
    images: ["/og-image.svg"],
    creator: "@monkeytype",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Monkeytype Nova",
    description:
      "Modern typing experience for enthusiasts and professionals.",
    url: process.env["SITE_URL"] ?? "https://monkeytype-nova.com",
    logo: `${process.env["SITE_URL"] ?? "https://monkeytype-nova.com"}/logo.svg`,
    sameAs: [
      "https://github.com/monkeytype",
      "https://twitter.com/monkeytype",
      "https://discord.gg/monkeytype",
    ],
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <StickyHeader />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
