export const GCC_MENA_CODES = [
  "AE", "SA", "QA", "KW", "BH", "OM",       // GCC
  "EG", "JO", "LB", "IQ", "SY", "PS",       // Levant
  "YE", "LY", "TN", "DZ", "MA", "SD",       // North Africa
];

export const STEPS = [
  { index: 0, label: "Start", key: "start" },
  { index: 1, label: "Your details", key: "personal" },
  { index: 2, label: "Work history", key: "experience" },
  { index: 3, label: "Education", key: "education" },
  { index: 4, label: "Skills", key: "skills" },
  { index: 5, label: "Your profile", key: "summary" },
  { index: 6, label: "CV design", key: "template" },
  { index: 7, label: "Extras", key: "extras" },
  { index: 8, label: "Review & download", key: "score" },
] as const;

export const PHONE_PLACEHOLDERS: Record<string, string> = {
  gulf: "+971 50 123 4567",
  global: "+44 7700 900000",
};

export const LANGUAGE_LEVELS = [
  "Native",
  "Fluent",
  "Professional",
  "Conversational",
  "Basic",
] as const;

export const TEMPLATE_INFO = [
  { key: "ats-clean" as const, name: "Clear", desc: "Compact single-column layout with centred contact details and blue section rules.", color: "bg-blue-700" },
  { key: "classic" as const, name: "Classic GCC", desc: "Balanced Gulf format for broad professional use.", color: "bg-navy-800" },
  { key: "site" as const, name: "Site", desc: "Construction and engineering, with licences and projects first.", color: "bg-slate-800" },
  { key: "service" as const, name: "Service", desc: "Hospitality and F&B, with languages and employers prominent.", color: "bg-emerald-800" },
  { key: "care" as const, name: "Care", desc: "Healthcare, with DHA, DOH, MOH and clinical skills prioritised.", color: "bg-teal-800" },
  { key: "ledger" as const, name: "Ledger", desc: "Banking and finance, conservative and compliance-led.", color: "bg-blue-950" },
  { key: "crew" as const, name: "Crew", desc: "Aviation and service roles, with photo and languages supported.", color: "bg-sky-900" },
  { key: "stack" as const, name: "Stack", desc: "Technology roles, with skills and projects surfaced early.", color: "bg-zinc-900" },
  { key: "move" as const, name: "Move", desc: "Logistics and retail, with licences, systems and availability.", color: "bg-orange-900" },
  { key: "corner" as const, name: "Corner", desc: "Executive and management CV with board-level authority.", color: "bg-stone-900" },
  { key: "plain" as const, name: "Minimal", desc: "Minimal, black and white", color: "bg-slate-800" },
  { key: "campus" as const, name: "Graduate", desc: "Education first for new graduates", color: "bg-slate-800" },
  { key: "pivot" as const, name: "Skills First", desc: "Transferable skills before job history", color: "bg-slate-800" },
  { key: "bridge" as const, name: "Hybrid", desc: "Skills on the left and experience alongside", color: "bg-slate-800" },
  { key: "chronicle" as const, name: "Timeline", desc: "Career progression with a timeline", color: "bg-slate-800" },
  { key: "studio" as const, name: "Portfolio", desc: "Selected projects before work history", color: "bg-slate-800" },
  { key: "scholar" as const, name: "Academic", desc: "Education and publications first", color: "bg-slate-800" },
  { key: "portrait" as const, name: "Portrait", desc: "Photo and a contrasting skills column", color: "bg-slate-800" },
  { key: "brief" as const, name: "Compact", desc: "Shorter gaps for detailed work histories", color: "bg-slate-800" },
  { key: "folio" as const, name: "Editorial", desc: "Achievements before work history", color: "bg-slate-800" },
] as const;

export const PRICES = {
  pdf: 500,        // $5.00 in cents
  word: 500,       // $5.00
  coverLetter: 200, // $2.00
  roast: 200,      // $2.00 per credit
  annual: 8640,    // $86.40/yr
} as const;
