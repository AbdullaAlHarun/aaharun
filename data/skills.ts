export type LayerId = "business" | "interface" | "api" | "database";

export type Layer = { id: LayerId; name: string; skills: string };

/** The four layers of the 3D stack, from top to bottom. */
export const layers: Layer[] = [
  { id: "business", name: "Business", skills: "Digital Business at BI, project coordination, Excel, Power BI" },
  { id: "interface", name: "Interface", skills: "React, Next.js, TypeScript, JavaScript, Tailwind CSS" },
  { id: "api", name: "API", skills: "C#, .NET, Node.js, Express, Python" },
  { id: "database", name: "Database", skills: "SQL, MySQL, MongoDB, pandas" },
];

export const route = [
  {
    title: "Understand the business",
    text: "I study strategy, marketing, management and new business models.",
    proof: "Digital Business at BI, 2026 to 2029",
  },
  {
    title: "Plan the project",
    text: "I managed mobile phone and software projects for five years. I followed the progress and kept everyone updated.",
    proof: "Project manager in Dhaka, 2014 to 2018",
  },
  {
    title: "Build the product",
    text: "I make the website people use and the API and database behind it.",
    proof: "Full-stack developer in Oslo, now",
  },
];
