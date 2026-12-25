"use client";

import { useRef, useState, type PointerEvent } from "react";
import ContourMap from "@/components/ContourMap";
import LayerStack from "@/components/LayerStack";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/data/site";
import { layers, type LayerId } from "@/data/skills";

export default function Hero() {
  const [active, setActive] = useState<LayerId | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // Saves the mouse position (-1 to 1) in CSS variables. The 3D layers use them to move.
  const followMouse = (event: PointerEvent) => {
    const element = root.current;
    if (!element || event.pointerType === "touch") return;
    const box = element.getBoundingClientRect();
    element.style.setProperty("--mx", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    element.style.setProperty("--my", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };

  return (
    <div id="top" ref={root} className="hero" onPointerMove={followMouse}>
      <ContourMap seed={0} />
      <header className="header wrap">
        <a className="brand" href="#top">
          {site.name}
        </a>
        <nav aria-label="Main">
          <a href="#business">Digital Business</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
      </header>

      <div className="hero-main wrap">
        <div className="hero-text">
          <h1>I connect business and code.</h1>
          <p className="lead">
            I&apos;m a full-stack developer and a Digital Business student at BI Norwegian Business School in Oslo. I can
            follow a product from the business goal down to the database.
          </p>
          <div className="actions">
            <a className="button" href={site.cv} download>
              Download CV
            </a>
            <a className="text-link" href="#work">
              See my work
            </a>
          </div>
          <p className="muted">Open to internships and roles in software development and digital business.</p>
        </div>
        <LayerStack active={active} />
      </div>

      <section className="skills wrap" aria-label="Skills by layer">
        {layers.map((layer) => (
          <button
            key={layer.id}
            type="button"
            className="skill"
            aria-pressed={active === layer.id}
            onClick={() => setActive(active === layer.id ? null : layer.id)}
          >
            <span className="skill-name">
              <span className={`swatch swatch-${layer.id}`} />
              {layer.name}
            </span>
            <span className="muted">{layer.skills}</span>
          </button>
        ))}
      </section>
    </div>
  );
}
