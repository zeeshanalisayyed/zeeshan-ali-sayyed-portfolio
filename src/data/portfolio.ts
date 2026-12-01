export interface Metric {
  value: string;
  label: string;
  description: string;
}
export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tags: string[];
}
export interface Project {
  title: string;
  subtitle: string;
  year: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  href?: string;
  featured?: boolean;
}
export interface Writing {
  title: string;
  category: string;
  platform: string;
  date: string;
  readTime: string;
  description: string;
  href: string;
  tags: string[];
}
export interface PortfolioData {
  personal: {
    name: string;
    headline: string;
    subheadline: string;
    bio: string;
    location: string;
    email: string;
    availability: string;
    links: { github: string; linkedin: string; website: string; resume: string };
  };
  metrics: Metric[];
  experience: Experience[];
  projects: Project[];
  writings: Writing[];
  skills: { category: string; items: string[] }[];
  education: { degree: string; institution: string; year: string }[];
}

const links = {
  github: "https://github.com/zeeshanalisayyed",
  linkedin: "https://linkedin.com/in/zeeshanalisayyed",
  website: "https://zeeshanalisayyed.vercel.app",
  resume: "/Zeeshan_Ali_Sayyed_Resume.pdf",
};

export const portfolioData: PortfolioData = {
  personal: {
    name: "Zeeshan Ali Sayyed",
    headline: "Staff Software Engineer | Mobile Platforms, SDKs & Applied AI",
    subheadline: "I build the platform foundations behind reliable products: cross-platform SDKs, mobile infrastructure, developer tools, and AI-powered workflows.",
    bio: "Engineering leader and hands-on builder with 10+ years of experience taking mobile platforms from zero to enterprise scale. I have built SDKs used across 100+ production apps, worked on systems serving 30M+ monthly active users, led a team of engineers, and now build AI-enabled software for practitioners.",
    location: "India",
    email: "zeeshanali.sayyed1@gmail.com",
    availability: "Open to Staff Engineer, Lead Engineer, Mobile Platform, and Applied AI opportunities",
    links,
  },
  metrics: [
    { value: "30M+", label: "Monthly active users", description: "Scale reached by mobile products using the SDK ecosystem." },
    { value: "100+", label: "Production applications", description: "Enterprise apps integrating the mobile SDKs I helped build." },
    { value: "6", label: "Mobile platforms", description: "Android, iOS, Flutter, React Native, Cordova, and Xamarin." },
    { value: "6+", label: "Engineers led", description: "Technical leadership, hiring, mentoring, reviews, and delivery." },
  ],
  experience: [
    {
      company: "HomeoAI",
      role: "Creator & AI Product Builder",
      period: "Apr 2026 — Present",
      location: "India",
      description: "Building an AI-enabled practice and clinic management product for homeopathy practitioners, focused on reducing operational friction in day-to-day clinical work.",
      achievements: [
        "Own product direction and end-to-end engineering, translating practitioner workflows into shipped product capabilities.",
        "Built a full-stack application using React, TypeScript, Supabase, PostgreSQL, Row Level Security, Storage, and Edge Functions.",
        "Integrated OpenAI models for clinical workflow assistance, repertorization support, voice and image-based inputs, and structured case workflows.",
        "Designed a credit-based AI usage model and payment top-ups while keeping core practice-management capabilities accessible.",
      ],
      tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "OpenAI", "LLM Integration", "Product Engineering"],
    },
    {
      company: "DevRev",
      role: "Member of Technical Staff | Mobile SDK Engineering Lead",
      period: "Feb 2024 — Apr 2026",
      location: "India",
      description: "Led mobile SDK engineering after the UserExperior acquisition, supporting enterprise customers and evolving the mobile platform across native and cross-platform frameworks.",
      achievements: [
        "Led and mentored a team of 6+ engineers across Android, Flutter, Cordova, and React Native SDK work.",
        "Helped hire and build the Android SDK team, transferred legacy platform knowledge, and supported customer migrations to DevRev SDKs.",
        "Drove a modular SDK architecture that reduced duplicated implementation by approximately 40%.",
        "Improved event pipeline reliability to 99.9%+ delivery through resilient local persistence and upload workflows.",
        "Worked directly with enterprise engineering teams on integrations, production issues, security fixes, release quality, and platform adoption.",
        "Contributed to enterprise customer engagements across financial services and other large organisations.",
      ],
      tags: ["Kotlin", "Android", "Flutter", "React Native", "Cordova", "SDK Architecture", "Team Leadership", "Observability"],
    },
    {
      company: "UserExperior",
      role: "Founding Engineer | Mobile SDK Lead",
      period: "Nov 2016 — Jan 2024",
      location: "India",
      description: "First engineering hire and founding member who built the mobile session replay and analytics SDK platform from the ground up. UserExperior was later acquired by DevRev.",
      achievements: [
        "Designed and built the mobile SDK platform across Android, Flutter, React Native, Cordova, and Xamarin, with iOS support across the product ecosystem.",
        "Took the SDKs from early architecture to deployment in 100+ production applications.",
        "Built session replay, event and gesture capture, encrypted local storage, and privacy-aware data collection for high-volume mobile workloads.",
        "Worked on a platform operating at scale across millions of users and millions of replay events per day.",
        "Improved SDK efficiency through performance and memory optimisation, including approximately 20% lower memory use and 15% lower CPU usage in measured workloads.",
        "Partnered with product, customer success, and enterprise engineering teams to solve complex integration and production problems.",
      ],
      tags: ["Android", "Kotlin", "Java", "Flutter", "Dart", "React Native", "Cordova", "Xamarin", "Session Replay", "Mobile Analytics"],
    },
    {
      company: "Technocean IT Services",
      role: "Software Engineer — Android",
      period: "Oct 2015 — Nov 2016",
      location: "Nagpur, India",
      description: "Developed Android applications with local data storage, API integrations, and background processing.",
      achievements: [
        "Built Android application features using Java, SQLite, and custom UI components.",
        "Implemented location-aware workflows and background synchronisation.",
      ],
      tags: ["Android", "Java", "SQLite", "REST APIs"],
    },
    {
      company: "Oakland Systems",
      role: "Software Engineer — Java",
      period: "Oct 2014 — Jun 2015",
      location: "Nagpur, India",
      description: "Worked on Java enterprise applications and backend components.",
      achievements: [
        "Developed and maintained Java/J2EE application components and relational data access.",
        "Contributed to REST services, database work, and application testing.",
      ],
      tags: ["Java", "J2EE", "PostgreSQL", "Spring MVC"],
    },
  ],
  projects: [
    {
      title: "HomeoAI",
      subtitle: "AI-enabled practice software for homeopathy practitioners",
      year: "2026 — Present",
      category: "Applied AI & Product Engineering",
      description: "A practitioner-focused product bringing clinic operations, patient records, prescriptions, case workflows, and AI-assisted tools into one workspace.",
      highlights: [
        "Designed and built the product end to end, from practitioner discovery and workflows to production implementation.",
        "React and TypeScript frontend backed by Supabase Auth, PostgreSQL, Row Level Security, Storage, and Edge Functions.",
        "Integrated OpenAI for AI-assisted workflows, image understanding, and structured clinical productivity tools.",
      ],
      tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "OpenAI", "Product Design"],
      href: "https://homeoai.online",
      featured: true,
    },
    {
      title: "Mobile Session Replay & Analytics SDK",
      subtitle: "Cross-platform mobile infrastructure built from zero",
      year: "2016 — 2024",
      category: "SDK Architecture & Mobile Systems",
      description: "A mobile observability SDK ecosystem capturing sessions, interactions, and application events across native and cross-platform apps.",
      highlights: [
        "Built and evolved SDKs across six mobile platforms and deployed them in 100+ production apps.",
        "Designed encrypted local event storage, gesture capture, session replay, and privacy-conscious capture workflows.",
        "Supported products operating at 30M+ monthly active user scale.",
      ],
      tags: ["Android", "Flutter", "React Native", "Cordova", "Xamarin", "Kotlin", "Mobile Infrastructure"],
      href: "https://github.com/zeeshanalisayyed",
      featured: true,
    },
    {
      title: "DevRev Mobile SDK Platform",
      subtitle: "Modular SDK architecture and reliable event delivery",
      year: "2024 — 2026",
      category: "Platform Engineering & Technical Leadership",
      description: "Led engineering work across the mobile SDK portfolio, balancing platform architecture, team delivery, enterprise integrations, and production reliability.",
      highlights: [
        "Reduced duplicated implementation by approximately 40% through modularisation.",
        "Improved event delivery reliability to 99.9%+.",
        "Led and mentored 6+ engineers and supported enterprise SDK migrations.",
      ],
      tags: ["Kotlin", "Android", "Flutter", "React Native", "Cordova", "Architecture", "Leadership"],
      href: "https://github.com/zeeshanalisayyed",
      featured: true,
    },
  ],
  writings: [],
  skills: [
    { category: "Mobile Engineering", items: ["Android", "Kotlin", "Java", "iOS", "Swift", "Flutter", "Dart", "React Native", "Cordova", "Xamarin"] },
    { category: "SDKs & Platform Architecture", items: ["SDK Design", "Session Replay", "Mobile Analytics", "Native Bridges", "Offline-first Systems", "SQLite", "Event Pipelines", "API Design"] },
    { category: "Applied AI & Product Engineering", items: ["LLM Integration", "OpenAI APIs", "AI Workflows", "Image Understanding", "Prompt & Context Design", "RAG Concepts", "Human-in-the-loop Product Design"] },
    { category: "Backend & Web", items: ["TypeScript", "JavaScript", "React", "Supabase", "PostgreSQL", "REST APIs", "Edge Functions", "SQL"] },
    { category: "Engineering Leadership", items: ["Technical Strategy", "System Design", "Team Building", "Mentoring", "Code Review", "Enterprise Integrations", "Production Debugging", "Cross-functional Delivery"] },
  ],
  education: [
    { degree: "Bachelor of Engineering, Computer Engineering", institution: "Nagpur University", year: "2014" },
    { degree: "Diploma, Information Technology", institution: "Government Polytechnic, Nagpur", year: "2011" },
  ],
};

export default portfolioData;
