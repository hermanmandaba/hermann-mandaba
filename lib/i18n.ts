import type { Lang } from "@/types";

export type Translations = typeof fr;

const fr = {
  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Services",
    projects: "Projets",
    experience: "Parcours",
    process: "Process",
    tech: "Stack",
    testimonials: "Avis",
    faq: "FAQ",
    cta: "Discutons de votre projet",
  },
  hero: {
    titleLine1: "Je développe votre identité",
    titleLine2Before: "en ligne avec un",
    titleLine2After: "focus sur",
    titleMuted: "la clarté, la visibilité et l'impact.",
    note: "Code propre & livré à temps",
    cta1: "Parlons-en",
    cta2: "Voir mes projets",
  },
  about: {
    title: "À propos",
    hello: "Salut !",
    intro1: "Je suis",
    introStrong: "Hermann, développeur full-stack",
    intro2: "basé à Bangui",
    intro3: ". J'aide les entreprises et les entrepreneurs à",
    introStrong2: "transformer leurs idées en produits web",
    intro4: "rapides, soignés et prêts pour la production",
    clientsLabel: "Ils m'ont fait confiance",
  },
  services: {
    title: "Mes services",
    subtitle:
      "Un accompagnement de bout en bout pour concevoir, développer et faire grandir vos produits web.",
    items: [
      {
        title: "Développement Web",
        description: "Sites et applications rapides, responsives et optimisés SEO avec Next.js.",
      },
      {
        title: "Applications SaaS",
        description: "Dashboards, authentification, paiements : des produits prêts à scaler.",
      },
      {
        title: "APIs & Backend",
        description: "APIs REST typées, bases de données PostgreSQL et intégrations tierces.",
      },
      {
        title: "Branding",
        description: "Création et animation de pages Facebook, Instagram et TikTok pour donner une identité forte à votre entreprise.",
      },
    ],
  },
  projects: {
    title: "Mes projets",
    subtitle: "Des projets réels, livrés à des clients ou construits en open source.",
    demoLabel: "Voir le site",
    githubLabel: "Code",
    ownerLabel: "Client",
  },
  experience: {
    title: "Mon parcours",
    subtitle: "Mon parcours et les projets que j'ai menés jusqu'à la mise en production.",
    responsibilities: "Responsabilités :",
    items: [
      {
        period: "2026 – Aujourd'hui",
        current: true,
        company: "Magasins Riad",
        role: "Site catalogue · magasinriad.com",
        logo: "/clients/magasins-riad.png",
        points: [
          "Conception et développement du site catalogue magasinriad.com avec Astro.",
          "Gestion des produits et des rayons via le CMS Sanity.",
          "Site trilingue (français, arabe, anglais) avec contact direct sur WhatsApp.",
        ],
      },
      {
        period: "2025 – 2026",
        current: false,
        company: "Restaurant Cafrina",
        role: "Site vitrine · cafrina.com",
        logo: "/clients/cafrina.jpg",
        points: [
          "Conception et développement du site vitrine cafrina.com avec Next.js, TypeScript et Tailwind CSS.",
          "Animations avec Framer Motion pour mettre en valeur la cuisine et l'ambiance du restaurant.",
          "Mise en production et suivi du site.",
        ],
      },
      {
        period: "2024 – 2025",
        current: false,
        company: "IKOUE ACADEMY",
        role: "Formation en développement web",
        logo: "/clients/ikoue.png",
        points: [
          "Formation au développement web.",
          "Réalisation de projets pratiques pour consolider les acquis.",
        ],
      },
    ],
  },
  process: {
    title: "Mon process",
    subtitle:
      "Un processus itératif et transparent pour livrer de la valeur rapidement, sans sacrifier la qualité.",
    stepLabel: "Étape",
  },
  tech: {
    title: "Ma stack",
    subtitle:
      "Un écosystème moderne, choisi pour sa robustesse, sa scalabilité et l'expérience développeur.",
    categoryLabels: {
      frontend: "Frontend",
      backend: "Backend",
      devops: "DevOps",
      environment: "Environnement",
    },
  },
  testimonials: {
    title: "Ce qu'ils disent",
    subtitle: "Des retours de clients et collaborateurs avec qui j'ai eu le plaisir de travailler.",
  },
  faq: {
    title: "Questions fréquentes",
    subtitle: "Vous ne trouvez pas votre réponse ? Écrivez-moi, je réponds sous 24h.",
  },
  cta: {
    title: "Prenons contact",
    description:
      "Un projet, une idée, ou simplement envie d'échanger ? Écrivez-moi, je réponds sous 24h. Construisons ensemble quelque chose d'exceptionnel !",
  },
  footer: {
    copyright: "© 2026 Hermann Mandaba. Tous droits réservés.",
  },
  contact: {
    namePlaceholder: "Votre nom",
    emailPlaceholder: "votre@email.com",
    subjectPlaceholder: "Objet du message",
    messagePlaceholder: "Décrivez votre projet...",
    budgetLabel: "Budget estimé (optionnel)",
    budgetOptions: ["250 000 – 500 000 FCFA", "500 000 – 1 000 000 FCFA", "Plus de 1 000 000 FCFA"],
    submitLabel: "Envoyer sur WhatsApp",
    successMessage: "WhatsApp s'est ouvert avec votre message : il ne reste plus qu'à appuyer sur Envoyer.",
    errorMessage: "Impossible d'ouvrir WhatsApp. Écrivez-moi directement au +236 72 90 78 52.",
    waIntro: "Bonjour Hermann, je vous contacte depuis votre portfolio.",
    waName: "Nom",
    waEmail: "Email",
    waSubject: "Objet",
    waBudget: "Budget",
  },
};

const en: Translations = {
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    projects: "Projects",
    experience: "Experience",
    process: "Process",
    tech: "Stack",
    testimonials: "Reviews",
    faq: "FAQ",
    cta: "Discuss your project",
  },
  hero: {
    titleLine1: "I build your online",
    titleLine2Before: "identity with a",
    titleLine2After: "focus on",
    titleMuted: "clarity, visibility and impact.",
    note: "Clean code, shipped on time",
    cta1: "Talk with me",
    cta2: "See my projects",
  },
  about: {
    title: "About me",
    hello: "Hi!",
    intro1: "I'm",
    introStrong: "Hermann, a full-stack developer",
    intro2: "based in Bangui",
    intro3: ". I help companies and entrepreneurs",
    introStrong2: "turn their ideas into web products",
    intro4: "that are fast, polished and production-ready",
    clientsLabel: "They trusted me",
  },
  services: {
    title: "My services",
    subtitle: "End-to-end support to design, build and grow your web products.",
    items: [
      {
        title: "Web Development",
        description: "Fast, responsive, SEO-friendly websites and apps built with Next.js.",
      },
      {
        title: "SaaS Applications",
        description: "Dashboards, authentication, payments: products ready to scale.",
      },
      {
        title: "APIs & Backend",
        description: "Typed REST APIs, PostgreSQL databases and third-party integrations.",
      },
      {
        title: "Branding",
        description: "Creating and managing Facebook, Instagram and TikTok pages to give your business a strong identity.",
      },
    ],
  },
  projects: {
    title: "My portfolio",
    subtitle: "Real projects, delivered to clients or built as open source.",
    demoLabel: "Visit site",
    githubLabel: "Code",
    ownerLabel: "Client",
  },
  experience: {
    title: "Work experience",
    subtitle: "My journey and the projects I've taken all the way to production.",
    responsibilities: "Responsibilities:",
    items: [
      {
        period: "2026 – Now",
        current: true,
        company: "Magasins Riad",
        role: "Catalogue website · magasinriad.com",
        logo: "/clients/magasins-riad.png",
        points: [
          "Designed and built the magasinriad.com catalogue website with Astro.",
          "Products and departments managed through the Sanity CMS.",
          "Trilingual site (French, Arabic, English) with direct WhatsApp contact.",
        ],
      },
      {
        period: "2025 – 2026",
        current: false,
        company: "Cafrina Restaurant",
        role: "Showcase website · cafrina.com",
        logo: "/clients/cafrina.jpg",
        points: [
          "Designed and built the cafrina.com showcase website with Next.js, TypeScript and Tailwind CSS.",
          "Framer Motion animations to highlight the restaurant's cuisine and atmosphere.",
          "Production launch and ongoing follow-up.",
        ],
      },
      {
        period: "2024 – 2025",
        current: false,
        company: "IKOUE ACADEMY",
        role: "Web development training",
        logo: "/clients/ikoue.png",
        points: [
          "Web development training.",
          "Hands-on projects to consolidate the skills learned.",
        ],
      },
    ],
  },
  process: {
    title: "My process",
    subtitle:
      "An iterative, transparent process designed to deliver value fast without sacrificing quality.",
    stepLabel: "Step",
  },
  tech: {
    title: "My stack",
    subtitle: "A modern ecosystem, chosen for its robustness, scalability and developer experience.",
    categoryLabels: {
      frontend: "Frontend",
      backend: "Backend",
      devops: "DevOps",
      environment: "Environment",
    },
  },
  testimonials: {
    title: "What they say",
    subtitle: "Feedback from clients and collaborators I had the pleasure to work with.",
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Can't find your answer? Write to me — I reply within 24 hours.",
  },
  cta: {
    title: "Get in touch",
    description:
      "A project, an idea, or just want to connect? Reach out — I reply within 24 hours. Let's build something amazing together!",
  },
  footer: {
    copyright: "© 2026 Hermann Mandaba. All rights reserved.",
  },
  contact: {
    namePlaceholder: "Your name",
    emailPlaceholder: "your@email.com",
    subjectPlaceholder: "Message subject",
    messagePlaceholder: "Describe your project...",
    budgetLabel: "Estimated budget (optional)",
    budgetOptions: ["250,000 – 500,000 FCFA", "500,000 – 1,000,000 FCFA", "Over 1,000,000 FCFA"],
    submitLabel: "Send on WhatsApp",
    successMessage: "WhatsApp opened with your message: just tap Send.",
    errorMessage: "Couldn't open WhatsApp. Message me directly at +236 72 90 78 52.",
    waIntro: "Hello Hermann, I'm reaching out from your portfolio.",
    waName: "Name",
    waEmail: "Email",
    waSubject: "Subject",
    waBudget: "Budget",
  },
};

export const translations: Record<Lang, Translations> = { fr, en };
