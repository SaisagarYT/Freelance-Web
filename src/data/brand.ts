export interface ProjectItem {
  title: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  status: "Live" | "Open Source" | "In Progress";
}

export interface ContentItem {
  title: string;
  platform: "YouTube" | "Instagram";
  channel: string;
  format: string;
  summary: string;
  href: string;
  metric?: string;
}

export interface ArticleItem {
  title: string;
  topic: string;
  readTime: string;
  excerpt: string;
  href: string;
  date: string;
}

export interface SkillGroup {
  group: string;
  summary: string;
  items: string[];
}

export const BRAND = {
  name: "Sagar Sailada",
  handle: "@sagarsolves",
  tagline: "Design Engineer, Content Creator & Writer.",
  bio: "I build fast web products, craft motion-driven UI reels on Instagram, run 3D science simulations on YouTube (@Telusu3D), and write practical engineering articles on Medium.",
  email: "saisagarsylada@gmail.com",
  avatar: "/images/sagar_brand_avatar.jpg",
  socials: {
    instagram: "https://www.instagram.com/sagarsolves",
    youtube: "https://youtube.com/@Telusu3D",
    medium: "https://medium.com/@saisagarsylada",
    github: "https://github.com/SaisagarYT",
    x: "https://x.com/Sagar_Sylada",
    linkedin: "https://www.linkedin.com/in/sai-sagar-a1a9a256",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    title: "sagarsolves Web Hub",
    category: "Brand & Design Engineering",
    year: "2026",
    summary:
      "Multi-page personal brand hub built with Next.js App Router, Tailwind CSS, and damped Framer Motion transitions.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    repoUrl: "https://github.com/SaisagarYT/Freelance-Web",
    status: "Live",
  },
  {
    title: "Automated Content Engine",
    category: "Video & Motion Automation",
    year: "2026",
    summary:
      "Code-first Remotion & headless rendering pipeline for turning React components and carousels into 60 FPS social assets.",
    stack: ["Remotion", "React", "Python", "FFmpeg"],
    status: "Live",
  },
  {
    title: "Telusu3D Simulation Pipeline",
    category: "3D & Procedural Graphics",
    year: "2026",
    summary:
      "Blender Python & EEVEE cutaway simulation workflow powering high-retention Telugu 3D science Shorts and long-form explainers.",
    stack: ["Blender", "Python API", "EEVEE", "Sarvam TTS"],
    liveUrl: "https://youtube.com/@Telusu3D",
    status: "Live",
  },
  {
    title: "Interactive UI Experiments",
    category: "Frontend Engineering",
    year: "2025",
    summary:
      "Collection of spring-physics micro-interactions, command palettes, and accessible SaaS UI primitives crafted from scratch.",
    stack: ["React", "Framer Motion", "Radix UI", "GSAP"],
    repoUrl: "https://github.com/SaisagarYT",
    status: "Open Source",
  },
];

export const CONTENT_ITEMS: ContentItem[] = [
  {
    title: "LPG Pipe Safety — 3D X-Ray Cutaway",
    platform: "YouTube",
    channel: "@Telusu3D",
    format: "YouTube Short",
    summary:
      "Real-time gas pipe fire & cylinder cutaway showing the exact safety mistake to avoid and the right fix.",
    href: "https://youtube.com/@Telusu3D",
    metric: "13.6K+ views",
  },
  {
    title: "Titan Implosion — Deep-Sea Physics",
    platform: "YouTube",
    channel: "@Telusu3D",
    format: "Long-Form 3D",
    summary:
      "3D widescreen documentary breaking down hydrostatic pressure and structural failure step by step in Telugu.",
    href: "https://youtube.com/@Telusu3D",
    metric: "48.3% AVD",
  },
  {
    title: "Obsidian UI Explainers",
    platform: "Instagram",
    channel: "@sagarsolves",
    format: "9:16 Motion Reel",
    summary:
      "Minimal dark-canvas breakdowns of software engineering, design patterns, and modern web interactions.",
    href: "https://www.instagram.com/sagarsolves",
    metric: "60 FPS Reels",
  },
  {
    title: "Swiss-Grid Carousels",
    platform: "Instagram",
    channel: "@sagarsolves",
    format: "Carousel Series",
    summary:
      "High-contrast technical blueprints, architecture flows, and real product UI breakdowns for developers.",
    href: "https://www.instagram.com/sagarsolves",
    metric: "Weekly drops",
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    title: "Building AI Workflows That Actually Ship",
    topic: "AI & Engineering",
    readTime: "6 min read",
    excerpt:
      "Practical patterns for moving beyond demos and wiring reliable LLM pipelines into everyday developer workflows.",
    href: "https://medium.com/@saisagarsylada",
    date: "2026",
  },
  {
    title: "Why Motion Physics Matter in Modern Web UI",
    topic: "Design Engineering",
    readTime: "5 min read",
    excerpt:
      "How damped springs, clean layout choreography, and restraint separate crisp products from noisy templates.",
    href: "https://medium.com/@saisagarsylada",
    date: "2026",
  },
  {
    title: "Automating Content Creation with Code",
    topic: "Automation",
    readTime: "7 min read",
    excerpt:
      "Using React, Remotion, Blender Python, and FFmpeg to turn repeatable creative formats into scalable pipelines.",
    href: "https://medium.com/@saisagarsylada",
    date: "2025",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: "Frontend & Design Engineering",
    summary:
      "Crisp, accessible interfaces with intentional typography, tactile matte surfaces, and smooth 60 FPS motion.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "shadcn/ui",
      "Radix UI",
    ],
  },
  {
    group: "Full-Stack & AI Automation",
    summary:
      "End-to-end web systems, developer tooling, API integrations, and automated agentic production workflows.",
    items: [
      "Node.js",
      "Python",
      "REST APIs",
      "Git & GitHub",
      "LLM Pipelines",
      "Web Scraping & Headless Chrome",
      "Prompt Systems",
    ],
  },
  {
    group: "3D, Video & Visual Storytelling",
    summary:
      "Combining code-first motion graphics and procedural Blender 3D to explain complex ideas clearly.",
    items: [
      "Blender (Python API / EEVEE)",
      "Three.js",
      "Remotion",
      "FFmpeg",
      "UI/UX Prototyping",
      "Editorial Typography",
    ],
  },
];
