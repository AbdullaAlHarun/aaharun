"use client";

import { useEffect, useRef, useState } from "react";
import ContourMap from "@/components/ContourMap";
import { site } from "@/data/site";

const topics = ["an internship", "a junior role", "a website project"];

function introduction(name: string, company: string) {
  if (name && company) return `My name is ${name} from ${company}. `;
  if (name) return `My name is ${name}. `;
  if (company) return `I am writing from ${company}. `;
  return "";
}

export default function Contact() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const subject = `Let's talk about ${topic}`;
  const body = `Hi Abdulla,\n\n${introduction(name.trim(), company.trim())}I want to talk about ${topic}.\n\n`;
  const mailLink = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyState("copied");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopyState("idle"), 2200);
    } catch {
      setCopyState("failed"); // Shows the address, so it can be copied by hand
    }
  };

  const copyLabel = { idle: "Copy my email address", copied: "Copied", failed: site.email }[copyState];

  return (
    <section id="contact" className="contact">
      <ContourMap seed={80} />
      <div className="contact-inner wrap">
        <div className="contact-text">
          <h2>
            <span>Need someone</span> <span>who speaks both?</span>
          </h2>
          <p className="lead">I&apos;m looking for an internship or a junior role in Oslo. I can start right away.</p>
        </div>

        <div className="letter">
          <p className="letter-text">
            Hi Abdulla, my name is{" "}
            <input
              className="field"
              aria-label="Your name"
              placeholder="your name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />{" "}
            from{" "}
            <input
              className="field"
              aria-label="Your company"
              placeholder="company"
              autoComplete="organization"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />
            . I want to talk about{" "}
            <select
              className="field field-topic"
              aria-label="Topic"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
            >
              {topics.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            .
          </p>
          <div className="actions">
            <a className="button" href={mailLink}>
              Open the email
            </a>
            <button type="button" className="text-link" onClick={copyAddress}>
              <span aria-live="polite">{copyLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
