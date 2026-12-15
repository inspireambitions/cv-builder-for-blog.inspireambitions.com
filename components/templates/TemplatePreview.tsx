import type { CVState } from "@/lib/types";
import { TEMPLATE_CONFIG, leadSections, SECTION_LABELS } from "@/lib/template-config";

type PreviewProps = { template: CVState["template"] };

function Lines() {
  return (
    <div className="space-y-1">
      <span className="block h-1.5 w-full bg-slate-300" />
      <span className="block h-1.5 w-11/12 bg-slate-200" />
      <span className="block h-1.5 w-4/5 bg-slate-200" />
    </div>
  );
}

export default function TemplatePreview({ template }: PreviewProps) {
  const config = TEMPLATE_CONFIG[template];
  const sidebar = config.sidebar;

  if (config.layout) {
    const layout = config.layout;
    const centered = ["education", "publications", "achievements"].includes(layout);
    const headings = Array.from(new Set(["summary", ...leadSections(layout), "experience", "education", "skills"] as const));
    return (
      <div dir="ltr" lang="en" className="h-full bg-white text-left text-slate-950" aria-hidden="true">
        <header className="flex items-center gap-2 border-b-2 px-4 py-4" style={{
          flexDirection: layout === "portrait" ? "row-reverse" : "row",
          backgroundColor: ["left","projects","skills","portrait"].includes(layout) ? config.soft : "white",
          textAlign: centered ? "center" : "left", color: config.accent, borderColor: config.accent,
        }}>
          <div className="min-w-0 flex-1">
            <p className={config.heading === "serif" ? "font-serif font-bold" : "font-bold"} style={{ fontSize: layout === "compact" ? 14 : 18 }}>Nadia Rahman</p>
            <p className="text-[8px]">Regional Operations Leader</p>
            <p className="mt-1 text-[7px] text-slate-700">Dubai | nadia@example.com</p>
          </div>
          {config.photo !== "hidden" && <span className="grid h-10 w-9 place-items-center text-xs text-white" style={{backgroundColor: config.accent, borderRadius: layout === "portrait" ? 2 : 30}}>NR</span>}
        </header>
        <div className="flex h-full" style={{flexDirection: layout === "left" ? "row-reverse" : "row"}}>
          <div className="flex-1 px-4">
            {headings.map(key => <div key={key} className={layout === "compact" ? "mt-2" : "mt-3"}>
              <p className="mb-1 border-b text-[8px] font-bold uppercase" style={{color:config.accent}}>{SECTION_LABELS.en[key]}</p>
              <div style={layout === "timeline" && key === "experience" ? {borderLeft:"2px solid "+config.accent, paddingLeft:6} : undefined}><Lines /></div>
            </div>)}
          </div>
          {sidebar && <div className="w-1/3 p-2 text-[8px]" style={{background:config.soft,color:config.accent}}><b>Skills</b><Lines /><br /><b>Languages</b><Lines /></div>}
        </div>
      </div>
    );
  }

  if (template === "ats-clean") {
    return (
      <div className="h-full bg-white px-6 py-5 text-start font-sans text-slate-950" aria-hidden="true">
        <header className="text-center">
          <p className="text-[20px] font-extrabold leading-none">Nadia Rahman</p>
          <p className="mt-1 text-[7px] text-slate-600">Regional Operations Leader</p>
          <p className="mt-1 text-[6px]">Dubai | +971 50 555 0184 | nadia@example.com</p>
        </header>
        {[
          ["Professional summary", 3],
          ["Professional experience", 6],
          ["Education", 2],
          ["Skills", 4],
        ].map(([label, count]) => (
          <section className="mt-4" key={String(label)}>
            <p className="border-b pb-1 text-[7px] font-extrabold uppercase text-[#1155cc]" style={{ borderColor: "#1155cc" }}>{label}</p>
            <div className="mt-2 space-y-1">
              {Array.from({ length: Number(count) }, (_, index) => <span key={index} className={`block h-1 ${index % 3 === 2 ? "w-4/5" : "w-full"} bg-slate-300`} />)}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="h-full bg-white text-start text-slate-950" aria-hidden="true">
      <header className="px-6 py-5 text-white" style={{ background: config.accent }}>
        <p className="text-[6px] font-bold uppercase tracking-widest opacity-80">{config.eyebrow}</p>
        <div className="mt-2 flex items-start justify-between gap-4">
          <div>
            <p className={`text-[20px] font-bold leading-none ${config.heading === "serif" ? "font-serif" : ""}`}>Nadia Rahman</p>
            <p className="mt-1 text-[7px] font-semibold uppercase opacity-85">Regional Operations Leader</p>
          </div>
          {config.photo !== "hidden" && <div className="h-11 w-10 bg-white/30" style={{ borderRadius: config.photo === "prominent" ? 3 : 999 }} />}
        </div>
        <p className="mt-3 text-[6px] opacity-85">Dubai | +971 50 555 0184 | nadia@example.com</p>
      </header>
      <div className={sidebar ? "grid h-full grid-cols-[68%_32%]" : "px-6 py-5"}>
        <main className={sidebar ? "px-5 py-5" : ""}>
          <p className="border-b pb-1 text-[8px] font-bold uppercase" style={{ borderColor: config.accent, color: config.accent }}>Professional profile</p>
          <div className="mt-2"><Lines /></div>
          <p className="mt-5 border-b pb-1 text-[8px] font-bold uppercase" style={{ borderColor: config.accent, color: config.accent }}>Experience</p>
          <p className="mt-2 text-[7px] font-bold">Regional Operations Manager</p>
          <p className="mb-2 text-[6px] text-slate-500">Leading UAE employer | 2021 to present</p>
          <Lines />
          <div className="mt-4"><Lines /></div>
        </main>
        {sidebar && (
          <aside className="h-full px-3 py-5" style={{ background: config.soft }}>
            <p className="text-[7px] font-bold uppercase" style={{ color: config.accent }}>Expertise</p>
            <p className="mt-2 text-[6px] leading-4 text-slate-600">Operations<br />Stakeholders<br />Compliance<br />Team leadership</p>
            <p className="mt-5 text-[7px] font-bold uppercase" style={{ color: config.accent }}>Languages</p>
            <p className="mt-2 text-[6px] leading-4 text-slate-600">English<br />Arabic</p>
          </aside>
        )}
      </div>
    </div>
  );
}
