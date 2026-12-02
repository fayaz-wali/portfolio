/**
 * Single source of truth for profile copy. Case studies live in
 * src/content/work/*.mdx; everything else on the site reads from here.
 */

export const profile = {
  name: "Fayaz Wali",
  initials: "FW",
  role: "Full-Stack & Autonomous AI Systems Engineer",
  positioning:
    "I build production voice receptionists, autonomous AI agents, and high-throughput web applications with Next.js, FastAPI, and PostgreSQL — replacing manual admin and slow workflows with deterministic automation.",
  shortBio:
    "Full-stack engineer building voice AI receptionists, autonomous agents, and high-throughput web apps with Next.js, FastAPI, and PostgreSQL.",
  email: "waalishams01@gmail.com",
  whatsapp: {
    display: "+90 533 883 0871",
    href: "https://wa.me/905338830871",
  },
  availability: "Open to contract, freelance & contract-to-hire",
  availabilityDetail: "30+ hrs/week",
  locations: [
    { place: "Islamabad, Pakistan", zone: "PKT", offset: "UTC+5" },
    { place: "North Cyprus", zone: "EUL", offset: "UTC+3" },
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Turkish", level: "Fluent" },
    { name: "Urdu", level: "Native" },
  ],
  education: {
    degree: "B.S. Computer Engineering",
    school: "European University of Lefke",
    years: "2023 – 2027",
  },
} as const;

/** Leave an href empty to hide that link everywhere. */
export const socials = [
  { label: "GitHub", href: "https://github.com/FayazWali", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fayaz-wali-b5763b350", icon: "linkedin" },
  { label: "Upwork", href: "", icon: "upwork" },
] as const satisfies ReadonlyArray<{ label: string; href: string; icon: string }>;

export const activeSocials = socials.filter((s) => s.href);

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
] as const;

export const focusAreas = ["Voice AI", "Autonomous agents", "Web platforms", "Workflow automation"] as const;

export const experience = [
  {
    role: "Web Developer & Administrator",
    company: "Highrise Consultancy Ltd",
    period: "Apr 2024 – Present",
    current: true,
    points: [
      "Built and maintain the institution's primary education portal and student intake platform.",
      "Architected the autonomous AI agent that verifies application completeness and chases missing student credentials.",
      "Kept 99.9% uptime with zero data discrepancies through peak seasonal application cycles.",
    ],
  },
  {
    role: "Web Application Developer",
    company: "Fama Innovations",
    period: "Oct 2025 – Aug 2026",
    current: false,
    points: [
      "Built an SEO-first company portal and admin panel, consistently scoring 90+ on Google Lighthouse.",
      "Integrated an AI chatbot that resolves inbound visitor inquiries in real time and routes qualified B2B leads.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "IT Department Gilgit-Baltistan",
    period: "On-site internship",
    current: false,
    points: [
      "Developed responsive, accessible frontend modules for regional public-sector initiatives.",
      "Wrote server-side verification scripts and database queries in PHP and MySQL.",
    ],
  },
] as const;

export const stack = [
  {
    group: "Frontend",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    group: "Backend",
    items: ["FastAPI", "Python", "NestJS", "Node.js / Express", "PHP"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "Prisma ORM", "PgBouncer", "MySQL"],
  },
  {
    group: "AI & Voice",
    items: ["Hybrid RAG", "LLM tool calling", "Twilio Voice", "WebSockets / WebRTC"],
  },
  {
    group: "Automation & Integrations",
    items: ["n8n", "WhatsApp Business API", "Twilio SMS", "Google Calendar API", "IMAP (IMAPFlow)"],
  },
] as const;

export const testimonial = {
  quote:
    "I had the opportunity to work with Fayaz on the complete development and setup of the High Rise Consultancy website and the Elixir Events & Productions website. He did an excellent job of understanding our requirements, developing the websites according to our vision, and handling the overall setup professionally. Fayaz is highly skilled, responsive, creative, and committed to delivering quality work. He was easy to communicate with, handled revisions professionally, and made sure everything was properly set up and functional. I was very satisfied with his work and would definitely recommend him to anyone looking for a reliable and talented web developer.",
  highlight: "highly skilled, responsive, creative, and committed to delivering quality work",
  name: "Zain U.",
  title: "CEO, High Rise Consultancy & Elixir Events",
  source: "Verified Upwork review",
} as const;
