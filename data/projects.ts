export type ClientProject = {
  id: string;
  name: string;
  logo: string;
  description: string;
  tech: string;
  url: string;
  domain: string;
  desktop: { src: string; width: number; height: number; alt: string };
  phone: { src: string; width: number; height: number; alt: string };
  /** Which side the phone stands on. */
  phoneSide: "left" | "right";
};

export const clientProjects: ClientProject[] = [
  {
    id: "norvogn",
    name: "Norvogn",
    logo: "/logos/norvogn.svg",
    description:
      "An online showroom for food trucks and trailers. Customers compare models, read a buying guide and ask for a quote, in Norwegian or English.",
    tech: "Next.js, TypeScript, Tailwind CSS",
    url: "https://norvogn.no",
    domain: "norvogn.no",
    desktop: { src: "/projects/norvogn.webp", width: 1328, height: 2448, alt: "Norvogn home page with a silver food trailer" },
    phone: { src: "/projects/norvogn-phone.webp", width: 485, height: 992, alt: "Norvogn on a phone" },
    phoneSide: "right",
  },
  {
    id: "vasky",
    name: "Vasky",
    logo: "/logos/vasky.webp",
    description:
      "A website for a cleaning company in the Oslo area. Visitors see services and prices, read customer reviews and send a quote request.",
    tech: "Next.js, Norwegian and English",
    url: "https://vasky-renhold.no",
    domain: "vasky-renhold.no",
    desktop: { src: "/projects/vasky.webp", width: 1328, height: 2412, alt: "Vasky home page with a cleaner in a bright living room" },
    phone: { src: "/projects/vasky-phone.webp", width: 485, height: 992, alt: "Vasky on a phone" },
    phoneSide: "left",
  },
];
