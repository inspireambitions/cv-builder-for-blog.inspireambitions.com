import type { TemplateType } from "./types";

export type TemplateConfig = {
  id: TemplateType;
  accent: string;
  soft: string;
  heading: "serif" | "sans";
  sidebar: boolean;
  photo: "hidden" | "optional" | "prominent";
  layout?: "plain" | "education" | "skills" | "left" | "timeline" | "projects" | "publications" | "portrait" | "compact" | "achievements";
  eyebrow: string;
};

export const TEMPLATE_CONFIG: Record<TemplateType, TemplateConfig> = {
  "ats-clean": { id: "ats-clean", accent: "#1155cc", soft: "#ffffff", heading: "sans", sidebar: false, photo: "hidden", eyebrow: "ATS CLEAN" },
  plain: { id: "plain", accent: "#24282b", soft: "#f4f5f5", heading: "sans", sidebar: false, photo: "hidden", layout: "plain", eyebrow: "" },
  campus: { id: "campus", accent: "#234580", soft: "#eef3fc", heading: "serif", sidebar: false, photo: "hidden", layout: "education", eyebrow: "" },
  pivot: { id: "pivot", accent: "#00665c", soft: "#e5f4ef", heading: "sans", sidebar: false, photo: "hidden", layout: "skills", eyebrow: "" },
  bridge: { id: "bridge", accent: "#633869", soft: "#f8eff9", heading: "sans", sidebar: true, photo: "optional", layout: "left", eyebrow: "" },
  chronicle: { id: "chronicle", accent: "#9b3d24", soft: "#fbefe6", heading: "sans", sidebar: false, photo: "hidden", layout: "timeline", eyebrow: "" },
  studio: { id: "studio", accent: "#163b59", soft: "#e3f3fa", heading: "sans", sidebar: false, photo: "optional", layout: "projects", eyebrow: "" },
  scholar: { id: "scholar", accent: "#533622", soft: "#f9f2e9", heading: "serif", sidebar: false, photo: "hidden", layout: "publications", eyebrow: "" },
  portrait: { id: "portrait", accent: "#7c2947", soft: "#fbebf0", heading: "serif", sidebar: true, photo: "prominent", layout: "portrait", eyebrow: "" },
  brief: { id: "brief", accent: "#364955", soft: "#edf1f3", heading: "sans", sidebar: false, photo: "hidden", layout: "compact", eyebrow: "" },
  folio: { id: "folio", accent: "#263f34", soft: "#eef3ed", heading: "serif", sidebar: false, photo: "optional", layout: "achievements", eyebrow: "" },
  classic: { id: "classic", accent: "#1a2744", soft: "#f3f5f8", heading: "serif", sidebar: true, photo: "optional", eyebrow: "GCC PROFESSIONAL" },
  site: { id: "site", accent: "#263238", soft: "#edf0f1", heading: "sans", sidebar: true, photo: "hidden", eyebrow: "ENGINEERING & DELIVERY" },
  service: { id: "service", accent: "#285c4d", soft: "#edf5f1", heading: "serif", sidebar: true, photo: "prominent", eyebrow: "HOSPITALITY & SERVICE" },
  care: { id: "care", accent: "#176b6b", soft: "#eaf6f5", heading: "sans", sidebar: true, photo: "optional", eyebrow: "HEALTHCARE PROFESSIONAL" },
  ledger: { id: "ledger", accent: "#172f55", soft: "#f1f3f7", heading: "serif", sidebar: false, photo: "hidden", eyebrow: "BANKING & FINANCE" },
  crew: { id: "crew", accent: "#164b70", soft: "#edf5fa", heading: "sans", sidebar: true, photo: "prominent", eyebrow: "AVIATION & CABIN SERVICE" },
  stack: { id: "stack", accent: "#27272a", soft: "#f4f4f5", heading: "sans", sidebar: true, photo: "hidden", eyebrow: "TECHNOLOGY & PRODUCT" },
  move: { id: "move", accent: "#704214", soft: "#f8f3ec", heading: "sans", sidebar: true, photo: "optional", eyebrow: "LOGISTICS & OPERATIONS" },
  corner: { id: "corner", accent: "#352f2b", soft: "#f5f2ef", heading: "serif", sidebar: false, photo: "optional", eyebrow: "EXECUTIVE LEADERSHIP" },
};

export const SECTION_LABELS = {
  en: {
    summary: "Profile",
    experience: "Work experience",
    education: "Education",
    credentials: "Certifications & Credentials",
    skills: "Skills",
    languages: "Languages",
    projects: "Selected Projects",
    achievements: "Achievements & Awards",
    volunteer: "Volunteer Work",
    publications: "Publications, Media & Speaking",
    memberships: "Professional Memberships",
    careerNote: "Career note",
  },
  ar: {
    summary: "الملف المهني",
    experience: "الخبرة المهنية",
    education: "التعليم",
    credentials: "الشهادات والتراخيص",
    skills: "الخبرات الأساسية",
    languages: "اللغات",
    projects: "مشاريع مختارة",
    achievements: "الإنجازات والجوائز",
    volunteer: "العمل التطوعي",
    publications: "المنشورات والإعلام والتحدث",
    memberships: "العضويات المهنية",
    careerNote: "ملاحظة مهنية",
  },
} as const;

export type Section = keyof typeof SECTION_LABELS.en;

// Only move existing sections. A missing field must never create sample content.
export function leadSections(layout: TemplateConfig["layout"]): Section[] {
  switch (layout) {
    case "education": return ["education"];
    case "publications": return ["education", "publications"];
    case "skills": return ["skills", "credentials"];
    case "projects": return ["projects"];
    case "achievements": return ["achievements"];
    default: return [];
  }
}

export function orderedSections<T>(blocks: Map<Section, T>, layout: TemplateConfig["layout"]) {
  const order = new Set<Section>(["summary", ...leadSections(layout), ...blocks.keys()]);
  return Array.from(order).flatMap(key => blocks.has(key) ? [blocks.get(key)!] : []);
}
