import type { ReactNode } from "react";

export type IconName = "seat" | "house" | "robot";

/* Two-colour gradients that give the icons soft light from above. */
const gradients: Record<string, [string, string]> = {
  cream: ["#fff8ee", "#ead8c6"],
  coral: ["#ff9a80", "#e8604b"],
  mint: ["#7df5df", "#1fbfa5"],
  sky: ["#a6d9f7", "#4b9bd0"],
  white: ["#ffffff", "#cfdade"],
};

const drawings: Record<IconName, (fill: (name: string) => string) => ReactNode> = {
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
  robot: (fill) => (
    <>
      <path d="M80 30V14" stroke="#8fa3ad" strokeWidth="6" strokeLinecap="round" />
      <circle cx="80" cy="12" r="8" fill={fill("coral")} />
      <rect x="14" y="62" width="16" height="34" rx="8" fill={fill("sky")} />
      <rect x="130" y="62" width="16" height="34" rx="8" fill={fill("sky")} />
      <rect x="26" y="30" width="108" height="96" rx="28" fill={fill("mint")} />
      <rect x="40" y="48" width="80" height="50" rx="20" fill="#151818" />
      <circle cx="63" cy="73" r="8" fill={fill("white")} />
      <circle cx="97" cy="73" r="8" fill={fill("white")} />
      <path d="M66 111h28" stroke="#151818" strokeWidth="6" strokeLinecap="round" />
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
