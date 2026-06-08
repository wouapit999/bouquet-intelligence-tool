export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "Bouquet-Intelligence Tool",
  shortName: "BIT",
  subtitle:
    "Unified Cyber Defense, Threat Intelligence, Digital Forensics, and National Resilience Platform",
  description:
    "A lawful, defensive cyber-intelligence and national resilience platform for SOC operations, threat intelligence, forensics governance, incident response, critical-infrastructure protection, training, and executive oversight.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://bouquet-intelligence-tool.vercel.app",
  ogImage: "/og-image.png",
  org: {
    legalName: "Bouquet Innovation",
    email: "security@bouquet-innovation.net",
    locale: "pt-MZ",
  },
  links: {
    requestDemo: "/request-demo",
    contact: "/contact",
    platform: "/app/dashboard",
    github: "https://github.com/wouapit999/bouquet-intelligence-tool",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Marketing navigation (public site). */
export const marketingNav = [
  { title: "Funcionalidades", titleEn: "Features", href: "/features" },
  { title: "Soluções", titleEn: "Solutions", href: "/solutions" },
  { title: "Segurança", titleEn: "Security", href: "/security" },
  { title: "Sobre", titleEn: "About", href: "/about" },
  { title: "Contacto", titleEn: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  platform: [
    { title: "Painel", href: "/app/dashboard" },
    { title: "SOC Nacional", href: "/app/soc" },
    { title: "Threat Intel", href: "/app/threat-intel" },
    { title: "Forense", href: "/app/forensics" },
  ],
  company: [
    { title: "Sobre", href: "/about" },
    { title: "Soluções", href: "/solutions" },
    { title: "Contacto", href: "/contact" },
    { title: "Pedir Demo", href: "/request-demo" },
  ],
  legal: [
    { title: "Privacidade", href: "/privacy" },
    { title: "Termos", href: "/terms" },
    { title: "Segurança & Conformidade", href: "/security" },
  ],
};
