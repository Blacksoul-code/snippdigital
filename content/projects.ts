// SAMPLE PROJECTS: fictional brands used as placeholders. No results are claimed.
// To use real work: replace entries and add `image: "/work/your-file.jpg"` (file in /public/work).
export type Pattern = "rings" | "grid" | "waves" | "blocks" | "orbit" | "lines";

export type Project = {
  id: string; name: string; category: string; description: string; services: string[];
  palette: [string, string, string]; pattern: Pattern; layout: string; aspect: string; image?: string;
};

export const projects: Project[] = [
  { id: "aurora", name: "Aurora Coffee Roasters", category: "Branding & Identity",
    description: "A warm, premium identity system for a specialty coffee brand: logo, packaging and guidelines.",
    services: ["Brand strategy", "Visual identity", "Packaging design"],
    palette: ["#1c1410", "#5a3a22", "#e8c9a0"], pattern: "rings", layout: "lg:col-span-7", aspect: "aspect-4/3" },
  { id: "nova", name: "Nova Fitness", category: "Website Design & Development",
    description: "A fast, conversion-focused marketing site and booking flow for a boutique fitness studio.",
    services: ["UX & UI design", "Next.js development", "SEO foundations"],
    palette: ["#0d1b2a", "#1b3a5c", "#7fb4ff"], pattern: "grid", layout: "lg:col-span-5 lg:mt-32", aspect: "aspect-4/5" },
  { id: "kite", name: "Kite & Co.", category: "Social Media Marketing",
    description: "A content and community strategy built around short-form video and creator partnerships.",
    services: ["Content strategy", "Short-form video", "Community management"],
    palette: ["#2a0f1d", "#7a1f4a", "#ff9ec7"], pattern: "waves", layout: "lg:col-span-5", aspect: "aspect-4/5" },
  { id: "meridian", name: "Meridian Homes", category: "Performance Marketing",
    description: "Lead-generation campaigns across Meta and Google with structured creative testing and tracking.",
    services: ["Paid media", "Creative testing", "Conversion tracking"],
    palette: ["#0f1f1a", "#1f5a47", "#c8ff3d"], pattern: "blocks", layout: "lg:col-span-7 lg:mt-24", aspect: "aspect-4/3" },
  { id: "fable", name: "Fable Studio", category: "Content & Video Production",
    description: "A launch film and a library of social cuts shot and edited for a creative studio.",
    services: ["Concept & scripting", "Video production", "Motion graphics"],
    palette: ["#1a1030", "#4a2a8a", "#d4b8ff"], pattern: "orbit", layout: "lg:col-span-7", aspect: "aspect-4/3" },
  { id: "terra", name: "Terra Foods", category: "SEO & Organic Growth",
    description: "A technical audit and content plan for an online food retailer, built for long-term visibility.",
    services: ["Technical SEO audit", "Keyword strategy", "Content planning"],
    palette: ["#1f1a0e", "#5c5a1a", "#f1eee7"], pattern: "lines", layout: "lg:col-span-5 lg:mt-32", aspect: "aspect-4/5" },
];
