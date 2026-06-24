type Certificate = {
  title: string;
  issuer: string;
  file: string;
};

const certificates: Certificate[] = [
  {
    title: "Automation Developer Professional Training",
    issuer: "UiPath Academy",
    file: "/certificates/Anjali_AutomatiinDeveloper_ProfessionalTraining_Cert.pdf",
  },
  {
    title: "Specialized AI Associate Training",
    issuer: "UiPath Academy",
    file: "/certificates/Anjali_Specialized AI Associate_TrainingCert.pdf",
  },
  {
    title: "Automation Developer Specialized AI Professional Diploma",
    issuer: "UiPath Certified Professional",
    file: "/certificates/Automation Developer - Specialized AI Professional Training (v2023.10)_Anjali Rani_en-US_diploma.pdf",
  },
  {
    title: "Automation Developer Associate Diploma",
    issuer: "UiPath Certified Professional",
    file: "/certificates/Automation Developer Associate Training (v2023.10)_Anjali Rani_en-US_diploma.pdf",
  },
  {
    title: "Automation Developer Professional Diploma",
    issuer: "UiPath Certified Professional",
    file: "/certificates/Automation Developer Professional Training (v2023.10)_Anjali Rani_en-US_diploma (1).pdf",
  },
];

function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <a
      href={certificate.file}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-xl p-5 border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-200 flex items-start gap-4"
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-blue-500/10 border border-blue-500/20 text-blue-400">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-6 h-6"
        >
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors leading-snug">
          {certificate.title}
        </h3>
        <p className="text-xs text-white/40 mt-1">{certificate.issuer}</p>
        <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-cyan-400">
          <span>View Certificate</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-3 h-3"
          >
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </div>
      </div>
    </a>
  );
}

export default function Certifications() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 py-10">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Certifications</h2>
        <p className="text-sm mt-1 text-white/40">
          UiPath Academy & Certified Professional credentials
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.file} certificate={certificate} />
        ))}
      </div>
    </section>
  );
}
