type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: "Software Engineer RPA",
    company: "Principal Global Services",
    period: "July 2023 – Present",
    location: "Pune, Maharashtra",
    highlights: [
      "Built end-to-end RPA and agentic AI automations that cut manual effort by ~80% and lifted operational efficiency by ~90%.",
      "Automated reporting pipelines across Excel, SharePoint, and web apps, saving 500+ hours/month.",
      "Managed production bots on UiPath Orchestrator with 99%+ uptime through deployment, monitoring, and incident response.",
      "Led Agile delivery as Scrum Master, running sprint planning and stand-ups for high-visibility automation programs.",
    ],
    tags: ["UiPath", "Power Automate", "Agentic AI", "Orchestrator", "Scrum"],
  },
  {
    role: "Programmer Analyst",
    company: "Cognizant Technology Solutions",
    period: "June 2021 – July 2023",
    location: "Pune, Maharashtra",
    highlights: [
      "Delivered RPA solutions that reduced processing time by 40–60% across finance and e-commerce accounts.",
      "Built conversational AI bots with Power Virtual Agents and Azure Cognitive Services, handling OCR and document processing at scale.",
      "Owned requirements, UAT support, and technical documentation, cutting delivery gaps by ~30%.",
      "Supported global delivery for Fortune-class clients while maintaining compliance and SLA standards.",
    ],
    tags: ["UiPath", "Power Virtual Agents", "Azure AI", "OCR", "Global Delivery"],
  },
  {
    role: "RPA Developer Intern / Freelancer",
    company: "Omnisys Solutions Pvt. Ltd.",
    period: "June 2020 – May 2021",
    location: "Pune, Maharashtra",
    highlights: [
      "Deployed UiPath workflows that cut invoice processing time by 70% for small-business clients.",
      "Built cloud flows for e-commerce and logistics, automating form submissions and data logging end-to-end.",
      "Delivered full-stack automations combining UiPath, Power Automate Desktop, PVA, and Azure Cognitive Services.",
      "Wrote Python scripts to accelerate internal workflows and reduce repetitive tasks.",
    ],
    tags: ["UiPath", "Power Automate", "Python", "Azure AI", "Cloud Flows"],
  },
];

const tagColors: Record<string, { bg: string; text: string }> = {
  default: { bg: "rgba(255,255,255,0.06)", text: "rgba(255,255,255,0.65)" },
  UiPath: { bg: "rgba(250, 70, 22, 0.15)", text: "#fa4616" },
  "Power Automate": { bg: "rgba(0, 120, 212, 0.15)", text: "#60a5fa" },
  "Power Virtual Agents": { bg: "rgba(116, 39, 116, 0.15)", text: "#c084fc" },
  "Azure AI": { bg: "rgba(0, 138, 215, 0.15)", text: "#38bdf8" },
  "Agentic AI": { bg: "rgba(34, 197, 94, 0.15)", text: "#86efac" },
  Orchestrator: { bg: "rgba(236, 72, 153, 0.15)", text: "#f472b6" },
  Scrum: { bg: "rgba(99, 102, 241, 0.15)", text: "#a5b4fc" },
  OCR: { bg: "rgba(236, 72, 153, 0.15)", text: "#f472b6" },
  Python: { bg: "rgba(234, 179, 8, 0.15)", text: "#fde047" },
  "Cloud Flows": { bg: "rgba(3, 131, 135, 0.12)", text: "#2dd4bf" },
  "Global Delivery": { bg: "rgba(245, 158, 11, 0.15)", text: "#fbbf24" },
};

function getTagStyle(tag: string) {
  return tagColors[tag] || tagColors.default;
}

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <div className="rounded-xl p-5 border border-white/[0.08] bg-white/[0.02]">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
        <div>
          <h3 className="text-base font-semibold text-white">{item.role}</h3>
          <p className="text-sm text-white/60">{item.company}</p>
        </div>
        <div className="text-xs text-white/40 sm:text-right">
          <p>{item.period}</p>
          <p>{item.location}</p>
        </div>
      </div>

      <ul className="space-y-2 mb-4">
        {item.highlights.map((highlight) => (
          <li key={highlight} className="flex items-start gap-2 text-sm text-white/65 leading-relaxed">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-400/70 flex-shrink-0" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5">
        {item.tags.map((tag) => {
          const style = getTagStyle(tag);
          return (
            <span
              key={tag}
              className="text-[11px] px-2 py-0.5 rounded-md whitespace-nowrap"
              style={{ backgroundColor: style.bg, color: style.text }}
            >
              {tag}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 py-10">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Work Experience</h2>
        <p className="text-sm mt-1 text-white/40">My professional journey in automation</p>
      </div>

      <div className="relative">
        {/* Vertical trunk line */}
        <div
          className="absolute left-3 top-2 bottom-2 w-px hidden sm:block"
          style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
        />

        <div className="space-y-8">
          {experiences.map((item) => (
            <div key={item.company} className="relative sm:pl-10">
              {/* Timeline node */}
              <div
                className="hidden sm:flex absolute left-0 top-5 w-6 h-6 rounded-full items-center justify-center z-10"
                style={{
                  backgroundColor: "#0a0a0a",
                  border: "2px solid rgba(34, 211, 238, 0.45)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "rgba(34, 211, 238, 0.85)" }}
                />
              </div>

              {/* Horizontal branch line */}
              <div
                className="hidden sm:block absolute left-3 top-7 w-5 h-px"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
              />

              <ExperienceCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
