import type { ReactNode } from "react";

export type IconName = "truck" | "spray" | "seat" | "house";

/* Two-colour gradients that give the icons soft light from above. */
const gradients: Record<string, [string, string]> = {
  cream: ["#fff8ee", "#ead8c6"],
  coral: ["#ff9a80", "#e8604b"],
  mint: ["#7df5df", "#1fbfa5"],
  sky: ["#a6d9f7", "#4b9bd0"],
  white: ["#ffffff", "#cfdade"],
};

const drawings: Record<IconName, (fill: (name: string) => string) => ReactNode> = {
  truck: (fill) => (
    <>
      <path d="M120 50h15q9 0 12 8l7 19q2 5 2 10v19q0 6-6 6h-30z" fill={fill("coral")} />
      <path d="M128 58h8q4 0 6 4l6 16h-20z" fill="#d9f3f5" />
      <rect x="8" y="30" width="118" height="82" rx="16" fill={fill("cream")} />
      <path d="M8 88h118v14q0 10-10 10H22q-14 0-14-12z" fill={fill("coral")} />
      <rect x="24" y="50" width="82" height="30" rx="4" fill="#27313a" />
      <rect x="34" y="66" width="8" height="12" rx="2" fill="#41e8cb" />
      <rect x="46" y="62" width="8" height="16" rx="2" fill="#fff3e3" />
      <circle cx="80" cy="70" r="7" fill="#ffc9a8" />
      <path d="M73 69a7 7 0 0 1 14 0z" fill="#ffffff" />
      <rect x="19" y="79" width="92" height="6" rx="3" fill="#ffffff" />
      <path d="M22 38h86l7 15H15z" fill="#ffffff" />
      <path d="M22 38h12.3l-3 15H15zM46.6 38h12.3l-.6 15H43.6zM71.2 38h12.3l2 15H71.9zM95.8 38H108l7 15h-14.7z" fill="#f0705a" />
      <circle cx="38" cy="112" r="14" fill="#171b20" />
      <circle cx="38" cy="112" r="6" fill="#cfdade" />
      <circle cx="120" cy="112" r="14" fill="#171b20" />
      <circle cx="120" cy="112" r="6" fill="#cfdade" />
    </>
  ),
  spray: (fill) => (
    <>
      <circle cx="24" cy="30" r="9" fill="#d9f3f5" opacity=".9" />
      <circle cx="40" cy="14" r="5" fill="#d9f3f5" opacity=".8" />
      <circle cx="12" cy="50" r="5" fill="#d9f3f5" opacity=".7" />
      <circle cx="21" cy="27" r="2.5" fill="#ffffff" />
      <path d="M62 38q-3 14-11 24h9q8-9 11-22z" fill="#e8604b" />
      <rect x="75" y="34" width="26" height="24" fill="#aebcc2" />
      <path d="M58 12h40q12 0 12 13v13H70q-12 0-15-8-3-10 3-18z" fill={fill("white")} />
      <rect x="70" y="50" width="36" height="11" rx="4" fill={fill("white")} />
      <path d="M66 62h44q14 4 15 18l3 42q1 14-13 14H61q-14 0-13-14l3-42q1-14 15-18z" fill={fill("mint")} />
      <rect x="62" y="82" width="52" height="38" rx="9" fill="#ffffff" />
      <path d="M88 88q11 13 11 19a11 11 0 0 1-22 0q0-6 11-19z" fill="#1fbfa5" />
      <path d="M57 80q1-8 7-10" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
    </>
  ),
  seat: (fill) => (
    <>
      <rect x="48" y="108" width="10" height="26" rx="4" fill="#171b20" />
      <rect x="102" y="108" width="10" height="26" rx="4" fill="#171b20" />
      <path d="M44 30q0-20 20-20h32q20 0 20 20v62H44z" fill={fill("sky")} />
      <path d="M56 32q0-10 10-10h28q10 0 10 10v42H56z" fill="#ffffff" opacity=".22" />
      <rect x="34" y="80" width="92" height="32" rx="14" fill={fill("sky")} />
      <rect x="40" y="83" width="80" height="10" rx="5" fill="#ffffff" opacity=".35" />
      <rect x="22" y="62" width="20" height="50" rx="10" fill="#f4f8f8" />
      <rect x="118" y="62" width="20" height="50" rx="10" fill="#f4f8f8" />
      <circle cx="80" cy="46" r="11" fill="#41e8cb" />
      <path d="M75 46l4 4 7-8" stroke="#10201f" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  house: (fill) => (
    <>
      <rect x="106" y="18" width="16" height="34" rx="3" fill="#cfdade" />
      <rect x="30" y="58" width="100" height="76" rx="8" fill={fill("cream")} />
      <path d="M73 13q7-6 14 0l61 50q6 6-2 9H14q-8-3-2-9z" fill={fill("coral")} />
      <path d="M66 134v-32a14 14 0 0 1 28 0v32z" fill="#1fbfa5" />
      <circle cx="87" cy="114" r="2.5" fill="#ffffff" />
      <rect x="40" y="86" width="18" height="20" rx="4" fill="#a6d9f7" />
      <rect x="102" y="86" width="18" height="20" rx="4" fill="#a6d9f7" />
      <path d="M49 86v20M40 96h18M111 86v20M102 96h18" stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="80" cy="48" r="8" fill="#ffe9d6" />
    </>
  ),
};

export default function ProjectIcon({ name, size }: { name: IconName; size: number }) {
  // Every icon gets its own gradient ids, so two icons on one page never mix.
  const id = (gradient: string) => `${name}-${gradient}`;

  return (
    <svg viewBox="0 0 160 140" width={size} height={(size * 140) / 160} aria-hidden="true" className="project-icon">
      <defs>
        {Object.entries(gradients).map(([gradient, [from, to]]) => (
          <linearGradient key={gradient} id={id(gradient)} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
      </defs>
      {drawings[name]((gradient) => `url(#${id(gradient)})`)}
    </svg>
  );
}
