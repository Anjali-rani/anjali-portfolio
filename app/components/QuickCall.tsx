export default function QuickCall() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 py-10">
      <div
        className="rounded-xl overflow-hidden flex flex-col md:flex-row w-full"
        style={{ border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="flex-1 p-8" style={{ backgroundColor: "#111111" }}>
          <span
            className="text-xs font-semibold tracking-widest"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            START HERE
          </span>
          <h2 className="text-2xl font-semibold text-white mt-2 mb-6 leading-tight">
            Let&apos;s hop on a quick call and streamline your{" "}
            <em className="text-gray-300">business processes.</em>
          </h2>
          <div className="space-y-5">
            <div>
              <h3
                className="text-sm font-medium mb-1"
                style={{ color: "#2dd4bf" }}
              >
                Need to automate manual tasks?
              </h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                Let&apos;s evaluate your workflows and find RPA solutions.
              </p>
            </div>
            <div>
              <h3
                className="text-sm font-medium mb-1"
                style={{ color: "#38bdf8" }}
              >
                Scaling your bot environment?
              </h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                I can help architect robust Orchestrator or Power Automate deployments.
              </p>
            </div>
            <div>
              <h3
                className="text-sm font-medium mb-1"
                style={{ color: "#fb923c" }}
              >
                In Pune?
              </h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                Perfect! Let&apos;s grab a coffee and brainstorm your automation roadmap in person.
              </p>
            </div>
          </div>
        </div>

        <div
          className="flex-1 p-8 flex flex-col items-center justify-center text-center"
          style={{ backgroundColor: "#0b1120" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{
              border: "1px dashed rgba(45, 212, 191, 0.4)",
              backgroundColor: "rgba(45, 212, 191, 0.05)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="1.5"
              className="w-7 h-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.733.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Ready to chat?
          </h3>
          <p
            className="text-sm px-4 mb-6"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Schedule a free 30-minute discovery call to discuss how RPA can save your team hundreds of hours.
          </p>
          <div className="flex flex-col gap-3 w-full">
            <a
              href="mailto:anjalirani009@gmail.com"
              className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              Send an Email
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="2"
                className="w-4 h-4"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/anjali-r-ba399415b"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              Connect on LinkedIn
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-[#2dd4bf]"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}