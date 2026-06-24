import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectThumbnail, { ThumbnailType } from "../components/ProjectThumbnail";

type Project = {
  title: string;
  description: string;
  tags: string[];
  thumbnail: ThumbnailType;
};

const projects: Project[] = [
  {
    title: "Data Extraction Automation (Mastercard & VISA)",
    description:
      "Developed robust regex-based logic and Document Understanding to extract critical financial and transaction data from large volumes of unstructured files.",
    tags: ["UiPath", "Document Understanding", "Regex", "Finance"],
    thumbnail: "finance",
  },
  {
    title: "Ticket Submission & Approval Pipeline",
    description:
      "Built an end-to-end automated workflow for internal ticket submissions, integrating email notifications and SharePoint tracking to reduce manual response time.",
    tags: ["Power Automate", "SharePoint", "MS Forms", "Outlook"],
    thumbnail: "workflow",
  },
  {
    title: "E-Bill Insights Dashboard",
    description:
      "Designed a responsive Power Apps interface integrated with Power Automate to present billing data in real-time, enabling faster stakeholder analysis.",
    tags: ["Power Apps", "Power Automate", "SharePoint"],
    thumbnail: "dashboard",
  },
  {
    title: "Shipping Line Schedule Extraction",
    description:
      "Leveraged OCR and Azure Cognitive Services to extract logistics schedules from PDF attachments and emails, integrating real-time data to prevent delays.",
    tags: ["UiPath", "Azure AI", "OCR", "Logistics"],
    thumbnail: "logistics",
  },
];

const tagColors: Record<string, { bg: string; text: string }> = {
  default: { bg: "rgba(255,255,255,0.06)", text: "rgba(255,255,255,0.65)" },
  UiPath: { bg: "rgba(250, 70, 22, 0.15)", text: "#fa4616" },
  "Power Automate": { bg: "rgba(0, 120, 212, 0.15)", text: "#60a5fa" },
  "Power Apps": { bg: "rgba(116, 39, 116, 0.15)", text: "#c084fc" },
  "Azure AI": { bg: "rgba(0, 138, 215, 0.15)", text: "#38bdf8" },
  SharePoint: { bg: "rgba(3, 131, 135, 0.15)", text: "#2dd4bf" },
  "Document Understanding": { bg: "rgba(34, 197, 94, 0.15)", text: "#86efac" },
  Regex: { bg: "rgba(234, 179, 8, 0.15)", text: "#fde047" },
  Finance: { bg: "rgba(99, 102, 241, 0.15)", text: "#a5b4fc" },
  "MS Forms": { bg: "rgba(0, 120, 212, 0.12)", text: "#93c5fd" },
  Outlook: { bg: "rgba(0, 114, 198, 0.12)", text: "#7dd3fc" },
  OCR: { bg: "rgba(236, 72, 153, 0.15)", text: "#f472b6" },
  Logistics: { bg: "rgba(245, 158, 11, 0.15)", text: "#fbbf24" },
};

function getTagStyle(tag: string) {
  return tagColors[tag] || tagColors.default;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="rounded-xl overflow-hidden flex flex-col border border-white/[0.08] bg-white/[0.02]">
      <div className="w-full h-48 overflow-hidden bg-[#111] border-b border-white/[0.06]">
        <ProjectThumbnail type={project.thumbnail} />
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[12px] text-white/35">{"⚙️"}</span>
            <h3 className="text-sm font-semibold text-white">{project.title}</h3>
          </div>
        </div>

        <p className="text-sm leading-relaxed flex-1 text-white/60">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4 pt-2 border-t border-white/[0.04]">
          {project.tags.map((tag) => {
            const style = getTagStyle(tag);
            return (
              <span
                key={tag}
                className="text-[11px] font-medium px-2.5 py-1 rounded-md"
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
    <main
      className="min-h-screen selection:bg-cyan-500/30 flex flex-col"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      <Navbar />

      <div className="flex-1 w-full">
        <section className="max-w-4xl w-full mx-auto px-4 py-12 md:py-16">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
            <p className="text-base text-white/50">
              RPA and automation solutions I&apos;ve designed and delivered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
