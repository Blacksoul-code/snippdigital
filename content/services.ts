import {
  Share2, Megaphone, Target, Code2, Shapes, Search, Clapperboard, Compass, type LucideIcon,
} from "lucide-react";

export type Service = { id: string; title: string; blurb: string; deliverables: string[]; icon: LucideIcon };

export const services: Service[] = [
  { id: "social-management", title: "Social Media Management", icon: Share2,
    blurb: "A consistent, on-brand presence on every channel: planned, published and community-managed for you.",
    deliverables: ["Content calendars", "Publishing & community replies", "Monthly reporting"] },
  { id: "social-marketing", title: "Social Media Marketing", icon: Megaphone,
    blurb: "Campaigns built to earn attention and turn followers into customers.",
    deliverables: ["Campaign concepts", "Creator partnerships", "Audience growth strategy"] },
  { id: "paid-performance", title: "Paid Advertising & Performance Marketing", icon: Target,
    blurb: "Data-led ad campaigns across Meta, Google and more, optimised for measurable return.",
    deliverables: ["Campaign setup & targeting", "Creative testing", "Conversion tracking & reporting"] },
  { id: "web", title: "Website Design & Development", icon: Code2,
    blurb: "Fast, conversion-focused websites and web apps built on modern technology.",
    deliverables: ["UX & UI design", "Next.js development", "Performance & accessibility"] },
  { id: "branding", title: "Branding & Identity", icon: Shapes,
    blurb: "Strategy, visual identity and guidelines that make a brand unmistakable.",
    deliverables: ["Brand strategy & positioning", "Logo & visual identity", "Brand guidelines"] },
  { id: "seo", title: "SEO & Organic Growth", icon: Search,
    blurb: "Technical, on-page and content SEO that compounds visibility over time.",
    deliverables: ["Technical audits", "Keyword & content strategy", "Authority building"] },
  { id: "content", title: "Content Creation", icon: Clapperboard,
    blurb: "Video, photo and written content that looks premium and gets watched.",
    deliverables: ["Short-form video & reels", "Photography", "Copywriting & scripts"] },
  { id: "strategy", title: "Digital Strategy", icon: Compass,
    blurb: "A clear roadmap that connects brand, channels and budget to business goals.",
    deliverables: ["Market & competitor research", "Channel & funnel planning", "KPI framework"] },
];
