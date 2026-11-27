// All site content lives here. Edit this file to update the portfolio.

// Prefix files in /public with the GitHub Pages base path (next/image and metadata don't do it).
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const profile = {
  name: "Abhishek Saini",
  role: "Mobile & full-stack developer",
  location: "Gurugram, India",
  email: "abhisheksaini1219@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Abhisheksainii" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-saini-9885941bb/" },
  ],
};

export const heroStats = [
  { value: "5", label: "apps in the FoodRide platform, shipped end to end" },
  { value: "5.0★", label: "Kai on the Shopify App Store, 43 reviews" },
  { value: "3+", label: "years shipping Flutter apps to Play & App Store" },
];

export const foodride = {
  name: "FoodRide",
  tagline: "A complete food-delivery platform, built by one developer",
  summary:
    "Customer ordering, rider dispatch, restaurant operations and an admin console, all running on one real-time NestJS backend. I designed and built every piece, from the Flutter apps to the AWS deploy.",
  logo: asset("/projects/foodride-logo.jpg"),
  clients: [
    {
      name: "Customer app",
      tech: "Flutter · Riverpod",
      detail: "Browse, order, pay with Razorpay, track the rider live on a map",
      meta: "v2.2.4 · 119 builds",
    },
    {
      name: "Rider app",
      tech: "Flutter · Geolocator",
      detail: "Rider onboarding, order pickup flow, live location streaming",
      meta: "v2.0.1",
    },
    {
      name: "Restaurant app",
      tech: "Flutter · Socket.IO",
      detail: "Incoming-order alerts, menu & availability, earnings charts",
      meta: "v2.0.2",
    },
    {
      name: "Admin dashboard",
      tech: "React · Google Maps",
      detail: "Zones, restaurants, offers, banners, riders and payouts",
      meta: "Vercel",
    },
  ],
  backend: {
    name: "NestJS API",
    detail: "28 modules · real-time over Socket.IO & SSE",
  },
  services: ["PostgreSQL", "Razorpay", "Firebase FCM", "AWS S3", "Petpooja POS", "Twilio OTP", "Prometheus + Loki"],
  highlights: [
    {
      title: "Live order tracking",
      body: "Order state and rider location fan out over WebSockets to the customer, restaurant and admin at the same time.",
    },
    {
      title: "Payments, wallet & referrals",
      body: "Razorpay checkout with a wallet ledger, referral credits, offers and promotions handled server-side.",
    },
    {
      title: "Restaurant POS sync",
      body: "Petpooja integration keeps menus and orders in step with the kitchen's existing point-of-sale.",
    },
    {
      title: "Production-grade ops",
      body: "Docker deploys on AWS, Prometheus metrics, Winston → Loki logs, load-tested order flow.",
    },
  ],
  stack: ["Flutter", "Dart", "Riverpod", "NestJS", "TypeScript", "TypeORM", "PostgreSQL", "React", "Socket.IO", "AWS", "Docker"],
};

export type Project = {
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  stat?: string;
  href?: string;
  linkLabel?: string;
  features?: string[];
  size?: "wide" | "wideLg" | "tall" | "normal";
};

export const projects: Project[] = [
  {
    name: "Kai: Progress Bar & Free Gift",
    kind: "Shopify app",
    summary:
      "Cart progress bars, automatic free gifts, tiered “buy more, save more” discounts and a cart drawer built to raise order value. Plus Kai Cart Fee: a cart-transform function for checkout fees.",
    stack: ["Shopify Functions", "Checkout UI extensions", "Theme app extensions", "Gadget", "React"],
    stat: "5.0★ · 43 reviews",
    href: "https://apps.shopify.com/progress-bar-shipping-gift",
    linkLabel: "App Store",
    size: "wide",
  },
  {
    name: "ShipEase",
    kind: "Shopify app",
    summary:
      "Custom shipping rates at checkout through CarrierService, plus a Delivery Customization Function that hides, renames and reorders rates by rule.",
    stack: ["CarrierService", "Shopify Functions", "Gadget"],
    href: "https://apps.shopify.com/ship-ease",
    linkLabel: "App Store",
  },
  {
    name: "Lightbox: AI Product Images",
    kind: "Shopify app",
    summary:
      "AI-generated product photography for Shopify stores, with theme blocks for product and variant images, plus an Astro marketing site and blog.",
    stack: ["React Router", "Fly.io", "Astro", "Cloudflare"],
    href: "https://apps.shopify.com/lightboxai",
    linkLabel: "App Store",
  },
  {
    name: "Australia Post Ship",
    kind: "Shopify app",
    summary:
      "Bulk Australia Post labels, automatic fulfilment with tracking, packing slips, return labels, live checkout rates and eParcel manifests, behind a six-step setup wizard.",
    stack: ["React Router", "Polaris", "Prisma", "pdf-lib"],
    features: [
      "A6 thermal & A4 label PDFs",
      "Auto-fulfil with tracking",
      "Return labels",
      "Live rates at checkout",
      "eParcel manifests",
      "Demo mode, no account needed",
    ],
    size: "tall",
  },
  {
    name: "Subscriptions Dashboard",
    kind: "Internal analytics",
    summary:
      "Self-hosted MRR, churn, trials and ARPU for our Shopify apps, rebuilt from Partner API events after Mantle shut down. One process, one SQLite file, hand-built SVG charts.",
    stack: ["Next.js", "node:sqlite", "GraphQL"],
  },
  {
    name: "Adaelo",
    kind: "Client · music platform",
    summary:
      "A music streaming platform connecting artists with their fans, patrons and collaborators. Flutter Web + Riverpod front end, Stripe payments and Firebase Cloud Functions.",
    stack: ["Flutter", "Firebase", "Stripe", "Go", "PostgreSQL"],
    href: "https://adaelo.com",
    linkLabel: "adaelo.com",
  },
  {
    name: "IIN App & Dashboard",
    kind: "Client · community platform",
    summary:
      "India’s Impact Network connects young changemakers, students and founders with national-level opportunities. Mobile app plus an admin dashboard.",
    stack: ["Flutter", "React", "TypeScript", "Firebase"],
    href: "https://indiasimpactnetwork.com/",
    linkLabel: "Visit",
  },
  {
    name: "Ndjoyit",
    kind: "Client · social app",
    summary: "A community-focused social app with real-time updates and team collaboration features.",
    stack: ["Flutter", "Firebase", "Google Cloud"],
    href: "https://ndjoyit.tech/",
    linkLabel: "Visit",
  },
  {
    name: "ASCENDANT",
    kind: "Personal project",
    summary:
      "An RPG where real life is the game: goals become quest lines, milestones become bosses with HP bars. A pure-TypeScript rules engine with 25 achievements and a next-quest recommender.",
    stack: ["TypeScript", "Next.js", "Pure game engine"],
    size: "wideLg",
  },
];

export const experience = [
  {
    org: "Scalix Ecom",
    role: "Founder & developer",
    period: "Now",
    points: [
      "Build and support a studio of Shopify apps: Kai, ShipEase, Lightbox and more.",
      "Own everything from Shopify Functions and checkout extensions to billing, support and marketing sites.",
    ],
  },
  {
    org: "FieldAssist",
    role: "Mobile App Developer (Flutter)",
    period: "Sep 2023 to now",
    points: [
      "Build Flutter apps for field-sales teams serving 50k+ users; mentor interns and run bi-weekly code reviews.",
      "Shipped a biometric face-detection unlock with Google ML Kit, cutting security breaches by 40% for enterprise clients.",
      "Migrated Provider to BLoC: 60% less memory and 35% better responsiveness.",
      "Offline-first storage, REST and Firebase (Auth, Firestore, Crashlytics, FCM) for low-network field teams.",
      "95% unit-test coverage, CI/CD and TestFlight pipelines, full Play Store and App Store release cycles.",
    ],
  },
  {
    org: "Adaelo",
    role: "Full Stack Developer",
    period: "2020 to 2022",
    points: [
      "Modular Flutter Web + Riverpod front end that cut bug reports 30%.",
      "GitHub Actions CI/CD: 60% more frequent deploys, 20% faster.",
      "Firestore query tuning cut read times 60%; Stripe integration cut checkout failures 30%.",
    ],
  },
  {
    org: "Fitelo",
    role: "Mobile App Developer Intern",
    period: "Nov 2022 to Aug 2023",
    points: [
      "Delivered five proof-of-concept features for a wellness app in two-week sprints.",
      "Flutter UI and API work that lifted engagement 30% and cut drop-off 20%.",
    ],
  },
  {
    org: "Chitkara University",
    role: "B.E. Computer Science · 9.6 GPA",
    period: "2020 to 2024",
    points: [],
  },
];

export const skills = [
  { group: "Mobile", items: ["Flutter", "Dart", "Riverpod", "BLoC", "Firebase", "Google ML Kit", "Maps & location"] },
  { group: "Backend", items: ["NestJS", "Node.js", "TypeScript", "PostgreSQL", "TypeORM", "Socket.IO", "REST & GraphQL"] },
  { group: "Shopify", items: ["Shopify Functions", "Checkout extensions", "Theme app extensions", "Admin API", "Gadget", "Polaris"] },
  { group: "Web & Ops", items: ["React", "Next.js", "Astro", "AWS", "Docker", "Cloudflare", "CI/CD"] },
];

export const testimonials = [
  {
    name: "Jonathan Bingham",
    role: "CEO, Adaelo",
    quote:
      "I highly recommend Abhishek as a software developer! He demonstrates exceptional skill and attentiveness in his work and consistently delivers high-quality results. Abhishek is known for his swiftness, ensuring that tasks are completed efficiently without compromising on quality.",
  },
  {
    name: "Edwin Brito",
    role: "Marketing & Technology Consultant, Brito Designs",
    quote:
      "Working with Abhishek on the Eagle TIP project was a delight. He consistently delivered top-notch work, always meeting deadlines and budget targets. What really impressed me was his pivotal role in reviewing the project’s onboarding process.",
  },
  {
    name: "Qurban Ali",
    role: "COO, Ndjoyit",
    quote:
      "He'd delve into requests, find smart solutions, and break it down for the team, not just fixing the issue but making things even better. His technical skills, reliability, and fantastic team spirit make him a standout player.",
  },
];
