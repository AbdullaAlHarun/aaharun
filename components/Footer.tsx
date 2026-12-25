import Image from "next/image";
import { site } from "@/data/site";

const links = [
  { label: "LinkedIn", href: site.linkedin, icon: "/icons/linkedin.svg" },
  { label: "GitHub", href: site.github, icon: "/icons/github.svg" },
  { label: "Email", href: `mailto:${site.email}`, icon: "/icons/email.svg" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <div>
          <p className="brand">{site.name}</p>
          <p className="footer-note">© {new Date().getFullYear()}, Oslo, Norway</p>
        </div>
        <nav aria-label="Connect">
          {links.map((link) => (
            <a key={link.label} href={link.href} aria-label={link.label}>
              <Image src={link.icon} alt="" width={22} height={22} />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
