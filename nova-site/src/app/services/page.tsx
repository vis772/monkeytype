import type { Metadata } from "next";
import { ServicesHero } from "@/components/ServicesHero";
import { ServiceSection } from "@/components/ServiceSection";
import { CtaBanner } from "@/components/CtaBanner";
import { servicesDetails, servicesHeroData } from "@/data/services";
import { footerCtaData } from "@/data/home";

export const metadata: Metadata = {
  title: "Our Services - Nova Agency | Digital Marketing & Web Solutions",
  description:
    "Explore our comprehensive digital services: Social Media Management, Website Creation, Google & Meta Ads, AI Agents & Automations, and Branding & Logo Design.",
  openGraph: {
    title: "Our Services - Nova Agency",
    description:
      "Explore our comprehensive digital services: Social Media Management, Website Creation, Google & Meta Ads, AI Agents & Automations, and Branding & Logo Design.",
    type: "website",
    url: "https://novaagency.com/services",
    images: [
      {
        url: "/og-image-services.jpg",
        width: 1200,
        height: 630,
        alt: "Nova Agency Services",
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero
        title={servicesHeroData.title}
        description={servicesHeroData.description}
      />
      {servicesDetails.map((service, index) => (
        <ServiceSection key={service.id} service={service} index={index} />
      ))}
      <CtaBanner data={footerCtaData} />
    </main>
  );
}
