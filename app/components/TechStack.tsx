type Tech = {
  name: string;
  iconText?: string;
};

type Category = {
  label: string;
  techs: Tech[];
};

const categories: Category[] = [
  {
    label: "RPA & AUTOMATION",
    techs: [
      { name: "UiPath", iconText: "Ui" },
      { name: "Power Automate", iconText: "PA" },
      { name: "Power Apps", iconText: "PA" },
      { name: "Power Virtual Agents", iconText: "🤖" },
    ],
  },
  {
    label: "AI & COGNITIVE",
    techs: [
      { name: "Azure Cognitive Services", iconText: "Az" },
      { name: "Document Understanding", iconText: "DU" },
      { name: "OCR / Regex", iconText: "🔍" },
      { name: "ChatGPT Integration", iconText: "AI" },
    ],
  },
  {
    label: "SCRIPTING",
    techs: [
      { name: "Python", iconText: "Py" },
      { name: "VB.NET", iconText: "VB" },
      { name: "Google Apps Script", iconText: "JS" },
      { name: "Excel Macros / VBA", iconText: "Ex" },
    ],
  },
  {
    label: "WORKFLOW & AGILE",
    techs: [
      { name: "Scrum", iconText: "🔄" },
      { name: "JIRA", iconText: "J" },
      { name: "Confluence", iconText: "C" },
      { name: "Sprint Planning", iconText: "📅" },
    ],
  },
];

function TechBadge({ tech }: { tech: Tech }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm cursor-default transition-colors duration-150 bg-white/5 border border-white/[0.08] text-white/75 hover:bg-white/10 hover:text-white">
      <span className="w-4 h-4 text-xs flex items-center justify-center text-blue-400 font-bold">
        {tech.iconText}
      </span>
      <span className="whitespace-nowrap">{tech.name}</span>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 py-10">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Tech & Tools</h2>
        <p className="text-sm mt-1 text-white/40">Technologies driving my automation solutions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.label}
            className="rounded-xl p-4 border border-white/[0.08] bg-white/[0.02]"
          >
            <p className="text-xs font-semibold tracking-widest mb-3 text-white/30">
              {cat.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.techs.map((tech) => (
                <TechBadge key={tech.name} tech={tech} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}