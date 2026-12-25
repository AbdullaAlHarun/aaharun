export type Job = {
  period: string;
  title: string;
  place: string;
  text: string;
  logo?: { src: string; alt: string };
  tags: string[];
  links?: { label: string; url: string }[];
};

/** Newest first. */
export const jobs: Job[] = [
  {
    period: "2026 to 2029",
    title: "Bachelor's in Digital Business",
    logo: { src: "/logos/bi.webp", alt: "BI logo" },
    place: "BI Norwegian Business School, Oslo",
    text: "How companies grow with technology: strategy, marketing, management and new business models.",
    tags: ["Strategy", "Business models", "Management"],
  },
  {
    period: "2025 to now",
    title: "Backend Development",
    logo: { src: "/logos/goxtad.svg", alt: "Goxtad logo" },
    place: "Goxtad Akademiet (formerly Gokstad), Oslo",
    text: "Building APIs and databases, with login, roles and tests.",
    tags: ["C#", ".NET", "MySQL", "Docker"],
  },
  {
    period: "2023 to now",
    title: "Freelance frontend developer",
    logo: { src: "/logos/portfolio.svg", alt: "" },
    place: "Self-employed, Oslo",
    text: "I build, test and maintain responsive websites for clients.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "AI coding agents"],
    links: [
      { label: "norvogn.no", url: "https://norvogn.no" },
      { label: "vasky-renhold.no", url: "https://vasky-renhold.no" },
    ],
  },
  {
    period: "2023 to 2025",
    title: "Frontend Development",
    logo: { src: "/logos/noroff.webp", alt: "Noroff logo" },
    place: "Noroff, Oslo",
    text: "Two years of frontend work. Won the Golden Egg award for Best Student Work in 2024.",
    tags: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    period: "2020 to 2023",
    title: "Warehouse operative",
    logo: { src: "/logos/dsv.svg", alt: "DSV logo" },
    place: "DSV, Vestby",
    text: "Prepared and checked customer orders, and supported packaging and stock movement.",
    tags: [],
  },
  {
    period: "2014 to 2018",
    title: "Project manager",
    place: "MH Technology, Dhaka",
    text: "Coordinated software projects across technical teams, tracked delivery and updated stakeholders.",
    tags: ["Project coordination", "Delivery", "Stakeholders"],
  },
];

export const facts: { label: string; value: string; logo?: string }[] = [
  { label: "Award", value: "Best Student Work 2024, Noroff" },
  { label: "Also studied", value: "Biology at Jagannath University, bachelor's 2014 and master's 2016", logo: "/logos/jagannath.webp" },
  { label: "Languages", value: "English and Bengali, learning Norwegian" },
];
