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
    text: "I study strategy, marketing, management and how companies use technology.",
    tags: ["Strategy", "Business models", "Management"],
  },
  {
    period: "2025 to now",
    title: "Backend Development",
    logo: { src: "/logos/goxtad.svg", alt: "Goxtad logo" },
    place: "Goxtad Akademiet (formerly Gokstad), Oslo",
    text: "I learn to build APIs and databases with login, user roles and tests.",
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
    text: "Two years of frontend studies. I won the Golden Egg award for Best Student Work in 2024.",
    tags: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    period: "2020 to 2023",
    title: "Warehouse operative",
    logo: { src: "/logos/dsv.svg", alt: "DSV logo" },
    place: "Logent, at DSV in Vestby",
    text: "I watched automated vehicles on a software dashboard, answered system alerts and fixed scanning errors.",
    tags: ["Automation", "Problem solving"],
  },
  {
    period: "2014 to 2018",
    title: "Project manager",
    place: "MH Technology, Dhaka",
    text: "I managed mobile phone and software projects, tracked deadlines and budgets, and kept clients updated.",
    tags: ["Project coordination", "Delivery", "Stakeholders"],
  },
];

export const facts: { label: string; value: string; logo?: string }[] = [
  { label: "Award", value: "Best Student Work 2024, Noroff" },
  { label: "Also studied", value: "Biology at Jagannath University, bachelor's 2014 and master's 2016", logo: "/logos/jagannath.webp" },
  { label: "Languages", value: "English and Bengali, learning Norwegian" },
];
