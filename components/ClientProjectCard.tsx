"use client";

import Image from "next/image";
import { useState } from "react";
import Logo from "@/components/Logo";
import type { ClientProject } from "@/data/projects";

export default function ClientProjectCard({ project }: { project: ClientProject }) {
  const [scrolled, setScrolled] = useState(false);

  return (
    <article id={project.id} className={`project project-${project.phoneSide}`}>
      <div className={`stage stage-${project.id} phone-${project.phoneSide} ${scrolled ? "is-scrolled" : ""}`}>
        <div className="browser">
          <div className="browser-bar">{project.domain}</div>
          <div className="browser-page">
            <Image {...project.desktop} alt={project.desktop.alt} />
          </div>
        </div>
        <div className="phone">
          <Image {...project.phone} alt={project.phone.alt} />
        </div>
      </div>

      <div className="project-text">
        <h3>
          <Logo src={project.logo} alt="" />
          {project.name}
        </h3>
        <div>
          <p className="project-description">{project.description}</p>
          <p className="muted">{project.tech}</p>
          <div className="actions">
            <a className="button button-plain" href={project.url}>
              Visit {project.domain}
            </a>
            <button type="button" className="text-link" onClick={() => setScrolled(!scrolled)}>
              {scrolled ? "Back to the top" : "Scroll through the page"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
