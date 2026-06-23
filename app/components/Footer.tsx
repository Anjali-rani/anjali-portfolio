import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="w-full mt-10 py-10 overflow-hidden"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        backgroundColor: "#0a0a0a",
      }}
    >
      <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        <div>
          <h4 className="font-semibold text-white mb-1">Anjali Rani</h4>
          <p style={{ color: "rgba(255,255,255,0.5)" }}>
            RPA Developer & Scrum Master building scalable automation solutions.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            href="/blogs"
            className="transition-colors hover:text-white"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Blog
          </Link>
          <Link
            href="/projects"
            className="transition-colors hover:text-white"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Projects
          </Link>
          <Link
            href="/sitemap"
            className="transition-colors hover:text-white"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Sitemap
          </Link>
          <a
            href="mailto:anjalirani009@gmail.com"
            className="transition-colors hover:text-white"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Email Me
          </a>
        </div>
        <div className="flex sm:justify-end gap-4">
          <a
            href="https://linkedin.com/in/anjali-rani"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "rgba(255,255,255,0.5)" }}
            className="hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="https://youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "rgba(255,255,255,0.5)" }}
            className="hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
        </div>
      </div>
      <div
        className="max-w-4xl mx-auto px-6 mt-8 pt-6 text-center"
        style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
      >
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          © 2026 Anjali Rani
        </p>
      </div>
    </footer>
  );
}