import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova Agency - Digital Marketing & Web Solutions",
  description:
    "Transform your digital presence with expert social media management, website creation, paid ads, AI automation, and branding services.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://novaagency.com",
    siteName: "Nova Agency",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
