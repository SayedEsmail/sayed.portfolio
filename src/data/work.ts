export type WorkCategory = "company" | "freelance";

export interface WorkItem {
    slug: string;
    title: string;
    category: WorkCategory;
    employer?: string;
    period?: string;
    role?: string;
    description: string;
    contributions: string[];
    tags: string[];
    featured?: boolean;
    image?: { src: string; alt: string };
    imageCaption?: string;
    caseStudy?: string;
    liveUrl?: string;
}

export const work: WorkItem[] = [
    {
        slug: "schoolz-routz",
        featured: true,
        title: "Routz",
        category: "company",
        employer: "Schoolz (Routz Platform)",
        period: "Jan 2025–Present",
        role: "Senior Full-Stack Engineer",
        description:
            "School-transportation SaaS serving 360 schools and 3,800+ riders: Vue 3 client and super-admin dashboards, Flutter mobile apps (four in total: two Routz, two Schoolz), a Laravel API on MySQL and Redis, a Node.js Socket.IO service and Firebase notifications. Part-time consulting alongside Untap until Apr 2026, full-time since May 2026. The company's four mobile apps (two Routz, two Schoolz) have passed 100K downloads across Google Play and the App Store, counting the earlier version of the app.",
        contributions: [
            "Lead a small engineering team alongside hands-on full-stack work; involved from day one in planning the product and choosing its stack.",
            "Built live trip tracking and in-app chat across backend, web and mobile (Node.js Socket.IO service, Laravel API, Vue dashboard, Flutter apps), used daily by operations teams, drivers and riders.",
            "Built the operations-management module end to end (Vue and Laravel API), where each client's team follows riders, trips, drivers and expiring subscriptions with analytics, plus a full subscription flow for riders who don't use the mobile apps.",
            "Built role-based access control for the dashboards (CASL) and set up Sentry error monitoring.",
            "Co-built the team's GitHub Actions pipelines: automated tests (PHPUnit, Vitest), dashboard security tests and secret scanning on every pull request, and staging and production deployments.",
        ],
        tags: ["Vue 3", "Laravel", "Node.js Socket.IO", "Flutter", "Live chat", "GPS tracking", "CASL", "Arabic/English"],
        image: {
            src: "/covers/schoolz-routz.svg",
            alt: "Routz live fleet tracking map",
        },
        caseStudy: "/projects/routz",
        liveUrl: "https://routz.me",
    },
    {
        slug: "untap",
        featured: true,
        title: "Untap",
        category: "company",
        employer: "Untap",
        period: "Dec 2022–Apr 2026",
        role: "Senior Frontend Engineer & Team Lead",
        description:
            "SaaS platform for innovation programs, competitions, hackathons and grants, with courses, mentorship and events, serving 120+ organizations and 1M+ participants, with 500+ programs run on it. One Vue 3 codebase serves the super-admin, the client dashboard and each client's portal on its own domain.",
        contributions: [
            "Led the frontend team from January 2025 (architecture, code reviews, coaching engineers) while staying hands-on and owning critical production issues; joined in 2022 as Senior Frontend Engineer and helped plan the dashboard and choose its stack.",
            "Laid the foundations of the multi-tenant architecture on the frontend: per-client themes, permission roles and runtime settings.",
            "Built the form builder on SurveyJS (submission and judging forms with heavily customized elements) and the page builder on GrapesJS (landing pages in hours instead of days of coding).",
            "Built the AI features with the backend team: forms and pages generated or edited from a prompt, and criteria-based AI screening of submissions before manual judging.",
            "Designed and wrote a server-side Node.js service that solved per-client SEO without rewriting the portal in Next.js: it renders each platform's and program's meta and Open Graph data into the Vue pages on request.",
            "Built the mentorship module and, with the backend team, its integrations: Google Meet for sessions, Google Calendar for events and Stripe for paid submissions.",
            "Raised performance and security: virtualized the submissions table, the heaviest screen; cut the CI build from 7 to about 3.5 minutes; and fixed 10+ frontend findings of the external ISO 27001:2022 audit, after which the ISO 27001 certification was completed.",
        ],
        tags: ["Vue 3", "Multi-tenant SaaS", "SurveyJS", "GrapesJS", "AI features", "Node.js", "Stripe", "ISO 27001"],
        image: {
            src: "/covers/untap.svg",
            alt: "Untap platform dashboard overview",
        },
        caseStudy: "/projects/untap",
        liveUrl: "https://untap.tech",
    },
    {
        slug: "autotager",
        featured: true,
        title: "AutoTager",
        category: "company",
        employer: "AutoTager",
        period: "Jan 2022–Dec 2022",
        role: "Frontend Engineer",
        description:
            "Online car marketplace in Egypt for buying, selling, trading in and financing new and used cars from trusted dealers.",
        contributions: [
            "Co-designed the UI and UX of all the company's products: the admin, client and dealer dashboards, the public website and the mobile apps.",
            "Built those designs in React, TypeScript and MUI as one of two frontend engineers in a team of seven, on a shared component library built from the Figma designs.",
            "Built the dashboards for listings, inventory and analytics: data tables and lists, car photo uploads and role-based permissions, with Redux managing application state.",
            "Designed the used-car inspection checklist for web and mobile and built its web version: inspectors rate every part of the car by condition or score, producing a full evaluation before the car is listed for sale.",
        ],
        tags: ["React", "TypeScript", "Redux", "MUI", "Figma", "Dashboards", "Vehicle inspection"],
        image: {
            src: "/covers/autotager.svg",
            alt: "AutoTager automotive marketplace cover illustration",
        },
    },
    {
        slug: "botme",
        featured: true,
        title: "Botme",
        category: "company",
        employer: "Botme",
        period: "Jan 2018–Jan 2022",
        role: "Frontend Engineer",
        description:
            "No-code chatbot platform: businesses build bots with a drag-and-drop workflow builder and publish them to Messenger and WhatsApp, as support assistants or as e-commerce bots (Botme Shops).",
        contributions: [
            "Owned the UI and UX design and the frontend of the platform (Angular, Vue 2), as one of two frontend engineers in a team of eight.",
            "Built the drag-and-drop workflow builder in Angular, where customers design their bot and publish it to Messenger and WhatsApp, and designed the user flows of the bot editor.",
            "Designed and built the whole frontend of Botme Shops, an e-commerce product on Sylius: customized its Twig templates into the product's own theme and added Vue.js components; shown at Facebook's F8 Refresh 2021.",
        ],
        tags: ["Angular", "Vue 2", "Sylius", "Twig", "Chatbots", "Workflow automation", "E-commerce"],
        image: {
            src: "/covers/botme.svg",
            alt: "Botme chatbot builder cover illustration",
        },
    },
    {
        slug: "earlier-agency-work",
        title: "Earlier Experience",
        category: "company",
        employer: "Enjaz (KSA), MTC (Qatar), Webdivs",
        period: "2015–2018",
        role: "Frontend / Web Developer",
        description:
            "Where I started: client websites and storefronts at Enjaz in Saudi Arabia, MTC in Qatar and Webdivs, for customers across the MENA region.",
        contributions: [
            "Designed and built 100+ WordPress and WooCommerce sites for clients across the MENA region, in e-commerce, export, news and corporate sectors, including third-party API integrations.",
        ],
        tags: ["WordPress", "WooCommerce", "API integration"],
        image: {
            src: "/covers/earlier-agency-work.svg",
            alt: "Storefront and browser window cover illustration for earlier agency work",
        },
    },
    {
        slug: "zads",
        featured: true,
        title: "Zads",
        category: "freelance",
        employer: "Own product",
        period: "Jan 2026–Present",
        role: "Full-Stack Engineer",
        description:
            "Local tutoring marketplace for Egypt, in Arabic (RTL) and English. Own product, built alone alongside full-time employment. Live at zads.app, source on GitHub.",
        contributions: [
            "Built and run the whole product alone, from idea to production: a Next.js 16 App Router app (TypeScript, 42 routes) and a Node.js Express API on Prisma and PostgreSQL.",
            "Built the React 19 interface with server and client components: forms on React Hook Form and Zod, data tables on TanStack Table, Zustand for UI state, and Playwright end-to-end tests in Arabic and English.",
            "Built geo-proximity teacher search, pricing logic and a contact-request flow that hides teacher phone numbers until a request is accepted.",
            "Rebuilt the first Nuxt 3 version in Next.js 16 (next-intl, Auth.js v5, CASL roles, Tailwind 4, shadcn/ui) with AI-assisted development that I planned and reviewed.",
            "Set up CI/CD on GitHub Actions: lint, build and HTTP integration tests against a real PostgreSQL before every Vercel deploy; the full stack also runs with Docker.",
        ],
        tags: ["Next.js 16", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Open source"],
        image: {
            src: "/covers/zads.svg",
            alt: "Zads education platform landing page",
        },
        caseStudy: "/projects/zads",
        liveUrl: "https://zads.app",
    },
    {
        slug: "sitesonar",
        title: "SiteSonar",
        category: "freelance",
        employer: "Own product",
        role: "Full-Stack Engineer",
        description:
            "My own idea and build: a free bilingual website checker that audits speed, security, exposed secrets, Google visibility and outdated frameworks, with report summaries written by a self-hosted LLM (Ollama). Next.js 16 and React 19 with server components and no UI library, TypeScript, Prisma on Neon PostgreSQL, 1,000+ Vitest tests, on my own Linux VPS.",
        contributions: [
            "Eight audit areas, including Arabic support, page quality, server setup, and Vue, Nuxt and React versions checked against the official end-of-support dates.",
            "An SSRF-safe fetcher with rate limiting for scanning other people's sites.",
            "Bilingual reports with share links and badges, AI summaries and an assistant running on my own server, a GitHub-login admin, and Caddy on my VPS.",
        ],
        tags: ["Next.js 16", "TypeScript", "Prisma", "Neon PostgreSQL", "Ollama", "Vitest", "Caddy"],
        caseStudy: "/projects/sitesonar",
        liveUrl: "https://check.webdivs.com",
    },
    {
        slug: "fleet-billing",
        featured: true,
        title: "Fleet Billing (lite)",
        category: "freelance",
        employer: "Open-source project",
        period: "2026",
        role: "Full-Stack Engineer",
        description:
            "Subscriptions and billing for a school-bus operator: operators manage buses and trips and see revenue and seat utilization, while parents pick a plan and pay through Stripe Checkout. A portfolio project with synthetic seed data and Stripe in test mode; source is public on GitHub.",
        contributions: [
            "Built the web app on Next.js 16 App Router: Server Components for stats, tables, and subscriptions, a Server Action for checkout, and client components for the fleet editor and plan picker, in Arabic and English with RTL via next-intl.",
            "Built the NestJS API with global auth and role guards, class-validator DTOs, and pure, unit-tested pricing in integer cents (monthly and term plans with sibling discounts).",
            "Modeled the data with Prisma on Supabase Postgres and used Row Level Security for parent-scoped subscription reads; roles come from a profiles table, never from user metadata.",
            "Integrated Stripe Checkout with a signed webhook that verifies the signature, cross-checks the charged amount, and activates the subscription once per event id.",
            "Covered pricing, the webhook, and HTTP e2e with Vitest and web smoke with Playwright; GitHub Actions runs lint, typecheck, tests, migrations, seed, and a Docker build before the Vercel deploys.",
        ],
        tags: ["Next.js 16", "NestJS", "Prisma", "Supabase RLS", "Stripe", "Vitest", "Playwright", "Arabic/English"],
        image: {
            src: "/covers/fleet-billing.svg",
            alt: "Fleet Billing operator dashboard with revenue, seat utilization, and the bus list",
        },
        caseStudy: "/projects/fleet-billing",
        liveUrl: "https://fleet-billing.vercel.app",
    },
    {
        slug: "yanfaa",
        featured: true,
        title: "Yanfaa",
        category: "freelance",
        employer: "Freelance client project",
        role: "Frontend Developer",
        description:
            "A full redesign of the Yanfaa website, an Arabic online learning platform, which I implemented as responsive HTML and CSS.",
        contributions: [
            "Redesigned the interface across the site and implemented it as responsive HTML and CSS layouts for desktop and mobile.",
            "Kept frontend performance in scope throughout the redesign.",
        ],
        tags: ["HTML", "CSS", "Responsive design", "Performance"],
        image: {
            src: "/projects/yanfaa/home.jpg",
            alt: "Current Yanfaa public website homepage in Arabic",
        },
        imageCaption:
            "Current public website captured in September 2026; it may differ from the UI redesign delivered for this project.",
        liveUrl: "https://yanfaa.com/",
    },
    {
        slug: "wellpal",
        title: "Wellpal",
        category: "freelance",
        employer: "Freelance client project",
        role: "Frontend Developer",
        description:
            "A custom storefront on the Sylius commerce platform for WellPal, a health and wellness store, shaped around the customer's shopping journey.",
        contributions: [
            "Built the custom storefront frontend on Sylius.",
            "Shaped the storefront interface from UX research and the client's business goals.",
        ],
        tags: ["Sylius", "E-commerce", "Storefront UX"],
        image: {
            src: "/projects/wellpal/home.jpg",
            alt: "Current WellPal Web SA storefront homepage",
        },
        imageCaption:
            "Current public storefront captured in September 2026; it may differ from the custom Sylius storefront UX delivered for this project.",
        liveUrl: "https://sa.wellpal.net/en/",
    },
    {
        slug: "fundseer",
        title: "FundSeer",
        category: "freelance",
        employer: "Freelance client project",
        role: "Frontend Developer",
        description:
            "Marketing websites and a secure investor dashboard for FundSeer, built with performance and scalability in mind.",
        contributions: [
            "Built the marketing websites.",
            "Developed the secure dashboard investors sign in to.",
            "Worked on frontend performance and scalability as the product grew.",
        ],
        tags: ["Marketing websites", "Investor dashboard", "Security", "Performance", "Scalability"],
        image: {
            src: "/covers/fundseer.svg",
            alt: "FundSeer growth chart cover illustration",
        },
    },
    {
        slug: "kadouscope",
        title: "Kadouscope",
        category: "freelance",
        employer: "Freelance client project",
        role: "Frontend Developer",
        description:
            "A frontend overhaul of a complex React analytics dashboard: faster rendering, responsive layouts, and one consistent look.",
        contributions: [
            "Overhauled the frontend of a complex analytics dashboard in React.",
            "Improved rendering speed, responsive behavior, and visual consistency across the dashboard.",
        ],
        tags: ["React", "Analytics", "Responsive design", "Rendering"],
        image: {
            src: "/covers/kadouscope.svg",
            alt: "Kadouscope analytics globe cover illustration",
        },
    },
    {
        slug: "movex",
        title: "Movex",
        category: "freelance",
        employer: "Freelance client project",
        period: "2020",
        role: "Frontend Developer",
        description:
            "A shipment-tracking interface for a logistics company, connected to its tracking API.",
        contributions: [
            "Built the responsive frontend views for shipment tracking.",
            "Integrated the shipment-tracking API into the interface.",
        ],
        tags: ["Logistics", "Shipment tracking", "API integration", "Responsive design"],
        image: {
            src: "/covers/movex.svg",
            alt: "Movex shipment route cover illustration",
        },
    },
    {
        slug: "corefresh",
        title: "Corefresh",
        category: "freelance",
        employer: "Webdivs client project",
        role: "Web Developer",
        description:
            "A bilingual export website for Corefresh, an Egyptian exporter of fresh and frozen produce.",
        contributions: [
            "26 products in four categories, with a block showing what is in season this month.",
            "A request guide that helps importers prepare a complete FOB or CIF quote email.",
            "Every page in English and Arabic, with right-to-left layout.",
        ],
        tags: ["Export website", "Catalogue", "Quote request", "Arabic/English RTL"],
        image: {
            src: "/projects/clients/corefresh.jpg",
            alt: "Corefresh home page with the headline Grown in the Nile sun, packed for global ports, and a Request FOB / CIF quote button",
        },
        liveUrl: "https://corefresh-eg.com/",
    },
    {
        slug: "agromoon",
        title: "Agromoon",
        category: "freelance",
        employer: "Webdivs client project",
        role: "Web Developer",
        description:
            "A bilingual export website for Agromoon, an Egyptian exporter of fresh produce.",
        contributions: [
            "14 citrus, fruit and vegetable products in a searchable catalogue.",
            "A month-by-month view of when each crop is in season, plus pages on sorting, sizing and packing.",
            "A three-step quote request, in English or Arabic.",
        ],
        tags: ["Export website", "Searchable catalogue", "Seasons", "Arabic/English RTL"],
        image: {
            src: "/projects/clients/agromoon.jpg",
            alt: "Agromoon home page for an Egyptian fresh produce exporter",
        },
        liveUrl: "https://agromoon-eg.com/",
    },
    {
        slug: "green-hand",
        title: "Green Hand Egypt",
        category: "freelance",
        employer: "Webdivs client project",
        role: "Web Developer",
        description:
            "A bilingual agricultural export website for Green Hand Egypt.",
        contributions: [
            "The full export range in one structured catalogue, with specifications and packing options.",
            "The company's farm-to-shipment process, explained for international buyers.",
            "A detailed quote request, in English or Arabic with right-to-left layout.",
        ],
        tags: ["Export website", "Catalogue", "Quote request", "Arabic/English RTL"],
        image: {
            src: "/projects/clients/green-hand.jpg",
            alt: "Green Hand Egypt home page for an agricultural exporter",
        },
        liveUrl: "https://greenhandegypt.com/",
    },
    {
        slug: "7i-gears",
        title: "7i-Gears Africa Expo",
        category: "freelance",
        employer: "Webdivs client project",
        role: "Web Developer",
        description:
            "A bilingual event website for 7i-Gears Africa Expo, a multi-sector industrial expo.",
        contributions: [
            "A structured exhibitor directory and programme discovery.",
            "Registration journeys that collect interest from exhibitors and trade visitors.",
            "English and Arabic, with right-to-left layout.",
        ],
        tags: ["Event website", "Exhibitor directory", "Registration", "Arabic/English RTL"],
        image: {
            src: "/projects/clients/7igears.jpg",
            alt: "7i-Gears Africa Expo home page",
        },
        liveUrl: "https://7igears.com/",
    },
];
