export interface StackItem {
    name: string;
    role: string;
}

export interface Challenge {
    title: string;
    solution: string;
}

export interface Impact {
    metric: string;
    value: string;
}

export interface Project {
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    heroImage: string;
    screenshots: { src: string; alt: string }[];
    problem: string;
    architecture: string;
    architectureDiagram?: string;
    stack: StackItem[];
    challenges: Challenge[];
    impact: Impact[];
    businessImpact: string[];
    keyDecisions: { decision: string; justification: string }[];
    role: string;
    /** When the work happened, e.g. "Jan 2025 – present". */
    period?: string;
    /** One line on team context: who else was involved, what I owned. */
    team?: string;
    /** Three to five sentences: product, my role, headline result. Shown before the problem statement. */
    summary?: string;
    /** What I personally owned versus the rest of the team. */
    scope?: string;
    /** Leadership and team impact, for lead roles. */
    leadership?: string;
    /** What I would do differently. */
    reflection?: string;
    /** Provenance of the screenshots (demo tenant, public site, sample data). */
    screenshotNote?: string;
    featured: boolean;
    order: number;
    liveUrl?: string;
    githubUrl?: string;
}

export const projects: Project[] = [
    {
        slug: "routz",
        title: "Routz",
        subtitle: "Fleet management and school transportation for operators, drivers, and families",
        description:
            "Schoolz's cloud platform for school and corporate transport, serving 360 schools and 3,800+ riders: trips, routes, live vehicle tracking, subscriptions, and operator-to-driver-to-passenger communication. I lead a small engineering team and built live trip tracking, in-app chat and the operations-management module across backend, web and mobile.",
        tags: ["Vue 3", "Laravel", "Node.js Socket.IO", "Flutter", "GPS tracking", "In-app chat", "CASL", "Arabic/English"],
        heroImage: "/projects/routz/dashboard-overview.jpg",
        screenshots: [
            {
                src: "/projects/routz/dashboard-overview.jpg",
                alt: "Operator dashboard: today's trips, passengers, subscriptions and invoices, a priority queue, and the live map",
            },
            {
                src: "/projects/routz/live-tracking.jpg",
                alt: "Live tracking: active trips list with the socket status, filters by school, government and direction, and the vehicle map",
            },
            {
                src: "/projects/routz/manage-operations.jpg",
                alt: "Manage operations: daily trips with captain, vehicle, status and schedule, plus unassigned passengers and requests queues",
            },
            {
                src: "/projects/routz/subscriptions.jpg",
                alt: "Subscriptions: package, billing period, amount, approval status and end date per family",
            },
            {
                src: "/projects/routz/payment-methods.jpg",
                alt: "Payment methods: offline methods that require approval next to online gateways for cards, wallets and installments",
            },
            {
                src: "/projects/routz/pay-link-settings.jpg",
                alt: "Pay link settings: each operator gets a public pay portal URL and can require a verification code",
            },
            {
                src: "/projects/routz/pay-portal.jpg",
                alt: "The public pay portal where a parent opens their balance with a phone number and pays online",
            },
            {
                src: "/projects/routz/dashboard-arabic.jpg",
                alt: "The same dashboard in Arabic, fully mirrored for right-to-left reading",
            },
            {
                src: "/projects/routz/mobile-apps.png",
                alt: "The passenger app with today's trips and the captain app after a completed trip, from routz.me",
            },
        ],
        screenshotNote:
            "Dashboard screens are from the production operator app of a live tenant, captured in November 2026 outside school hours. Parent, child and driver names and plate numbers are pixelated. The mobile screens are from the public site at routz.me.",
        role: "Senior Full-Stack Engineer at Schoolz",
        period: "Jan 2025 – present",
        team: "I lead a small engineering team alongside hands-on full-stack work; involved from day one in planning the product and choosing its stack. Part-time consulting alongside Untap until Apr 2026, full-time since May 2026.",
        summary:
            "Routz is Schoolz's cloud platform for school and corporate transport in Egypt and the region. Operators plan routes and trips, follow vehicles live, and sell subscriptions to families; drivers and passengers use the Routz and Routz Captain mobile apps. I joined in January 2025, was involved from day one in planning the product and choosing its stack, and lead a small engineering team alongside hands-on work. I built live trip tracking and in-app chat across backend, web and mobile, and the operations-management module end to end.",
        featured: true,
        order: 1,
        problem:
            "A school or company transport team runs many daily trips. Drivers, stops, and riders change every week. The control room needs one live view of every active vehicle. Families want to know where the bus is and to subscribe without calling the office. Drivers need clear instructions trip by trip. Everything has to work in Arabic and English, because operators and families are in Egypt and the Gulf.\n\nI joined in January 2025 and was involved from day one in planning the product and choosing its stack. The real-time features and the operator dashboards were designed together.",
        architecture:
            "Routz has four parts. The web dashboards are Vue 3 (JavaScript): a super-admin dashboard for Schoolz and a client dashboard for each operator, built on one shared component library. Every screen works in Arabic (right-to-left) and English. The backend is a Laravel API on MySQL and Redis. The rider and driver apps are Flutter, with Firebase notifications.\n\nLive data comes from a separate Node.js Socket.IO service. The driver app pushes GPS positions, and the service sends them to the dashboards and the rider app. The same channel carries the in-app chat between operators, riders, and drivers. I built live tracking and chat across all four parts.\n\nI also built the operations-management module end to end. Each client's team follows riders, trips, drivers, and expiring subscriptions, with analytics. A full subscription flow in the dashboard covers riders who don't use the mobile apps. The dashboards use role-based access control (CASL) and Sentry error monitoring. GitHub Actions pipelines run tests, security checks, and deployments.",
        architectureDiagram: `Vue 3 dashboards (JavaScript, Arabic/English)
        ├── Super-admin dashboard (Schoolz) · Client dashboards (operators)
        └── Shared components · CASL roles · Sentry
                    │  REST                        │  socket events
                    ▼                              ▼
Laravel API (MySQL, Redis)          Node.js Socket.IO service
        ├── Trips · riders · drivers        ├── Live GPS: driver app → dashboards and rider app
        └── Subscriptions · analytics       └── In-app chat: operators ↔ riders ↔ drivers
                    │
                    ▼
Flutter rider and driver apps · Firebase notifications`,
        stack: [
            {
                name: "Vue 3 (JavaScript)",
                role: "Super-admin and client dashboards, one shared component library",
            },
            {
                name: "Laravel",
                role: "API on MySQL and Redis: trips, riders, drivers, subscriptions, analytics",
            },
            {
                name: "Node.js and Socket.IO",
                role: "Live trip and driver-location updates, in-app chat",
            },
            {
                name: "Flutter and Firebase",
                role: "Rider and driver apps with notifications; I added the tracking and chat features",
            },
            {
                name: "CASL and Sentry",
                role: "Role-based access control and error monitoring for the dashboards",
            },
            {
                name: "GitHub Actions",
                role: "PHPUnit and Vitest tests, security tests, secret scanning, staging and production deploys",
            },
        ],
        scope:
            "I lead a small engineering team and work hands-on across the stack. Mine: live trip tracking and in-app chat across the Socket.IO service, Laravel API, Vue dashboard, and Flutter apps; the operations-management module end to end; the dashboard subscription flow, front and back; role-based access control; Sentry; and the GitHub Actions pipelines, which I co-built and extended. Colleagues built the first phase of subscriptions on the backend and in the mobile apps, and the mobile developer reviews my Flutter code.",
        leadership: "Lead a small engineering team alongside hands-on work. The team started at five engineers and is smaller now. I take part in product planning and technical decisions, and I review code across web, backend, and mobile.",
        challenges: [
            {
                title: "A live view of every active trip",
                solution: "Built live trip tracking across the Socket.IO service, Laravel API, Vue dashboard, and Flutter apps, so operators follow vehicles as they move.",
            },
            {
                title: "Chat between operators, riders, and drivers",
                solution: "Built the in-app chat over the same socket layer, across backend, web, and mobile, so a question about a late bus reaches the driver and the office at once.",
            },
            {
                title: "One place to run daily operations",
                solution: "Built the operations-management module end to end (Vue and Laravel API): each client's team follows riders, trips, drivers, and expiring subscriptions, with analytics.",
            },
            {
                title: "Riders who don't use the mobile apps",
                solution: "Built a full subscription flow in the dashboard, front and back, so operators can subscribe and renew those riders without leaving the dashboard.",
            },
            {
                title: "Safe access and a reliable pipeline",
                solution: "Added role-based access control (CASL) and Sentry monitoring, and co-built the GitHub Actions pipelines: tests, security checks, and deployments.",
            },
            {
                title: "One interface in two directions",
                solution: "Shared Vue components handle right-to-left layout and translation, so every new screen is bilingual by default.",
            },
        ],
        impact: [
            {
                metric: "Live operations",
                value: "GPS visibility into active trips and driver locations",
            },
            {
                metric: "Communication",
                value: "In-app chat between operators, riders, and drivers, used daily",
            },
            {
                metric: "Operations",
                value: "Riders, trips, drivers, expiring subscriptions, and analytics in one module",
            },
            {
                metric: "Delivery",
                value: "Tests, security checks, and deployments run on every pull request",
            },
        ],
        businessImpact: [
            "Gives the control room a live view of active trips and driver locations.",
            "Puts operators, riders, and drivers in one chat thread per trip.",
            "Lets operators handle riders who don't use the mobile apps in the same dashboard.",
            "Serves operators and families in Arabic or English from the same code.",
        ],
        keyDecisions: [
            {
                decision: "A Socket.IO service instead of polling",
                justification: "Live positions and chat are the core of the operator experience; a push channel keeps the map current without hammering the API.",
            },
            {
                decision: "One shared component library for both dashboards",
                justification: "Super-admin and client screens share tables, forms, and map widgets, so right-to-left and translation are solved once.",
            },
            {
                decision: "A dashboard subscription flow for riders without the app",
                justification: "Riders who do not use the mobile apps can still subscribe, so operators handle every rider in the same dashboard.",
            },
            {
                decision: "Mapping and geocoding APIs rather than a custom map stack",
                justification: "Route planning and stop search depend on accurate geocoding; the APIs let the team focus on the workflows around the map.",
            },
        ],
        liveUrl: "https://routz.me",
    },
    {
        slug: "untap",
        title: "Untap",
        subtitle: "Multi-tenant platform for innovation programs, competitions, hackathons, and grants",
        description:
            "SaaS platform for innovation programs, competitions, hackathons and grants, with courses, mentorship and events, serving 120+ organizations and 1M+ participants. One Vue 3 codebase serves the super-admin, the client dashboard and each client's portal on its own domain. I joined as Senior Frontend Engineer and led the frontend team from January 2025.",
        tags: ["Vue 3", "Multi-tenant SaaS", "SurveyJS", "GrapesJS", "AI screening", "Stripe", "ISO 27001"],
        heroImage: "/projects/untap/tour-admin-overview.png",
        screenshots: [
            {
                src: "/projects/untap/tour-admin-overview.png",
                alt: "Platform overview for one client: users, participants, programs, submissions, and traffic sources",
            },
            {
                src: "/projects/untap/form-builder.png",
                alt: "The customized SurveyJS submission-form builder inside a program round, from the production admin",
            },
            {
                src: "/projects/untap/tour-site-builder.png",
                alt: "Page builder on GrapesJS with the AI page builder that drafts a public page from a prompt",
            },
            {
                src: "/projects/untap/tour-submissions.png",
                alt: "Submissions in a hackathon round with progress, average score, and rank per entry",
            },
            {
                src: "/projects/untap/tour-judge-view.png",
                alt: "Judge view: scoring a submission against the evaluation form next to the entry preview",
            },
            {
                src: "/projects/untap/tour-rounds-evaluation.png",
                alt: "Program rounds with submission, evaluation, qualification, screening, and proctor settings",
            },
            {
                src: "/projects/untap/tour-round-analysis.png",
                alt: "Round analysis: exportable charts across submission answers",
            },
            {
                src: "/projects/untap/tour-participant-view.png",
                alt: "A client's public portal on its own subdomain, themed per client",
            },
            {
                src: "/projects/untap/tour-applying.png",
                alt: "Participant view: applying to a program through the configured submission form",
            },
            {
                src: "/projects/untap/tour-spin-up-platform.png",
                alt: "Creating a new client platform: title, language, timezone, and subdomain or custom domain",
            },
        ],
        screenshotNote:
            "The form builder screenshot is from the production admin. The other screens are from Untap's public product tour at untap.tech and show sample data.",
        role: "Senior Frontend Engineer & Team Lead at Untap",
        period: "Dec 2022 – Apr 2026",
        team:
            "Senior Frontend Engineer from Dec 2022; Frontend Team Lead from Jan 2025 (about four engineers): architecture decisions, code reviews, coaching, and owning critical production issues.",
        summary:
            "Untap gives organizations one platform to run innovation programs, competitions, hackathons, and grants, with courses, mentorship, and events. It serves 120+ organizations and 1M+ participants, and each client gets its own branded portal on its own domain. I joined in December 2022 as Senior Frontend Engineer and led the frontend team from January 2025 until I left in April 2026. My work covered the builders, the AI features, a Node.js service for per-client SEO, and the mentorship module. It also covered performance and the frontend fixes for the external ISO 27001:2022 audit.",
        featured: true,
        order: 2,
        problem:
            "An innovation office, a hackathon organizer, and a national award run very different programs. All of them need the same building blocks: a branded portal, a submission form, rounds of evaluation with judges, and reporting. Untap had to serve 120+ organizations from one product, each with its own theme, roles, domain, and configuration.\n\nOn the frontend that meant one codebase for three experiences and builders that program teams could use without developers. It also meant screens that stayed fast as the data grew.",
        architecture:
            "One Vue 3 codebase (JavaScript) serves the super-admin, the client dashboard, and each client's portal on its own domain. At boot the app reads the domain and routes into the right experience. Each tenant loads its own theme, permission roles, and runtime configuration, so 120+ organizations run from the same build.\n\nProgram teams set up their programs with two builders that I customized heavily. The form builder on SurveyJS handles submission and judging forms. The page builder on GrapesJS cut landing pages from days of coding to hours. With the backend team I added AI features on top: forms and pages generated or edited from a prompt, and criteria-based screening of submissions before manual judging. I also built the mentorship module and, with the backend team, its integrations: Google Meet for sessions, Google Calendar for events, and Stripe for paid submissions.\n\nSearch and link previews needed per-client meta and Open Graph data, which a client-rendered Vue app cannot serve. The requirement arrived midway through the project. The options were to rebuild the portal in Next.js or to add a server-side layer. I proposed the second and wrote the Node.js service myself. It renders each platform's and program's meta and Open Graph data into the Vue pages on request.\n\nFor performance I virtualized the submissions table, the heaviest screen, with settings for on-demand columns and lighter API payloads agreed with the backend. I also cut the CI build from 7 to about 3.5 minutes. For the external ISO 27001:2022 audit I fixed 10+ frontend findings. Auth tokens moved from localStorage to HTTP-only cookies, and outdated or untrusted packages were updated or replaced.",
        architectureDiagram: `One Vue 3 codebase (JavaScript), routed by domain at boot
        ├── Super-admin (Untap staff)
        ├── Client dashboard (per tenant: theme · roles · runtime config)
        └── Client portal (on the client's own domain)
                    │
        ┌───────────┴───────────┐
   SurveyJS form builder    GrapesJS page builder
   (submission · judging)   (landing pages)
        └───────────┬───────────┘
          AI: generate from a prompt · screen submissions
                    │
   Node.js SEO service: meta and Open Graph per platform and program
   Google Meet · Google Calendar · Stripe · HTTP-only cookie auth`,
        stack: [
            {
                name: "Vue 3 and Vite (JavaScript)",
                role: "One codebase for the super-admin, the client dashboard, and each client's portal",
            },
            {
                name: "SurveyJS",
                role: "Heavily customized form builder for submission and judging forms",
            },
            {
                name: "GrapesJS",
                role: "Customized page builder for client landing pages",
            },
            {
                name: "AI features",
                role: "Prompt-to-form and prompt-to-page, and criteria-based screening, built with the backend team",
            },
            {
                name: "Node.js",
                role: "Server-side service that renders per-client meta and Open Graph data into the Vue pages",
            },
            {
                name: "Google Meet, Google Calendar, Stripe",
                role: "Mentorship sessions, events, and paid submissions",
            },
        ],
        scope:
            "I joined as Senior Frontend Engineer, helped plan the dashboard and choose its stack, and led the frontend team from January 2025 while staying hands-on. My own work: the builders, the AI features (with the backend team), the Node.js SEO service, the mentorship module, the submissions table and CI work, and the frontend security fixes. The team I led built courses and events. The backend team built the services and the AI models, and I integrated them. Teammates wrote the frontend tests.",
        leadership:
            "Led the frontend team (about four engineers) from January 2025: architecture decisions, code reviews, and coaching, while staying hands-on and owning critical production issues.",
        challenges: [
            {
                title: "120+ organizations from one codebase",
                solution: "One Vue 3 codebase for three experiences, routed by domain, with per-client theming, permission roles, and runtime configuration loaded per tenant.",
            },
            {
                title: "Builders that non-developers can use",
                solution: "Customized SurveyJS and GrapesJS heavily. With the backend team, added AI so program teams generate a form or page from a prompt and screen submissions before judges see them.",
            },
            {
                title: "Per-client SEO without a rewrite",
                solution: "The requirement arrived midway through the project. Instead of rebuilding the portal in Next.js, I proposed and wrote a Node.js service that renders each platform's and program's meta and Open Graph data into the Vue pages on request.",
            },
            {
                title: "The heaviest screen and a slow pipeline",
                solution: "Virtualized the submissions table, added settings for on-demand columns, and agreed lighter API payloads with the backend team; cut the CI build from 7 to about 3.5 minutes.",
            },
            {
                title: "Passing the frontend part of an ISO 27001:2022 audit",
                solution: "Fixed 10+ findings of the external audit: moved auth tokens from localStorage to HTTP-only cookies and updated or replaced outdated and untrusted packages.",
            },
            {
                title: "Mentorship, events, and paid submissions",
                solution: "Built the mentorship module and, with the backend team, its Google Meet, Google Calendar, and Stripe integrations.",
            },
        ],
        impact: [
            {
                metric: "Organizations served",
                value: "120+ organizations and 1M+ participants on one codebase",
            },
            {
                metric: "CI build time",
                value: "From 7 to about 3.5 minutes",
            },
            {
                metric: "Security",
                value: "10+ frontend findings of the external ISO 27001:2022 audit fixed",
            },
            {
                metric: "Program authoring",
                value: "Landing pages in hours instead of days; forms and pages from a prompt",
            },
        ],
        businessImpact: [
            "Lets Untap onboard a new client as configuration, not a new deployment.",
            "Lets program teams build forms and landing pages themselves, with AI drafting the first version.",
            "Gives every client portal its own search and link-preview data without a rewrite.",
            "Opened paid submissions as a revenue option for clients through Stripe.",
        ],
        keyDecisions: [
            {
                decision: "One codebase, routed by domain",
                justification: "The super-admin, the dashboard, and the portals share components and tenant configuration; three apps would have tripled the work on every feature.",
            },
            {
                decision: "Customize established builders instead of writing our own",
                justification: "SurveyJS and GrapesJS already solve schema editing and drag-and-drop layout; our effort went into tenant theming, program logic, and the AI features on top.",
            },
            {
                decision: "A Node.js service for per-client SEO instead of moving to Next.js",
                justification: "It solved the requirement without rewriting a working portal, and kept the rest of the team on the stack they knew.",
            },
            {
                decision: "HTTP-only cookies over localStorage for auth",
                justification: "Tokens in localStorage are readable by any injected script; cookies the browser controls closed the finding raised in the audit.",
            },
        ],
        reflection:
            "Auth tokens lived in localStorage for the first years and the ISO audit forced the move to HTTP-only cookies. I would make that the default on day one, together with a dependency-audit step in CI, so security work is routine instead of a certification sprint.",
        liveUrl: "https://untap.tech",
    },
    {
        slug: "zads",
        title: "Zads",
        subtitle: "Local tutoring marketplace for Egypt, built and run alone",
        description:
            "A local tutoring marketplace for Egypt, in Arabic (RTL) and English, used by about 1,000 teachers and parents since launch. Learners and parents find teachers in their own city and area and agree directly on where the lesson happens; the platform's job is discovery and safe first contact. Own product, built alongside employment.",
        tags: [
            "Next.js 16",
            "React",
            "TypeScript",
            "Node.js",
            "PostgreSQL",
            "Prisma",
            "Playwright",
            "Docker",
        ],
        heroImage: "/projects/zads/landing-page.png",
        screenshots: [
            {
                src: "/projects/zads/landing-page.png",
                alt: "Zads education platform landing page",
            },
            {
                src: "/projects/zads/teacher-dashboard.png",
                alt: "Zads teacher dashboard",
            },
            {
                src: "/projects/zads/parent-dashboard.png",
                alt: "Zads parent dashboard in Arabic",
            },
            {
                src: "/projects/zads/parent-requests.png",
                alt: "Zads parent tutoring requests",
            },
            {
                src: "/projects/zads/dependents-list.png",
                alt: "Zads parent student profiles",
            },
        ],
        role: "Founder & Full-Stack Engineer (Own product)",
        period: "Jan 2026 – present",
        team: "Built and run alone, alongside employment. AI-assisted development that I plan and review.",
        featured: true,
        order: 3,
        problem:
            "Families need a way to find nearby teachers and ask for lessons, and teachers need a place to present their subjects. Zads brings teacher discovery, location-aware search, pricing logic, and a contact-request flow into one product, with zero commission and with teacher phone numbers protected until a request is accepted.",
        architecture:
            "A Next.js 16 App Router app (TypeScript, 42 routes) on Vercel serves four role areas: visitor, client, teacher, and admin. Every route lives under /[locale]. next-intl handles Arabic (right-to-left) and English, Auth.js v5 handles phone-and-password sign-in, and CASL handles roles. The app reaches a Node.js and Express API through a same-origin proxy, so the browser never sees the API origin or a long-lived token. The API uses Prisma on PostgreSQL (Neon), zod validation, role guards, and Firebase push notifications.\n\nPrivacy is a contract. The API never returns a teacher's phone number until a contact request is accepted. It uses a response allowlist and a masking layer, and tests assert it per endpoint. Contact requests follow a small state machine: pending, then accepted or rejected. Creating one is idempotent, so a double tap never makes two requests.\n\nThe first version, in January 2026, was two Nuxt 3 and Vuetify apps. I rebuilt it as one Next.js 16 app, with AI-assisted development that I planned and reviewed. The migration is finished, and the old apps are archived in the repository.",
        architectureDiagram: `Web app (Next.js 16 App Router on Vercel)
        ├── /[locale]/public · client · teacher · admin
        └── Auth.js v5 · CASL · next-intl (ar RTL / en)
                    │  same-origin proxy, session JWT as Bearer
                    ▼
        Node.js and Express API (zod · role guards · privacy allowlist)
                    │
                    ▼
        Prisma and PostgreSQL (Neon) · Firebase push`,
        stack: [
            {
                name: "Next.js 16 App Router, React 19, TypeScript",
                role: "One web app for visitors, clients, teachers, and admins",
            },
            {
                name: "next-intl, Auth.js v5, CASL",
                role: "Arabic and English routing, sign-in, role-based access",
            },
            {
                name: "Node.js and Express",
                role: "REST API with zod validation and a privacy allowlist",
            },
            {
                name: "Prisma and PostgreSQL (Neon)",
                role: "Data layer with migrations",
            },
            {
                name: "Firebase",
                role: "Push notifications",
            },
            {
                name: "GitHub Actions, Playwright, Docker",
                role: "CI, browser tests in two locales, and a one-command local stack",
            },
        ],
        challenges: [
            {
                title: "Finding nearby teachers",
                solution: "Built geo-proximity teacher search by city and area, with filters by subject and stage.",
            },
            {
                title: "Pricing logic",
                solution: "Built the pricing logic teachers use for different lesson arrangements; it is live, and prices are hidden in the interface for a business reason.",
            },
            {
                title: "Safe first contact",
                solution: "Built a contact-request flow that hides teacher phone numbers until a request is accepted, with an idempotent state machine and privacy tests per endpoint.",
            },
            {
                title: "Rebuilding without breaking it",
                solution: "Rebuilt the Nuxt 3 version in Next.js 16 feature by feature, with the old app as the behavior reference, and hardened the API at the same time.",
            },
            {
                title: "Shipping alone with confidence",
                solution: "CI on GitHub Actions runs lint, build, and HTTP integration tests against a real PostgreSQL before every Vercel deploy; Playwright covers the main flows in Arabic and English, and the full stack runs with Docker.",
            },
        ],
        impact: [
            {
                metric: "Users",
                value: "About 1,000 teachers and parents since launch",
            },
            {
                metric: "Teacher discovery",
                value: "Location-aware search by city and area",
            },
            {
                metric: "Privacy",
                value: "Teacher phone numbers hidden until a request is accepted",
            },
            {
                metric: "Delivery",
                value: "Integration tests on a real PostgreSQL before every deploy",
            },
        ],
        businessImpact: [
            "Connects families with nearby teachers, with zero commission.",
            "Protects teachers' phone numbers until they accept a request.",
            "Serves Arabic- and English-speaking users from one codebase.",
        ],
        keyDecisions: [
            {
                decision: "One Next.js app instead of two Nuxt apps",
                justification: "Visitor, client, teacher, and admin flows shared auth, API clients, and i18n, so one app with per-role layouts removed the duplication.",
            },
            {
                decision: "A same-origin proxy to the API",
                justification: "The browser never sees the API origin or a long-lived token, and there is no CORS to manage.",
            },
            {
                decision: "Privacy as an API contract",
                justification: "An explicit response allowlist and masking, asserted by tests, is safer than hiding fields in the interface.",
            },
        ],
        reflection: "Rebuilding the whole frontend was a big step for a solo project. It paid off because I wrote the API tests first and kept the old app running as the reference.",
        liveUrl: "https://zads.app",
        githubUrl: "https://github.com/SayedEsmail/zads",
    },
    {
        slug: "sitesonar",
        title: "SiteSonar",
        subtitle: "A free bilingual website checker with AI-written report summaries",
        description:
            "My own idea and build: a free website checker in Arabic and English. It audits speed, security, exposed secrets, Google visibility, and outdated frameworks, with report summaries written by a self-hosted LLM (Ollama). Next.js 16, TypeScript, Prisma on Neon PostgreSQL, 1,000+ Vitest tests, on my own Linux VPS.",
        tags: ["Next.js 16", "TypeScript", "Prisma", "Neon PostgreSQL", "Ollama", "Vitest", "Caddy"],
        heroImage: "/projects/sitesonar/home.png",
        screenshots: [
            {
                src: "/projects/sitesonar/home.png",
                alt: "SiteSonar home page: enter a site address and get a free check in one minute",
            },
            {
                src: "/projects/sitesonar/sample-top.png",
                alt: "The built-in sample report for example-shop.com: 18 problems grouped as urgent, important, and improve, with a radar of the eight audit areas",
            },
            {
                src: "/projects/sitesonar/sample-speed.png",
                alt: "The speed section of the sample report: four problems, each with a measured value, a plain explanation, and a target",
            },
            {
                src: "/projects/sitesonar/sample-ar.png",
                alt: "The same sample report in Arabic, fully mirrored for right-to-left reading",
            },
        ],
        screenshotNote: "Screenshots of the public site at check.webdivs.com. The report shown is the built-in sample for a made-up site, not a real scan.",
        role: "Founder & Full-Stack Engineer (Own product)",
        team: "Designed and built alone.",
        summary:
            "SiteSonar checks a public website and explains what is wrong with it in plain language, in Arabic or English. A visitor enters an address, gets a report in about a minute with no sign-up, and can share it by link. I came up with the idea, built the whole product, and run it on my own server.",
        featured: true,
        order: 4,
        problem:
            "Small business owners rarely know whether their site is slow, insecure, leaking secrets, invisible to Google, or running a framework that no longer gets security updates. Most checkers are English-only and written for developers. SiteSonar gives a bilingual report that a site owner can read and act on.",
        architecture:
            "A Next.js 16 app in TypeScript with Prisma on Neon PostgreSQL. A scan runs eight audit areas: speed, security, exposed data, Google visibility, Arabic support, page quality, server setup, and framework updates. The updates check compares Vue, Nuxt, and React versions with the official end-of-support dates.\n\nThe fetcher only reaches public sites and is built to resist SSRF. Private addresses and internal names are refused, and DNS is checked again at connect time. Redirects are followed manually and re-checked. Size, time, and request rate are capped.\n\nReports are bilingual, with share links and badges. Summaries and an assistant come from a self-hosted LLM (Ollama) on my own server, so no site content goes to a third-party AI service. A GitHub-login admin area manages scans. Caddy fronts the app on my own Linux VPS.",
        architectureDiagram: `Visitor ── enters a public site address
        │
        ▼
Next.js 16 app (TypeScript) on my Linux VPS, behind Caddy
        ├── SSRF-safe fetcher · rate limits
        ├── Eight audit areas → bilingual report · share link · badge
        └── Ollama (self-hosted LLM) → summaries and assistant
        │
        ▼
Prisma on Neon PostgreSQL`,
        stack: [
            { name: "Next.js 16 and TypeScript", role: "Web app, report pages, and API routes" },
            { name: "Prisma and Neon PostgreSQL", role: "Scan and report storage" },
            { name: "Ollama", role: "Self-hosted LLM for report summaries and the assistant" },
            { name: "Vitest", role: "1,000+ tests across the audit modules, fetcher, and reports" },
            { name: "Caddy on a Linux VPS", role: "Hosting on my own server" },
        ],
        challenges: [
            {
                title: "Scanning other people's sites safely",
                solution:
                    "Built an SSRF-safe fetcher: public addresses only, DNS re-checked at connect time, manual redirect handling, and caps on size, time, and request rate.",
            },
            {
                title: "Reports a site owner can read",
                solution:
                    "Eight audit areas behind one bilingual report, with plain-language summaries written by a self-hosted LLM, share links, and badges.",
            },
            {
                title: "Honest framework checks",
                solution:
                    "Compared the detected Vue, Nuxt, and React versions with official end-of-support dates, and report low confidence instead of guessing when the signals are weak.",
            },
            {
                title: "Keeping it trustworthy as it grows",
                solution:
                    "More than 1,000 Vitest tests cover the audit modules, the fetcher, and the reports.",
            },
        ],
        impact: [
            { metric: "Audit areas", value: "Eight, including Arabic support and framework end-of-support dates" },
            { metric: "Tests", value: "1,000+ Vitest tests" },
            { metric: "Languages", value: "Reports and summaries in Arabic and English" },
            { metric: "Hosting", value: "My own Linux VPS behind Caddy, with a self-hosted LLM" },
        ],
        businessImpact: [
            "Gives site owners a free, readable check of their site in about a minute.",
            "Keeps site content on my own server, with no third-party AI service.",
        ],
        keyDecisions: [
            {
                decision: "A self-hosted LLM instead of a paid AI API",
                justification:
                    "Summaries cost nothing per scan and the checked site's content never leaves my server.",
            },
            {
                decision: "Report uncertainty instead of guessing",
                justification:
                    "A wrong framework or version claim would make the whole report untrustworthy, so weak signals give an unknown or low-confidence result.",
            },
            {
                decision: "Run it on my own VPS",
                justification:
                    "It keeps costs low and lets the LLM run next to the app.",
            },
        ],
        liveUrl: "https://check.webdivs.com",
    },
    {
        slug: "fleet-billing",
        title: "Fleet Billing (lite)",
        subtitle: "Open-source school-bus subscription app",
        description:
            "An independent open-source demo, not Schoolz's billing system. Operators manage buses and trips and see revenue and seat utilization. Parents pick a plan, pay through Stripe Checkout, and see the subscription become active once the webhook confirms the payment. Next.js 16, NestJS, Prisma on Supabase with row-level security, Playwright, and Docker. Arabic and English with full right-to-left support. All data is synthetic and Stripe runs in test mode.",
        tags: ["Next.js 16", "NestJS", "Prisma", "Supabase RLS", "Stripe", "Vitest", "Playwright", "Arabic/English"],
        heroImage: "/projects/fleet-billing/operator-dashboard.png",
        screenshots: [
            {
                src: "/projects/fleet-billing/operator-dashboard.png",
                alt: "Fleet Billing operator dashboard with revenue, seat utilization, and the bus list",
            },
            {
                src: "/projects/fleet-billing/parent-plan.png",
                alt: "Fleet Billing parent plan picker with sibling discount and price preview",
            },
            {
                src: "/projects/fleet-billing/parent-plan-ar.png",
                alt: "Fleet Billing parent plan picker in Arabic with right-to-left layout",
            },
            {
                src: "/projects/fleet-billing/login.png",
                alt: "Fleet Billing login page with Operator and Parent demo buttons",
            },
        ],
        role: "Full-Stack Engineer (Open-source project)",
        featured: false,
        order: 5,
        problem:
            "A school-bus operator needs to manage buses and trips, see revenue and seat utilization, and collect subscription payments from parents without handling card data. Parents need to pick a plan for one or more children, pay online, and see when the subscription is active.\n\nThis is a demo. A seed script generates the data, Stripe runs in test mode, and the login signs in with one click as Operator or Parent (test card 4242 4242 4242 4242).",
        architecture:
            "Two apps in a pnpm workspace. The web app is Next.js 16 App Router on Vercel. A proxy handles locale and session refresh. Server Components render the operator stats, tables, and the parent's subscriptions. A Server Action starts checkout. Client components cover the fleet editor, the plan picker with its price preview, and login.\n\nThe API is NestJS 12, deployed as a Vercel function. An auth guard verifies Supabase access tokens against the project's JWKS, and a roles guard checks the role. It uses class-validator DTOs and has modules for buses, trips, children, subscriptions, stats, plans, and the Stripe webhook. Data lives in Supabase Postgres through Prisma 7, with Row Level Security on subscriptions.\n\nCheckout works in two steps. First, the Server Action asks the API to check that the children belong to the caller, price the order, store a PENDING subscription, and create a Checkout Session with an idempotency key. The browser is then redirected to Stripe. On checkout.session.completed, the webhook verifies the signature against the raw body and checks that the charged amount and currency match. It then marks the subscription ACTIVE for one month or one term and stores the event id in the same transaction, so retries do nothing.",
        architectureDiagram: `Browser (client components: login · fleet editor · plan picker)
        │
        ▼
Web app (Next.js 16 App Router on Vercel)
        ├── proxy.ts: locale + session refresh
        ├── Server Components: stats · tables · my subscription
        └── Server Action: startCheckout ──► Stripe Checkout
                    │                              │
                    ▼ Bearer JWT                   │ signed event
API (NestJS 12 as a Vercel function)               │
        ├── AuthGuard (JWKS) → RolesGuard           │
        ├── buses · trips · children · stats · plans│
        ├── pricing.ts (pure, unit-tested)          │
        └── POST /stripe/webhook ◄──────────────────┘
                    │
                    ▼
Supabase (Auth + Postgres + RLS via Prisma 7)`,
        stack: [
            { name: "Next.js 16 App Router, React 19", role: "Web app with Server Components, a Server Action, and client components" },
            { name: "next-intl", role: "Arabic and English with right-to-left layout" },
            { name: "NestJS 12", role: "API with global auth and role guards and class-validator DTOs" },
            { name: "Prisma 7 on Supabase Postgres", role: "Data layer with Row Level Security on subscriptions" },
            { name: "Supabase Auth", role: "Sign-in; the API verifies tokens against the project's JWKS" },
            { name: "Stripe Checkout and webhook", role: "Payments in test mode with signed, idempotent activation" },
            { name: "Vitest and Playwright", role: "Pricing, webhook, and HTTP e2e tests plus web smoke tests" },
            { name: "GitHub Actions, Docker, Vercel", role: "CI with migrations and seed on Postgres, docker compose build, and deploys" },
        ],
        challenges: [
            {
                title: "Payments without trusting the browser",
                solution:
                    "Checkout runs through a Server Action, so the amount calculation and Stripe calls never reach the browser. The webhook verifies the signature against the raw body, cross-checks amount and currency, and records each event id so Stripe retries are no-ops.",
            },
            {
                title: "Pricing that is easy to verify",
                solution:
                    "Pure functions in integer cents: monthly €89 and term €320 per child, sibling discounts of 10% for the second child and 15% from the third, and calendar-month period ends with month-end clamping, all covered by Vitest.",
            },
            {
                title: "Keeping parents inside their own data",
                solution:
                    "The parent's subscription query has no WHERE clause for the parent id. It runs as the Postgres authenticated role with the caller's claims set, so the Row Level Security policy does the filtering; other tables are revoked from the anon and authenticated roles.",
            },
            {
                title: "Server or client for each piece",
                solution:
                    "Read-only aggregates and tables are Server Components streamed behind Suspense, with the status filter as a shareable query link. The fleet editor and plan picker are client components that call the API with the user's token and then refresh the server parts.",
            },
        ],
        impact: [
            { metric: "Payments", value: "Stripe Checkout with a signed, idempotent webhook that activates subscriptions" },
            { metric: "Pricing", value: "Monthly and term plans with sibling discounts in unit-tested integer-cent code" },
            { metric: "Data access", value: "Row Level Security enforces parent-scoped subscription reads" },
            { metric: "Delivery", value: "CI runs lint, typecheck, Vitest, Playwright, migrations, seed, and a Docker build" },
        ],
        businessImpact: [
            "Gives an operator a live view of revenue, active and pending subscriptions, and seat utilization per trip.",
            "Lets parents subscribe one or more children and pay online without the product handling card data.",
            "Serves Arabic- and English-speaking families with a right-to-left layout.",
        ],
        keyDecisions: [
            {
                decision: "Prepaid periods instead of Stripe Subscriptions",
                justification:
                    "Checkout runs in payment mode for one month or one term, which keeps all pricing, including sibling discounts, in tested code. Auto-renewal and the Customer Portal are left out on purpose.",
            },
            {
                decision: "Roles from a profiles table, not user metadata",
                justification:
                    "The JWT proves who the caller is; the role is read from the database, new sign-ups always get Parent, and operators exist only through the seed.",
            },
            {
                decision: "API as a serverless function",
                justification:
                    "Free and simple to host, at the cost of a cold start on the first request after idle, which the Suspense skeletons on the operator page cover.",
            },
        ],
        liveUrl: "https://fleet-billing.vercel.app",
        githubUrl: "https://github.com/SayedEsmail/fleet-billing",
    },
];

// ─────────────────────────────────────────────
// Helper functions
// ─────────────────────────────────────────────

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
    return projects
        .filter((p) => p.featured)
        .sort((a, b) => a.order - b.order);
}

export function getAllSlugs(): string[] {
    return projects.map((p) => p.slug);
}
