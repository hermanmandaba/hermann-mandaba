# Hermann Mandaba — Portfolio

Portfolio one-page professionnel construit avec **Next.js 14**, **TypeScript**, **Tailwind CSS** et **Framer Motion**.

---

## Démarrage rapide

**Prérequis** : [Bun](https://bun.sh/docs/installation) installé

```bash
bun install
bun run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

---

## Commandes

| Commande | Description |
|---|---|
| `bun run dev` | Serveur de développement |
| `bun run build` | Build de production |
| `bun run start` | Serveur de production |
| `bun run lint` | Linter ESLint |
| `bun run type-check` | Vérification TypeScript |

---

## Structure

```
├── app/
│   ├── api/contact/route.ts   # Route API formulaire de contact
│   ├── globals.css            # Styles globaux + variables CSS
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Page principale
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx         # Navigation + dark mode + i18n
│   │   └── QueryProvider.tsx  # TanStack Query provider
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Tech.tsx
│   │   ├── Projects.tsx
│   │   ├── Process.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Faq.tsx
│   │   ├── Cta.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── CursorEffect.tsx
│       └── SectionLabel.tsx
│
├── lib/
│   ├── context.tsx            # Context langue FR/EN
│   ├── data.ts                # Données (projets, témoignages, FAQ)
│   ├── i18n.ts                # Traductions FR/EN
│   ├── schema.ts              # Schémas Zod
│   └── utils.ts               # Utilitaires
│
└── types/index.ts
```

---

## Stack

| Technologie | Version | Usage |
|---|---|---|
| Next.js | 14.2 | Framework — App Router |
| React | 18.3 | UI |
| TypeScript | 5.5 | Typage strict |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11.3 | Animations |
| TanStack Query | 5.51 | Data fetching / mutations |
| Zod | 3.23 | Validation |
| react-hook-form | 7.52 | Formulaires |
| next-themes | 0.3 | Dark/light mode |
| lucide-react | 0.417 | Icônes |
| Bun | 1.3.13 | Runtime & package manager |

---

## Fonctionnalités

- **Dark/light mode** via `next-themes`
- **Multilingue FR/EN** — Context React, sans rechargement
- **Animations** — Framer Motion (entrées, scroll, hover)
- **Formulaire de contact** — `react-hook-form` + `Zod` + `TanStack Query`
- **Curseur custom** animé
- **Responsive** — mobile-first
- **SEO** — Metadata Next.js, OpenGraph

---

## Formulaire de contact

La route `POST /api/contact` est prête. Pour connecter un service d'envoi d'email (ex. Resend) :

1. Créer `.env.local` :

```env
RESEND_API_KEY=your_key_here
```

2. Modifier `app/api/contact/route.ts` pour intégrer l'appel API.

---

## Déploiement

```bash
bunx vercel
```

Ou connecter le repo GitHub directement sur [vercel.com](https://vercel.com).

---

Développé par **Hermann Mandaba** — Full-Stack Developer
