export const siteConfig = {
  name: "GlobalPulse Technology",
  shortName: "GlobalPulse",
  tagline: "Smarter Technology. A Stronger Tomorrow.",
  description:
    "GlobalPulse Technology is an independent software development and technology solutions company building web applications, mobile apps, custom software, and AI-powered financial intelligence platforms.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://globalpulsetechnology.com",
  copyright: "© 2026 GlobalPulse Technology. All rights reserved.",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ],
  // Official contact channels — set via environment variables when ready for production.
  // Kept intentionally unpopulated unless configured so no invented details are displayed.
  contactChannels: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL || "",
    linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || "",
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    xUrl: process.env.NEXT_PUBLIC_X_URL || "",
  },
} as const;

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: "Globe" | "Smartphone" | "Cpu" | "LineChart";
  capabilities: string[];
  deliverables: string[];
}

export const servicesData: ServiceCategory[] = [
  {
    id: "web-development",
    title: "Web Development",
    subtitle: "High-performance digital presence & web platforms",
    description:
      "We engineer fast, accessible, and scalable web experiences—from refined corporate websites to full-stack custom web applications.",
    iconName: "Globe",
    capabilities: [
      "Business websites",
      "Corporate websites",
      "E-commerce platforms",
      "Custom web applications",
    ],
    deliverables: [
      "Responsive mobile-first architecture",
      "Technical SEO & Core Web Vitals optimization",
      "Secure server-side APIs & database integration",
    ],
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    subtitle: "Focused, reliable mobile software for everyday utility",
    description:
      "We design and build Android, productivity, and utility applications engineered for speed, clarity, and dependable offline-ready performance.",
    iconName: "Smartphone",
    capabilities: [
      "Android applications",
      "Productivity applications",
      "Utility applications",
    ],
    deliverables: [
      "Clean, intuitive mobile UI/UX",
      "Efficient device resource & battery usage",
      "Structured local storage & cloud sync readiness",
    ],
  },
  {
    id: "software-development",
    title: "Software Development",
    subtitle: "Tailored systems built around real operational workflows",
    description:
      "From bespoke internal tools to multi-tenant SaaS platforms, we architect maintainable software that simplifies complex operations.",
    iconName: "Cpu",
    capabilities: [
      "Custom software",
      "Business management systems",
      "Desktop applications",
      "SaaS platforms",
    ],
    deliverables: [
      "Modular, documented codebase architecture",
      "Role-based access control & data validation",
      "Automated testing & deployment pipelines",
    ],
  },
  {
    id: "financial-technology",
    title: "Financial Technology",
    subtitle: "Intelligent analytics & data-driven financial tools",
    description:
      "We build modern financial intelligence platforms, market analysis tools, and real-time dashboards that turn complex data into actionable clarity.",
    iconName: "LineChart",
    capabilities: [
      "Financial intelligence platforms",
      "Market analysis tools",
      "Financial dashboards",
      "Data-driven applications",
    ],
    deliverables: [
      "Interactive data visualization & reporting",
      "AI-assisted signal & trend analysis workflows",
      "Strict input validation & secure data handling",
    ],
  },
];

export interface ProductItem {
  id: string;
  name: string;
  category: "Productivity" | "Financial Technology";
  tagline: string;
  description: string;
  highlights: string[];
  officialLinkLabel: string;
  officialLinkHref: string | null;
  statusNote: string;
}

export const productsData: ProductItem[] = [
  {
    id: "document-scanner",
    name: "Document Scanner",
    category: "Productivity",
    tagline: "Fast, organized mobile document capture",
    description:
      "A mobile application designed to scan and manage documents.",
    highlights: [
      "Clean document capture & edge framing workflow",
      "Structured organization for quick retrieval",
      "Built for everyday mobile productivity",
    ],
    officialLinkLabel: "Official Release Link Pending",
    officialLinkHref: process.env.NEXT_PUBLIC_DOC_SCANNER_URL || null,
    statusNote:
      "Official distribution link will be published here upon release.",
  },
  {
    id: "globalpulse-ai",
    name: "GlobalPulse AI",
    category: "Financial Technology",
    tagline: "Intelligent financial market analysis",
    description:
      "An AI-powered financial market intelligence and analysis platform.",
    highlights: [
      "AI-assisted market intelligence & structured insights",
      "Data-driven analytical dashboards",
      "Designed for clarity, speed, and disciplined research",
    ],
    officialLinkLabel: "Official Platform Link Pending",
    officialLinkHref: process.env.NEXT_PUBLIC_GLOBALPULSE_AI_URL || null,
    statusNote:
      "Official platform access link will be published here once live.",
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  category:
    | "Mobile Applications"
    | "Websites"
    | "AI Projects"
    | "Software Platforms";
  summary: string;
  scope: string[];
  architectureHighlight: string;
  previewType: "scanner" | "ai" | "web" | "software";
  href: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: "document-scanner-app",
    title: "Document Scanner",
    category: "Mobile Applications",
    summary:
      "A mobile application designed to scan and manage documents with a streamlined capture-to-organization workflow.",
    scope: ["Android Application", "Productivity", "Document Management"],
    architectureHighlight: "Mobile-first capture & structured local indexing",
    previewType: "scanner",
    href: "/products#document-scanner",
  },
  {
    id: "globalpulse-ai-platform",
    title: "GlobalPulse AI",
    category: "AI Projects",
    summary:
      "An AI-powered financial market intelligence and analysis platform focused on turning market signals into structured, readable intelligence.",
    scope: ["Financial Technology", "AI Analysis", "Market Dashboards"],
    architectureHighlight: "AI-driven market intelligence & analytical UI",
    previewType: "ai",
    href: "/products#globalpulse-ai",
  },
  {
    id: "globalpulse-corporate-web",
    title: "GlobalPulse Technology Web Platform",
    category: "Websites",
    summary:
      "The official digital flagship for GlobalPulse Technology, engineered with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    scope: ["Corporate Website", "Responsive UI/UX", "SEO & Security"],
    architectureHighlight: "App Router, dual-theme system & validated API backend",
    previewType: "web",
    href: "/services#web-development",
  },
  {
    id: "business-management-architecture",
    title: "Modular Business & SaaS Architecture",
    category: "Software Platforms",
    summary:
      "Our foundational engineering blueprint for custom business management systems, desktop tools, and multi-tenant SaaS platforms.",
    scope: ["Custom Software", "SaaS Platforms", "Business Systems"],
    architectureHighlight: "Type-safe APIs, role-based access & relational storage",
    previewType: "software",
    href: "/services#software-development",
  },
];
