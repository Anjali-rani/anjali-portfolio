import Link from "next/link";

type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  image?: string;
};

const projects: Project[] = [
  {
    title: "Data Extraction Automation (Mastercard & VISA)",
    description:
      "Developed robust regex-based logic and Document Understanding to extract critical financial and transaction data from large volumes of unstructured files.",
    tags: ["UiPath", "Document Understanding", "Regex", "Finance"],
  },
  {
    title: "Ticket Submission & Approval Pipeline",
    description:
      "Built an end-to-end automated workflow for internal ticket submissions, integrating email notifications and SharePoint tracking to reduce manual response time.",
    tags: ["Power Automate", "SharePoint", "MS Forms", "Outlook"],
  },
  {
    title: "E-Bill Insights Dashboard",
    description:
      "Designed a responsive Power Apps interface integrated with Power Automate to present billing data in real-time, enabling faster stakeholder analysis.",
    tags: ["Power Apps", "Power Automate", "SharePoint"],
  },
  {
    title: "Shipping Line Schedule Extraction",
    description:
      "Leveraged OCR and Azure Cognitive Services to extract logistics schedules from PDF attachments and emails, integrating real-time data to prevent delays.",
    tags: ["UiPath", "Azure AI", "OCR", "Logistics"],
  },
];

const tagColors: Record<string, { bg: string; text: string }> = {
  default: { bg: "rgba(255,255,255,0.06)", text: "rgba(255,255,255,0.65)" },
  "UiPath": { bg: "rgba(250, 70, 22, 0.15)", text: "#fa4616" }, // UiPath Orange
  "Power Automate": { bg: "rgba(0, 120, 212, 0.15)", text: "#60a5fa" }, // Microsoft Blue
  "Power Apps": { bg: "rgba(116, 39, 116, 0.15)", text: "#c084fc" }, // Power Apps Purple
  "Azure AI": { bg: "rgba(0, 138, 215, 0.15)", text: "#38bdf8" },
  "SharePoint": { bg: "rgba(3, 131, 135, 0.15)", text: "#2dd4bf" },
};

function getTagStyle(tag: string) {
  return tagColors[tag] || tagColors.default;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="rounded-xl overflow-hidden flex flex-col border border-white/[0.08] bg-white/[0.02]">
      <div className="w-full h-32 flex items-center justify-center bg-[#111] border-b border-white/[0.06]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.5"
          className="w-10 h-10"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[12px] text-white/35">{"⚙️"}</span>
            <h3 className="text-sm font-semibold text-white">
              {project.title}
            </h3>
          </div>
        </div>
        
        <p className="text-xs leading-relaxed flex-1 text-white/55">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
          {project.tags.map((tag) => {
            const style = getTagStyle(tag);
            return (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md whitespace-nowrap"
                style={{ backgroundColor: style.bg, color: style.text }}
              >
                {tag}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 py-10">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-white">Automation Projects</h2>
          <p className="text-sm mt-1 text-white/40">Workflows & Bots I&apos;ve built</p>
        </div>
        <Link
          href="/projects"
          className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg transition-colors duration-150 border border-white/10 text-white/55 bg-white/[0.03] hover:text-white hover:bg-white/[0.07]"
        >
          View All
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-3.5 h-3.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}