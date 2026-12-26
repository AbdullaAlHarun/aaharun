"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import ContourMap from "@/components/ContourMap";
import { site } from "@/data/site";

const topics = ["an internship", "a job", "a website project", "something else"];

type SendState = "idle" | "sending" | "sent" | "failed";

export default function Contact() {
  const [sendState, setSendState] = useState<SendState>("idle");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Sends the message to Netlify Forms, and Netlify sends it on to my email.
  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("subject", `Portfolio: ${data.get("name")} wants to talk about ${data.get("topic")}`);
    setSendState("sending");
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(`Form answered ${response.status}`);
      form.reset();
      setSendState("sent");
    } catch {
      setSendState("failed");
    }
  };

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
          <p className="lead">
            I&apos;m looking for an internship or a role in software development or digital business in Oslo. I can start
            right away.
          </p>
        </div>

        <form className="letter" name="contact" method="POST" action="/__forms.html" onSubmit={send}>
          <input type="hidden" name="form-name" value="contact" />
          {/* People never see this field. If it has text, a robot filled it in. */}
          <label className="trap" aria-hidden="true">
            Leave this empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>

          <p className="letter-text">
            Hi Abdulla, my name is{" "}
            <input className="field" name="name" aria-label="Your name" placeholder="your name" autoComplete="name" required />{" "}
            from{" "}
            <input className="field" name="company" aria-label="Your company" placeholder="company" autoComplete="organization" />
            <span className="stop">.</span> I want to talk about{" "}
            <select className="field" name="topic" aria-label="Topic" defaultValue={topics[0]}>
              {topics.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
            <span className="stop">.</span> You can answer me at{" "}
            <input
              className="field field-email"
              type="email"
              name="email"
              aria-label="Your email"
              placeholder="your email"
              autoComplete="email"
              required
            />
          </p>
          <textarea
            className="field field-message"
            name="message"
            aria-label="Your message"
            placeholder="Write your message here"
            rows={4}
            required
          />

          <div className="actions">
            <button type="submit" className="button" disabled={sendState === "sending"}>
              {sendState === "sending" ? "Sending" : "Send message"}
            </button>
            <button type="button" className="text-link" onClick={copyAddress}>
              <span aria-live="polite">{copyLabel}</span>
            </button>
          </div>
          <p className="letter-status" role="status">
            {sendState === "sent" && "Thank you! Your message is sent. I will answer you by email."}
            {sendState === "failed" &&
              (process.env.NODE_ENV === "development" ? (
                "This is a test on your computer. The form sends messages after the site is published on Netlify."
              ) : (
                <>
                  The message was not sent. Please write to <a href={`mailto:${site.email}`}>{site.email}</a>.
                </>
              ))}
          </p>
        </form>
      </div>
    </section>
  );
}
