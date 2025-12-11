export interface HeroData {
  tagline: string;
  subtext: string;
  ctaPrimary: {
    text: string;
    href: string;
  };
  ctaSecondary: {
    text: string;
    href: string;
  };
}

export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ClientLogo {
  name: string;
  src: string;
  alt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  image?: string;
}

export interface CtaBannerData {
  title: string;
  description: string;
  ctaPrimary: {
    text: string;
    href: string;
  };
  ctaSecondary?: {
    text: string;
    href: string;
  };
}

export const heroData: HeroData = {
  tagline: "Elevate Your Digital Presence",
  subtext:
    "Partner with Nova Agency to transform your brand through cutting-edge digital marketing, stunning web experiences, and intelligent automation solutions.",
  ctaPrimary: {
    text: "Book a Call",
    href: "/contact",
  },
  ctaSecondary: {
    text: "See Our Work",
    href: "/work",
  },
};

export const stats: Stat[] = [
  {
    value: "500+",
    label: "Projects Delivered",
  },
  {
    value: "98%",
    label: "Client Satisfaction",
  },
  {
    value: "250+",
    label: "Happy Clients",
  },
  {
    value: "5+ Years",
    label: "Industry Experience",
  },
];

export const services: Service[] = [
  {
    id: "social-media",
    icon: "📱",
    title: "Social Media Management",
    description:
      "Build and engage your audience with data-driven social media strategies across all major platforms.",
    href: "/services#social-media",
  },
  {
    id: "website",
    icon: "🌐",
    title: "Website Creation",
    description:
      "Custom-built websites that combine stunning design with seamless functionality and optimal performance.",
    href: "/services#website",
  },
  {
    id: "ads",
    icon: "🎯",
    title: "Google & Meta Ads",
    description:
      "Maximize ROI with expertly managed paid advertising campaigns across Google and Meta platforms.",
    href: "/services#ads",
  },
  {
    id: "ai",
    icon: "🤖",
    title: "AI Agents & Automations",
    description:
      "Streamline operations and boost efficiency with intelligent AI-powered automation solutions.",
    href: "/services#ai",
  },
  {
    id: "branding",
    icon: "🎨",
    title: "Branding & Logo Design",
    description:
      "Create a memorable brand identity with professional logo design and comprehensive brand guidelines.",
    href: "/services#branding",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery",
    description:
      "We dive deep into understanding your business goals, target audience, and competitive landscape.",
  },
  {
    step: 2,
    title: "Strategy",
    description:
      "Our team develops a customized roadmap tailored to your unique needs and objectives.",
  },
  {
    step: 3,
    title: "Execution",
    description:
      "We bring your vision to life with expert implementation and attention to every detail.",
  },
  {
    step: 4,
    title: "Optimization",
    description:
      "Continuous monitoring and refinement ensure maximum performance and ROI.",
  },
];

export const clientLogos: ClientLogo[] = [
  {
    name: "TechCorp",
    src: "/logos/techcorp.svg",
    alt: "TechCorp logo",
  },
  {
    name: "GrowthHub",
    src: "/logos/growthhub.svg",
    alt: "GrowthHub logo",
  },
  {
    name: "Innovate Co",
    src: "/logos/innovate.svg",
    alt: "Innovate Co logo",
  },
  {
    name: "Digital Wave",
    src: "/logos/digitalwave.svg",
    alt: "Digital Wave logo",
  },
  {
    name: "Future Labs",
    src: "/logos/futurelabs.svg",
    alt: "Future Labs logo",
  },
  {
    name: "BrandWorks",
    src: "/logos/brandworks.svg",
    alt: "BrandWorks logo",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Nova Agency transformed our digital presence completely. Their social media strategy increased our engagement by 300% in just three months.",
    author: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechCorp",
  },
  {
    id: "2",
    quote:
      "The website they built for us is not only beautiful but also converts like crazy. Our lead generation has doubled since launch.",
    author: "Michael Chen",
    role: "CEO",
    company: "GrowthHub",
  },
  {
    id: "3",
    quote:
      "Working with Nova on our Google Ads campaigns has been game-changing. Our ROI improved by 250% while reducing our cost per acquisition.",
    author: "Emily Rodriguez",
    role: "Growth Manager",
    company: "Innovate Co",
  },
  {
    id: "4",
    quote:
      "The AI automation solutions they implemented saved us 20 hours per week and eliminated manual errors completely. Incredible value.",
    author: "David Park",
    role: "Operations Director",
    company: "Digital Wave",
  },
  {
    id: "5",
    quote:
      "Nova's branding work gave us a professional identity that stands out. Their attention to detail and creative vision exceeded our expectations.",
    author: "Jessica Williams",
    role: "Founder",
    company: "Future Labs",
  },
  {
    id: "6",
    quote:
      "Their Meta Ads expertise helped us scale from $10k to $100k monthly revenue. The team is responsive, data-driven, and results-focused.",
    author: "Robert Taylor",
    role: "CMO",
    company: "BrandWorks",
  },
];

export const footerCtaData: CtaBannerData = {
  title: "Ready to Elevate Your Brand?",
  description:
    "Let's discuss how Nova Agency can help you achieve your digital marketing goals and drive real business results.",
  ctaPrimary: {
    text: "Schedule a Consultation",
    href: "/contact",
  },
  ctaSecondary: {
    text: "View Our Services",
    href: "/services",
  },
};
