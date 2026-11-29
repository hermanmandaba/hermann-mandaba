import type { Technology, Project, ProcessStep, Testimonial, FaqItem, Lang } from "@/types";

// ─── Technologies ────────────────────────────────────────────────────────────
export const technologies: Technology[] = [
  // Frontend
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    name: "React",
    type: "Frontend Library",
    category: "frontend",
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    name: "Next.js",
    type: "React Framework",
    category: "frontend",
    darkInvert: true,
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    name: "TypeScript",
    type: "Language",
    category: "frontend",
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    name: "Tailwind CSS",
    type: "Styling",
    category: "frontend",
  },
  {
    icon: "https://cdn.simpleicons.org/reactquery/FF4154",
    name: "TanStack Query",
    type: "Data Fetching",
    category: "frontend",
  },
  {
    icon: "https://cdn.simpleicons.org/framer/8855FF",
    name: "Framer Motion",
    type: "Animation",
    category: "frontend",
  },
  // Backend
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    name: "Node.js",
    type: "Runtime",
    category: "backend",
  },
  {
    icon: "https://cdn.simpleicons.org/bun/FBBD3D",
    name: "Bun",
    type: "Runtime & Bundler",
    category: "backend",
  },
  {
    icon: "https://cdn.simpleicons.org/hono/E36002",
    name: "Hono",
    type: "Web Framework",
    category: "backend",
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    name: "PostgreSQL",
    type: "Database",
    category: "backend",
  },
  {
    icon: "https://cdn.simpleicons.org/drizzle/C5F74F",
    name: "Drizzle ORM",
    type: "ORM",
    category: "backend",
  },
  {
    icon: "https://cdn.simpleicons.org/zod/3E67B1",
    name: "Zod",
    type: "Validation",
    category: "backend",
  },
  // DevOps
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    name: "Git",
    type: "Version Control",
    category: "devops",
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
    name: "GitHub",
    type: "Code Hosting",
    category: "devops",
    darkInvert: true,
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
    name: "Vercel",
    type: "Deployment",
    category: "devops",
    darkInvert: true,
  },
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    name: "Docker",
    type: "Containerization",
    category: "devops",
  },
  {
    icon: "https://cdn.simpleicons.org/githubactions/2088FF",
    name: "GitHub Actions",
    type: "CI/CD",
    category: "devops",
  },
  // Environment
  {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
    name: "VS Code",
    type: "IDE",
    category: "environment",
  },
  {
    icon: "https://cdn.simpleicons.org/claude/D97757",
    name: "Claude",
    type: "AI Assistant",
    category: "environment",
  },
  {
    icon: "https://cdn.simpleicons.org/postman/FF6C37",
    name: "Postman",
    type: "API Testing",
    category: "environment",
  },
  {
    icon: "https://cdn.simpleicons.org/windsurf/5462FF",
    name: "Windsurf",
    type: "IDE",
    category: "environment",
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
const screenshot = (url: string) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

export const projects: Record<Lang, Project[]> = {
  fr: [
    {
      id: "cafrina",
      emoji: "🍽️",
      year: "2026",
      title: "Restaurant Cafrina",
      description:
        "Site vitrine du restaurant Cafrina, l'adresse incontournable de Bangui pour une cuisine authentique : menu, ambiance et informations pratiques.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      demoUrl: "https://www.cafrina.com/fr",
      image: screenshot("https://www.cafrina.com/fr"),
      ownerName: "Alida Chance",
      featured: true,
    },
    {
      id: "magasinriad",
      emoji: "🛋️",
      year: "2026",
      title: "Magasins Riad",
      description:
        "Catalogue en ligne d'un grand magasin d'équipement à Bangui : mobilier, sanitaire, éclairage, énergie, outillage et BTP, en trois langues (FR, AR, EN).",
      tags: ["Astro", "Sanity CMS", "i18n"],
      demoUrl: "https://magasinriad.com",
      image: screenshot("https://magasinriad.com"),
      ownerName: "Magasins Riad",
    },
    {
      id: "portfolio",
      emoji: "💼",
      year: "2026",
      title: "Portfolio Hermann Mandaba",
      description:
        "Mon portfolio personnel : design éditorial, bilingue FR/EN, mode sombre et animations fluides, construit avec Next.js et Framer Motion.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/hermanmandaba/hermann-mandaba",
      image: "/projects/portfolio.jpg",
      ownerName: "Hermann Mandaba",
    },
  ],
  en: [
    {
      id: "cafrina",
      emoji: "🍽️",
      year: "2026",
      title: "Cafrina Restaurant",
      description:
        "Showcase website for Cafrina, Bangui's go-to restaurant for authentic cuisine: menu, atmosphere and practical information.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      demoUrl: "https://www.cafrina.com/fr",
      image: screenshot("https://www.cafrina.com/fr"),
      ownerName: "Alida Chance",
      featured: true,
    },
    {
      id: "magasinriad",
      emoji: "🛋️",
      year: "2026",
      title: "Magasins Riad",
      description:
        "Online catalogue for a large equipment store in Bangui: furniture, plumbing, lighting, energy, tools and construction, in three languages (FR, AR, EN).",
      tags: ["Astro", "Sanity CMS", "i18n"],
      demoUrl: "https://magasinriad.com",
      image: screenshot("https://magasinriad.com"),
      ownerName: "Magasins Riad",
    },
    {
      id: "portfolio",
      emoji: "💼",
      year: "2026",
      title: "Hermann Mandaba Portfolio",
      description:
        "My personal portfolio: editorial design, bilingual FR/EN, dark mode and smooth animations, built with Next.js and Framer Motion.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/hermanmandaba/hermann-mandaba",
      image: "/projects/portfolio.jpg",
      ownerName: "Hermann Mandaba",
    },
  ],
};

// ─── Process Steps ────────────────────────────────────────────────────────────
export const processSteps: Record<Lang, ProcessStep[]> = {
  fr: [
    {
      number: "01",
      icon: "🎯",
      title: "Échange & Brief",
      description:
        "On discute de votre projet lors d'un appel découverte gratuit de 30 min. Je cerne vos besoins, vos objectifs et votre budget pour vous proposer une solution adaptée.",
    },
    {
      number: "02",
      icon: "🎨",
      title: "Design & Conception",
      description:
        "Je conçois les maquettes, l'architecture technique et le design system. Vous validez chaque écran avant que le moindre code ne soit écrit.",
    },
    {
      number: "03",
      icon: "⚡",
      title: "Développement & Suivi",
      description:
        "Je développe votre projet en sprints réguliers avec des points de suivi hebdomadaires. Vous suivez l'avancement en temps réel et donnez vos retours à chaque étape.",
    },
    {
      number: "04",
      icon: "🚀",
      title: "Livraison & Mise en ligne",
      description:
        "Votre projet est testé, optimisé et déployé en production. Je vous livre les accès, la documentation et reste disponible 30 jours pour tout ajustement post-lancement.",
    },
  ],
  en: [
    {
      number: "01",
      icon: "🎯",
      title: "Discovery Call",
      description:
        "We talk through your project in a free 30-min discovery call. I identify your needs, goals and budget to propose the right solution for you.",
    },
    {
      number: "02",
      icon: "🎨",
      title: "Design & Planning",
      description:
        "I design the mockups, technical architecture and design system. You validate every screen before a single line of code is written.",
    },
    {
      number: "03",
      icon: "⚡",
      title: "Development & Updates",
      description:
        "I build your project in regular sprints with weekly check-ins. You follow progress in real time and give feedback at every step.",
    },
    {
      number: "04",
      icon: "🚀",
      title: "Launch & Handover",
      description:
        "Your project is tested, optimized and deployed to production. I hand over all access and documentation, and stay available 30 days post-launch.",
    },
  ],
};

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const testimonials: Record<Lang, Testimonial[]> = {
  fr: [
    {
      id: "1",
      quote:
        "Hermann a livré notre plateforme e-commerce en 3 mois avec une qualité de code impressionnante. Son sens du détail et sa communication irréprochable en font un partenaire de confiance.",
      name: "Sophie Laurent",
      role: "CTO",
      company: "Nexora Retail",
      initials: "SL",
      rating: 5,
    },
    {
      id: "2",
      quote:
        "Une collaboration fluide du début à la fin. Hermann comprend vraiment les enjeux business et sait proposer des solutions techniques adaptées. Le résultat dépasse nos attentes.",
      name: "Kévin Ouédraogo",
      role: "CEO",
      company: "DashFlow SaaS",
      initials: "KO",
      rating: 5,
    },
    {
      id: "3",
      quote:
        "Excellent développeur full-stack, rigoureux et créatif. Il a su anticiper les problèmes de scalabilité avant même qu'ils ne se posent. Je le recommande sans hésitation.",
      name: "Marie Chen",
      role: "Product Manager",
      company: "TechCorp",
      initials: "MC",
      rating: 5,
    },
    {
      id: "4",
      quote:
        "Hermann a rejoint notre équipe en remote et s'est intégré parfaitement. Sa maîtrise de Next.js et TypeScript a permis d'accélérer significativement notre delivery.",
      name: "Thomas Diallo",
      role: "Lead Developer",
      company: "HealthBridge",
      initials: "TD",
      rating: 5,
    },
    {
      id: "5",
      quote:
        "Projet livré avant le deadline, budget respecté, code documenté. Exactement ce qu'on cherchait. Nous travaillons déjà sur un second projet ensemble.",
      name: "Isabelle Moreau",
      role: "Directrice",
      company: "Agence Innov",
      initials: "IM",
      rating: 5,
    },
    {
      id: "6",
      quote:
        "Hermann combine une approche pragmatique et une vraie vision produit. Il ne se contente pas d'exécuter — il apporte des idées qui améliorent réellement le produit final.",
      name: "David Tremblay",
      role: "Fondateur",
      company: "ConnectX App",
      initials: "DT",
      rating: 5,
    },
  ],
  en: [
    {
      id: "1",
      quote:
        "Hermann delivered our e-commerce platform in 3 months with impressive code quality. His attention to detail and flawless communication make him a trusted partner.",
      name: "Sophie Laurent",
      role: "CTO",
      company: "Nexora Retail",
      initials: "SL",
      rating: 5,
    },
    {
      id: "2",
      quote:
        "A smooth collaboration from start to finish. Hermann truly understands business challenges and knows how to propose fitting technical solutions. The result exceeded our expectations.",
      name: "Kévin Ouédraogo",
      role: "CEO",
      company: "DashFlow SaaS",
      initials: "KO",
      rating: 5,
    },
    {
      id: "3",
      quote:
        "Excellent full-stack developer, rigorous and creative. He anticipated scalability issues before they arose. I recommend him without hesitation.",
      name: "Marie Chen",
      role: "Product Manager",
      company: "TechCorp",
      initials: "MC",
      rating: 5,
    },
    {
      id: "4",
      quote:
        "Hermann joined our remote team and integrated perfectly. His mastery of Next.js and TypeScript significantly accelerated our delivery pace.",
      name: "Thomas Diallo",
      role: "Lead Developer",
      company: "HealthBridge",
      initials: "TD",
      rating: 5,
    },
    {
      id: "5",
      quote:
        "Delivered before the deadline, on budget, with documented code. Exactly what we were looking for. We're already working on a second project together.",
      name: "Isabelle Moreau",
      role: "Director",
      company: "Agence Innov",
      initials: "IM",
      rating: 5,
    },
    {
      id: "6",
      quote:
        "Hermann combines a pragmatic approach with a true product vision. He doesn't just execute — he brings ideas that genuinely improve the final product.",
      name: "David Tremblay",
      role: "Founder",
      company: "ConnectX App",
      initials: "DT",
      rating: 5,
    },
  ],
};

// ─── FAQ ──────────────────────────────────────────────────────────────────────
export const faqItems: Record<Lang, FaqItem[]> = {
  fr: [
    {
      id: "1",
      question: "Quels types de sites réalisez-vous ?",
      answer:
        "Principalement des sites vitrines et des sites catalogues pour les entreprises. Par exemple cafrina.com, le site vitrine du restaurant Cafrina à Bangui, et magasinriad.com, le catalogue en ligne des Magasins Riad (mobilier, équipement, quincaillerie).",
    },
    {
      id: "2",
      question: "Je n'ai pas de paiement en ligne : un site est-il quand même utile ?",
      answer:
        "Oui. Sur magasinriad.com, les clients consultent le catalogue par rayon, voient les produits avec la mention « Prix sur demande », puis contactent le magasin directement sur WhatsApp et retirent leurs achats en boutique. Le site sert de vitrine et génère des contacts, sans paiement en ligne.",
    },
    {
      id: "3",
      question: "Pourrai-je modifier moi-même le contenu de mon site ?",
      answer:
        "Oui, si votre activité le demande. Pour Magasins Riad, les produits et les rayons sont gérés dans Sanity, un CMS : le catalogue peut évoluer sans toucher au code. Pour un site vitrine plus simple comme Cafrina, je m'occupe des mises à jour.",
    },
    {
      id: "4",
      question: "Mon site peut-il être en plusieurs langues ?",
      answer:
        "Oui. magasinriad.com est disponible en français, en arabe et en anglais. Je peux faire de même pour votre site selon votre clientèle.",
    },
    {
      id: "5",
      question: "Combien coûte un site ?",
      answer:
        "Les projets démarrent à partir de 250 000 FCFA. Le prix dépend du nombre de pages, des fonctionnalités (catalogue, CMS, langues…) et des délais. Chaque devis est personnalisé : décrivez-moi votre projet via le formulaire et je vous réponds rapidement.",
    },
    {
      id: "6",
      question: "Travaillez-vous avec des entreprises à Bangui ?",
      answer:
        "Oui, je suis basé à Bangui et mes derniers projets en production, Cafrina et Magasins Riad, sont des entreprises locales. Je travaille aussi à distance avec des clients à l'étranger.",
    },
  ],
  en: [
    {
      id: "1",
      question: "What kind of websites do you build?",
      answer:
        "Mostly showcase websites and product catalogues for businesses. For example cafrina.com, the showcase site of the Cafrina restaurant in Bangui, and magasinriad.com, the online catalogue of Magasins Riad (furniture, equipment, hardware).",
    },
    {
      id: "2",
      question: "I don't take online payments: is a website still useful?",
      answer:
        "Yes. On magasinriad.com, customers browse the catalogue by department, see products marked \"Price on request\", then contact the store directly on WhatsApp and pick up their purchases in store. The site works as a showcase and brings in leads, without online payment.",
    },
    {
      id: "3",
      question: "Will I be able to update my website's content myself?",
      answer:
        "Yes, if your business needs it. For Magasins Riad, products and departments are managed in Sanity, a CMS, so the catalogue can evolve without touching the code. For a simpler showcase site like Cafrina, I take care of the updates.",
    },
    {
      id: "4",
      question: "Can my website be multilingual?",
      answer:
        "Yes. magasinriad.com is available in French, Arabic and English. I can do the same for your site depending on your audience.",
    },
    {
      id: "5",
      question: "How much does a website cost?",
      answer:
        "Projects start from 250,000 FCFA. The price depends on the number of pages, the features (catalogue, CMS, languages…) and the timeline. Every quote is tailored: describe your project through the form and I'll get back to you quickly.",
    },
    {
      id: "6",
      question: "Do you work with businesses in Bangui?",
      answer:
        "Yes, I'm based in Bangui and my latest projects in production, Cafrina and Magasins Riad, are local businesses. I also work remotely with clients abroad.",
    },
  ],
};
