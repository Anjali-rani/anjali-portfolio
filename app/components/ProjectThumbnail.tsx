import React from "react";

export type ThumbnailType = "finance" | "workflow" | "dashboard" | "logistics";

const themes: Record<ThumbnailType, { from: string; to: string; accent: string }> = {
  finance: { from: "#1e1b4b", to: "#312e81", accent: "#818cf8" },
  workflow: { from: "#0c4a6e", to: "#075985", accent: "#38bdf8" },
  dashboard: { from: "#3b0764", to: "#581c87", accent: "#c084fc" },
  logistics: { from: "#064e3b", to: "#065f46", accent: "#34d399" },
};

export default function ProjectThumbnail({ type }: { type: ThumbnailType }) {
  const t = themes[type];

  const icons: Record<ThumbnailType, React.ReactNode> = {
    finance: (
      <>
        <rect x="5" y="9" width="14" height="9" rx="1.5" fill="none" stroke={t.accent} strokeWidth="1.5" />
        <path d="M8 13h2M8 15h4" stroke={t.accent} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="16.5" cy="12.5" r="1.5" fill={t.accent} />
      </>
    ),
    workflow: (
      <>
        <rect x="4" y="11" width="6" height="5" rx="1" fill="none" stroke={t.accent} strokeWidth="1.5" />
        <rect x="14" y="8" width="6" height="5" rx="1" fill="none" stroke={t.accent} strokeWidth="1.5" />
        <path d="M10 13.5h4" stroke={t.accent} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 10.5h-1.5a1.5 1.5 0 00-1.5 1.5v1.5" stroke={t.accent} strokeWidth="1.5" fill="none" />
      </>
    ),
    dashboard: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="1.5" fill="none" stroke={t.accent} strokeWidth="1.5" />
        <path d="M4 10h16" stroke={t.accent} strokeWidth="1.5" />
        <rect x="7" y="13" width="4" height="4" rx="0.5" fill={t.accent} opacity="0.4" />
        <rect x="13" y="13" width="4" height="4" rx="0.5" fill={t.accent} opacity="0.7" />
      </>
    ),
    logistics: (
      <>
        <rect x="3" y="12" width="10" height="6" rx="1" fill="none" stroke={t.accent} strokeWidth="1.5" />
        <circle cx="6" cy="18" r="1.5" fill={t.accent} />
        <circle cx="10" cy="18" r="1.5" fill={t.accent} />
        <path d="M13 14h5M15 12v6" stroke={t.accent} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <defs>
        <linearGradient id={`grad-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.from} />
          <stop offset="100%" stopColor={t.to} />
        </linearGradient>
      </defs>
      <rect width="24" height="24" fill={`url(#grad-${type})`} />
      <g opacity="0.15">
        <circle cx="4" cy="4" r="8" fill={t.accent} />
        <circle cx="22" cy="20" r="10" fill={t.accent} />
      </g>
      <g opacity="0.9">{icons[type]}</g>
    </svg>
  );
}
