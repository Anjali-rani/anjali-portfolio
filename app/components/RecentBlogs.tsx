import Image from "next/image";
import Link from "next/link";

type Video = {
  id: string;
  title: string;
  published: string;
  views: string;
};

const recentVideos: Video[] = [
  {
    id: "Uiz8mLmORCk",
    title: "Power Automate Cloud: Upload documents to SharePoint and display attachments | workflow Guide",
    published: "7 months ago",
    views: "36",
  },
  {
    id: "w9DdmeXu3eo",
    title: "UiPath + ChatGPT Integration | Automate Workflows with AI",
    published: "1 year ago",
    views: "325",
  },
];

export default function RecentBlogs() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 py-10">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-white">Recent Videos</h2>
          <p className="text-sm mt-1 text-white/40">Tutorials & walkthroughs</p>
        </div>
        <Link
          href="/blogs"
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
        {recentVideos.map((video) => (
          <a
            key={video.id}
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl overflow-hidden flex flex-col border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-200"
          >
            <div className="relative w-full h-40 bg-[#111] overflow-hidden">
              <Image
                src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                alt={video.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 gap-2">
              <h3 className="text-sm font-semibold leading-snug text-white group-hover:text-red-400 transition-colors">
                {video.title}
              </h3>
              <div className="flex items-center gap-3 mt-auto text-[11px] text-white/40">
                <span className="flex items-center gap-1">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                  </svg>
                  {video.views} views
                </span>
                <span>{video.published}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
