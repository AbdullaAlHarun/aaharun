import ContourMap from "@/components/ContourMap";
import { route } from "@/data/skills";

export default function DigitalBusiness() {
  return (
    <section id="business" className="business">
      <ContourMap seed={40} />
      <div className="business-inner wrap">
        <div>
          <h2>Digital Business tells me what is worth building.</h2>
          <p className="lead">
            At BI I learn how companies work. As a developer I build what they need. A team can use me for both.
          </p>
        </div>
        <div>
          <svg className="route" viewBox="0 -30 1216 180" aria-hidden="true">
            <path
              className="route-line"
              d="M12 118C120 118 170 22 280 22S390 92 436 92 600 142 690 104 800 44 860 44 1080 104 1180 26"
            />
            <circle cx="12" cy="118" r="10" />
            <circle cx="436" cy="92" r="10" />
            <circle cx="860" cy="44" r="10" />
            <path className="route-pole" d="M1180 28V-26" />
            <path className="route-flag" d="M1182-26l34 12-34 13z" />
          </svg>
          <ol className="steps">
            {route.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <p className="proof">{step.proof}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
