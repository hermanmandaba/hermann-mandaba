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
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    name: "Figma",
    type: "Design",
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
export const projects: Record<Lang, Project[]> = {
  fr: [
    {
      id: "cafrina",
      emoji: "🍽️",
      year: "2026",
      title: "Restaurant Cafrina",
      description:
        "Depuis sa création, Cafrina s'est imposé comme l'adresse incontournable de Bangui pour ceux qui cherchent une cuisine authentique, une ambiance chaleureuse et des moments inoubliables.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      demoUrl: "https://www.cafrina.com/fr",
      githubUrl: "#",
      featured: true,
      image: "https://api.microlink.io/?url=https%3A%2F%2Fwww.cafrina.com%2Ffr&screenshot=true&meta=false&embed=screenshot.url",
      ownerName: "Alida Chance",
      ownerInitials: "AL",
      ownerColor: "#5847ff",
    },
    {
      id: "bendo",
      emoji: "🛒",
      year: "2025",
      title: "Bendo",
      description:
        "Plateforme e-commerce moderne pour la découverte et l'achat de produits en ligne — interface fluide, catalogue dynamique et expérience d'achat optimisée.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      demoUrl: "https://bendo-prod.vercel.app/",
      githubUrl: "#",
      image: "https://api.microlink.io/?url=https%3A%2F%2Fbendo-prod.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
      ownerName: "Bendo",
      ownerInitials: "BE",
      ownerColor: "#f97316",
    },
    {
      id: "skynahealth",
      emoji: "🏥",
      year: "2025",
      title: "Skyna Health",
      description:
        "Site vitrine pour une plateforme de santé numérique — présentation des services médicaux, interface soignée et expérience utilisateur optimisée pour le secteur santé.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      demoUrl: "https://skynahealth-website.vercel.app/",
      githubUrl: "#",
      image: "https://api.microlink.io/?url=https%3A%2F%2Fskynahealth-website.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
      ownerName: "Skyna Health",
      ownerInitials: "SH",
      ownerColor: "#10b981",
    },
    {
      id: "guiwara",
      emoji: "📋",
      year: "2026",
      title: "Guiwara Clone",
      description:
        "L'annuaire des professionnels de Bangui, République Centrafricaine — mise en relation des experts locaux avec leurs clients.",
      tags: ["React", "Next.js", "TanStack Query", "Tailwind CSS", "Zod", "Shadcn UI"],
      demoUrl: "https://guiwara.vercel.app/",
      githubUrl: "https://github.com/hermanmandaba/guiwara",
      image: "https://api.microlink.io/?url=https%3A%2F%2Fguiwara.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
      ownerName: "Guiwara",
      ownerInitials: "GC",
      ownerColor: "#0ea5e9",
    },
    {
      id: "fouta-platform",
      emoji: "🌍",
      year: "2025",
      title: "Fouta Platform",
      description:
        "Plateforme numérique dédiée à la communauté Fouta — mise en relation, partage de ressources et services en ligne pour une diaspora connectée.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      demoUrl: "https://fouta-platform.vercel.app/",
      githubUrl: "#",
      image: "https://api.microlink.io/?url=https%3A%2F%2Ffouta-platform.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
      ownerName: "Fouta Platform",
      ownerInitials: "FP",
      ownerColor: "#0ea5e9",
    },
  ],
  en: [
    {
      id: "nexora",
      emoji: "🛍️",
      year: "2024 — Featured",
      title: "Nexora E-Commerce Platform",
      description:
        "Full-stack e-commerce platform with real-time inventory management, Stripe payments, analytics dashboard and admin panel. 10K+ products, 99.9% uptime.",
      tags: ["Next.js", "TypeScript", "Stripe", "Drizzle ORM", "PostgreSQL"],
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      ownerName: "Sophie Laurent",
      ownerInitials: "SL",
      ownerColor: "#5847ff",
    },
    {
      id: "dashflow",
      emoji: "📊",
      year: "2024",
      title: "DashFlow — Analytics SaaS",
      description:
        "B2B analytics SaaS with D3.js visualizations, automated onboarding and tiered pricing. Multi-source API integration.",
      tags: ["React", "Node.js", "TanStack Query", "D3.js"],
      demoUrl: "#",
      githubUrl: "#",
      ownerName: "Kévin Ouédraogo",
      ownerInitials: "KO",
      ownerColor: "#0ea5e9",
    },
    {
      id: "skynahealth",
      emoji: "🏥",
      year: "2025",
      title: "Skyna Health",
      description:
        "Showcase website for a digital health platform — presenting medical services with a refined interface and user experience optimized for the healthcare sector.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      demoUrl: "https://skynahealth-website.vercel.app/",
      githubUrl: "#",
      image: "https://api.microlink.io/?url=https%3A%2F%2Fskynahealth-website.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
      ownerName: "Skyna Health",
      ownerInitials: "SH",
      ownerColor: "#10b981",
    },
    {
      id: "connectx",
      emoji: "💬",
      year: "2023",
      title: "ConnectX — Real-time Messaging",
      description:
        "Real-time messaging application with rooms, end-to-end encryption and push notifications. Optimized WebSockets architecture.",
      tags: ["Next.js", "Socket.io", "Redis", "PostgreSQL"],
      demoUrl: "#",
      githubUrl: "#",
      ownerName: "David Tremblay",
      ownerInitials: "DT",
      ownerColor: "#10b981",
    },
    {
      id: "medbook",
      emoji: "🏥",
      year: "2023",
      title: "MedBook — Digital Health",
      description:
        "Medical appointment booking platform with patient records, automated reminders and GDPR compliance.",
      tags: ["React", "TypeScript", "Bun", "Zod"],
      demoUrl: "#",
      githubUrl: "#",
      ownerName: "Marie Chen",
      ownerInitials: "MC",
      ownerColor: "#f59e0b",
    },
    {
      id: "taskflow",
      emoji: "✅",
      year: "2023",
      title: "TaskFlow — Project Management",
      description:
        "Collaborative project management tool with Kanban boards, time tracking, automated reports and Slack/GitHub integrations.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Hono"],
      demoUrl: "#",
      githubUrl: "#",
      ownerName: "Isabelle Moreau",
      ownerInitials: "IM",
      ownerColor: "#8b5cf6",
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
      question: "Quels types de projets prenez-vous en charge ?",
      answer:
        "Je prends en charge des projets web complets : applications SaaS, plateformes e-commerce, dashboards, APIs REST/GraphQL et intégrations tierces. J'interviens aussi bien sur des projets from-scratch que sur des codebases existantes.",
    },
    {
      id: "2",
      question: "Quelles sont vos disponibilités et comment travaillez-vous ?",
      answer:
        "Je suis disponible pour des missions freelance en remote. Je travaille en sprints agiles de 1-2 semaines avec des points hebdomadaires. Je peux m'adapter à votre organisation (timezone, outils de communication, etc.).",
    },
    {
      id: "3",
      question: "Quel est votre processus de tarification ?",
      answer:
        "Je propose deux modes : TJM (taux journalier moyen) pour les missions longues, ou prix forfaitaire pour les projets bien définis. Chaque devis est personnalisé selon la complexité et les délais. Contactez-moi pour une estimation gratuite.",
    },
    {
      id: "4",
      question: "Combien de temps faut-il pour livrer un projet ?",
      answer:
        "Cela dépend de la complexité. Un MVP peut être livré en 4-8 semaines. Une plateforme complète prend généralement 3-6 mois. Je fournis toujours un planning détaillé dès le cadrage.",
    },
    {
      id: "5",
      question: "Assurez-vous le suivi et la maintenance après livraison ?",
      answer:
        "Oui, je propose des contrats de maintenance mensuelle incluant : mises à jour des dépendances, monitoring, corrections de bugs et petites évolutions. Un support post-livraison de 30 jours est inclus dans chaque projet.",
    },
    {
      id: "6",
      question: "Travaillez-vous seul ou avec une équipe ?",
      answer:
        "Je travaille principalement seul, ce qui garantit une cohérence dans le code et une communication directe. Pour des projets très larges, je peux faire appel à des partenaires de confiance (designer, DevOps) tout en restant votre interlocuteur unique.",
    },
  ],
  en: [
    {
      id: "1",
      question: "What types of projects do you take on?",
      answer:
        "I handle complete web projects: SaaS applications, e-commerce platforms, dashboards, REST/GraphQL APIs and third-party integrations. I work on both greenfield projects and existing codebases.",
    },
    {
      id: "2",
      question: "What are your availability and working style?",
      answer:
        "I'm available for remote freelance missions. I work in 1-2 week agile sprints with weekly check-ins. I adapt to your organization (timezone, communication tools, etc.).",
    },
    {
      id: "3",
      question: "How do you price your work?",
      answer:
        "I offer two modes: daily rate for longer missions, or fixed price for well-defined projects. Each quote is personalized based on complexity and deadlines. Contact me for a free estimate.",
    },
    {
      id: "4",
      question: "How long does it take to deliver a project?",
      answer:
        "It depends on complexity. An MVP can be delivered in 4-8 weeks. A complete platform typically takes 3-6 months. I always provide a detailed timeline from the scoping phase.",
    },
    {
      id: "5",
      question: "Do you provide support and maintenance after delivery?",
      answer:
        "Yes, I offer monthly maintenance contracts including: dependency updates, monitoring, bug fixes and minor features. A 30-day post-delivery support is included in every project.",
    },
    {
      id: "6",
      question: "Do you work alone or with a team?",
      answer:
        "I primarily work solo, which ensures code consistency and direct communication. For very large projects, I can bring in trusted partners (designer, DevOps) while remaining your single point of contact.",
    },
  ],
};
