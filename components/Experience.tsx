import Logo from "@/components/Logo";
import { facts, jobs } from "@/data/experience";
import { site } from "@/data/site";

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience-inner wrap">
        <div className="experience-intro">
          <h2>
            <span>I managed</span> <span>projects before</span> <span className="accent">I wrote code.</span>
          </h2>
          <dl>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.value}
                  {fact.logo && <Logo src={fact.logo} alt="" />}
                </dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href={site.cv} download>
            Download my full CV
          </a>
        </div>

        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.period + job.title} className="job">
              <div className="job-side">
                <p className="job-period">{job.period}</p>
                {job.logo && <Logo src={job.logo.src} alt={job.logo.alt} />}
              </div>
              <div>
                <h3>{job.title}</h3>
                <p className="accent">{job.place}</p>
                <p className="muted">{job.text}</p>
                {job.links && (
                  <p className="job-links">
                    {job.links.map((link) => (
                      <a key={link.url} className="text-link" href={link.url}>
                        {link.label}
                      </a>
                    ))}
                  </p>
                )}
                {job.tags.length > 0 && (
                  <ul className="tags" aria-label="Skills">
                    {job.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
