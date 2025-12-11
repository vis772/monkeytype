export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  image?: string;
  imageAlt?: string;
}

export const servicesDetails: ServiceDetail[] = [
  {
    id: "social-media",
    title: "Social Media Management",
    description:
      "Build a powerful social media presence that connects with your audience and drives meaningful engagement. Our comprehensive approach combines strategy, content creation, and community management to grow your brand across all major platforms.",
    benefits: [
      "Increased brand awareness and visibility",
      "Higher engagement rates and follower growth",
      "Consistent posting schedule and brand voice",
      "Data-driven strategy optimization",
      "Community building and customer relationships",
      "Crisis management and reputation monitoring",
    ],
    deliverables: [
      "Custom social media strategy",
      "Daily content creation and posting",
      "Platform management (Instagram, Facebook, Twitter, LinkedIn, TikTok)",
      "Monthly analytics reports",
      "Community engagement and response management",
      "Hashtag research and optimization",
      "Competitor analysis and benchmarking",
    ],
    image: "/images/social-media.jpg",
    imageAlt: "Social media management dashboard showing engagement metrics",
  },
  {
    id: "website",
    title: "Website Creation",
    description:
      "Your website is your digital storefront. We create fast, secure, and conversion-optimized websites that not only look stunning but also deliver exceptional user experiences. From simple landing pages to complex web applications, we've got you covered.",
    benefits: [
      "Professional, modern design that reflects your brand",
      "Mobile-responsive and cross-browser compatible",
      "Fast loading speeds and optimal performance",
      "SEO-optimized structure and content",
      "Secure hosting and regular maintenance",
      "Easy content management system integration",
    ],
    deliverables: [
      "Custom website design and development",
      "Responsive mobile-first layouts",
      "Content management system setup",
      "SEO foundation and optimization",
      "SSL certificate and security setup",
      "Contact forms and lead capture",
      "Google Analytics integration",
      "Training and documentation",
      "30 days of post-launch support",
    ],
    image: "/images/website.jpg",
    imageAlt: "Modern responsive website design on multiple devices",
  },
  {
    id: "ads",
    title: "Google & Meta Ads",
    description:
      "Drive qualified traffic and conversions with expertly managed paid advertising campaigns. Our data-driven approach to Google Ads and Meta (Facebook/Instagram) advertising ensures every dollar spent delivers maximum return on investment.",
    benefits: [
      "Increased qualified leads and sales",
      "Lower cost per acquisition",
      "Better targeting and audience reach",
      "Improved ad performance and ROI",
      "Detailed tracking and attribution",
      "A/B testing and continuous optimization",
    ],
    deliverables: [
      "Comprehensive campaign strategy",
      "Audience research and targeting setup",
      "Ad creative design and copywriting",
      "Conversion tracking implementation",
      "Daily campaign monitoring and optimization",
      "Weekly performance reports",
      "Monthly strategy review calls",
      "Landing page optimization recommendations",
    ],
    image: "/images/ads.jpg",
    imageAlt: "Digital advertising campaign performance dashboard",
  },
  {
    id: "ai",
    title: "AI Agents & Automations",
    description:
      "Leverage the power of artificial intelligence to streamline your operations, reduce costs, and scale your business. From chatbots to workflow automation, we implement intelligent solutions that work 24/7 to grow your business.",
    benefits: [
      "Significant time and cost savings",
      "Improved accuracy and consistency",
      "24/7 automated customer support",
      "Faster response times and processing",
      "Scalable operations without additional headcount",
      "Enhanced data analysis and insights",
    ],
    deliverables: [
      "Custom AI agent development",
      "Process automation implementation",
      "Chatbot design and training",
      "Workflow optimization",
      "API integrations",
      "Data pipeline setup",
      "Performance monitoring dashboard",
      "Documentation and training",
      "Ongoing maintenance and updates",
    ],
    image: "/images/ai.jpg",
    imageAlt: "AI automation workflow diagram",
  },
  {
    id: "branding",
    title: "Branding & Logo Design",
    description:
      "Create a memorable brand identity that resonates with your target audience and sets you apart from competitors. Our comprehensive branding services include logo design, brand guidelines, and complete visual identity systems.",
    benefits: [
      "Professional and memorable brand identity",
      "Increased brand recognition and recall",
      "Consistent visual presence across all channels",
      "Enhanced credibility and trust",
      "Clear differentiation from competitors",
      "Scalable brand assets for all applications",
    ],
    deliverables: [
      "Custom logo design (3 concepts, unlimited revisions)",
      "Complete brand guidelines document",
      "Color palette and typography system",
      "Business card and stationery design",
      "Social media branding kit",
      "Logo files in all formats (SVG, PNG, PDF, etc.)",
      "Brand usage guidelines",
      "Marketing collateral templates",
    ],
    image: "/images/branding.jpg",
    imageAlt: "Brand identity design showcase with logo variations",
  },
];

export const servicesHeroData = {
  title: "Our Services",
  description:
    "Comprehensive digital solutions to help your business thrive online. From social media to AI automation, we provide the expertise you need to succeed.",
};
