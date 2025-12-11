import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { StatsRow } from "@/components/StatsRow";
import { ServicesOverview } from "@/components/ServicesOverview";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ClientLogoWall } from "@/components/ClientLogoWall";
import { TestimonialsGrid } from "@/components/TestimonialsGrid";
import { CtaBanner } from "@/components/CtaBanner";
import {
  heroData,
  stats,
  services,
  processSteps,
  clientLogos,
  testimonials,
  footerCtaData,
} from "@/data/home";

export const metadata: Metadata = {
  title: "Nova Agency - Digital Marketing & Web Solutions | Home",
  description:
    "Transform your digital presence with expert social media management, website creation, paid ads, AI automation, and branding services. Partner with Nova Agency today.",
  openGraph: {
    title: "Nova Agency - Digital Marketing & Web Solutions",
    description:
      "Transform your digital presence with expert social media management, website creation, paid ads, AI automation, and branding services.",
    type: "website",
    url: "https://novaagency.com",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nova Agency - Digital Marketing & Web Solutions",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <main>
      <Hero data={heroData} />
      <StatsRow stats={stats} />
      <ServicesOverview services={services} />
      <ProcessTimeline steps={processSteps} />
      <ClientLogoWall logos={clientLogos} />
      <TestimonialsGrid testimonials={testimonials} />
      <CtaBanner data={footerCtaData} />
    </main>
  );
}
