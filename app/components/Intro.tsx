import Image from "next/image";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anjali-r-ba399415b",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@roboticprocessautomation7129",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Resume",
    href: "https://twilight-sunset-413.linkyhost.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
      >
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
];

export default function Intro() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 pt-12 pb-6 space-y-4">
      {/* Profile Card */}
      <div className="rounded-xl p-5 border border-white/[0.08] bg-white/[0.03]">
        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-6">
          <div className="flex gap-4 w-full sm:w-auto">
            {/* Taller Portrait Aspect Ratio applied here */}
            <div className="relative w-20 h-28 sm:w-20 sm:h-28 rounded-lg flex-shrink-0 overflow-hidden bg-[#1a1a1a]">
              <Image
                src="/Anjaliphoto.jpg"
                alt="Anjali Rani"
                fill
                className="object-cover"
                priority
                sizes="80px"
              />
            </div>

            <div className="space-y-1.5 min-w-0 pt-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl font-bold text-white tracking-wide">
                  Anjali Rani
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-blue-400"></span>
                  Pune, MH
                </span>
              </div>

              <div className="text-sm text-white/60 font-medium">
                Intelligent Automation Developer
              </div>

              <div className="flex flex-col gap-1 mt-1.5">
                <div className="flex items-center gap-1.5 text-sm text-white/45 truncate">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-3.5 h-3.5 flex-shrink-0"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <a
                    href="mailto:anjalirani009@gmail.com"
                    className="hover:text-white transition-colors truncate"
                  >
                    anjalirani009@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-white/45 truncate">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-3.5 h-3.5 flex-shrink-0"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.733.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <a
                    href="tel:+919867289017"
                    className="hover:text-white transition-colors truncate"
                  >
                    +91 98672 89017
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0 pt-1">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
                className={`transition-all duration-200 ${
                  s.label === "Resume"
                    ? "text-yellow-500 hover:text-yellow-400 drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="my-5 border-t border-white/[0.07]" />

        <div className="space-y-3 text-sm leading-relaxed text-white/70">
          <p>
            Hi, I&apos;m{" "}
            <strong className="text-white font-semibold">Anjali</strong>, an RPA
            Developer and Scrum Master with 5+ years of experience based in{" "}
            <span>🇮🇳</span> Pune, Maharashtra.
          </p>
          <p>
            I build scalable automation solutions and lead Agile teams to drive
            operational efficiency. From{" "}
            <strong className="text-white font-semibold">
              UiPath and Power Automate
            </strong>{" "}
            to Python scripts and Azure Cognitive Services, I focus on improving
            system performance and maximizing business value through disciplined
            execution.
          </p>
          <p>
            You can reach me on{" "}
            <a
              href="https://www.linkedin.com/in/anjali-r-ba399415b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:underline transition-colors"
            >
              <strong className="font-semibold">LinkedIn</strong>
            </a>{" "}
            or via{" "}
            <a
              href="mailto:anjalirani009@gmail.com"
              className="text-white hover:underline transition-colors"
            >
              <strong className="font-semibold">Email</strong>
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
