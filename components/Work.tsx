import Image from "next/image";
import AiCard from "@/components/AiCard";
import ClientProjectCard from "@/components/ClientProjectCard";
import ProjectIcon from "@/components/ProjectIcon";
import SeatDemo from "@/components/SeatDemo";
import { clientProjects } from "@/data/projects";

export default function Work() {
  return (
    <section id="work" className="work wrap-wide">
      <h2>Selected work</h2>

      {clientProjects.map((project) => (
        <ClientProjectCard key={project.id} project={project} />
      ))}

      <div className="tiles">
        <article id="kursplassen" className="tile tile-dark">
          <h3>
            <ProjectIcon name="seat" size={54} />
            Kursplassen
          </h3>
          <p>A course booking API. Two people click at the same moment, and there is one seat left.</p>
          <SeatDemo />
          <p>C#, .NET 10, Entity Framework, MySQL, Docker</p>
        </article>

        <article id="bookscape" className="tile tile-warm">
          <h3>
            <ProjectIcon name="house" size={54} />
            BookScape
          </h3>
          <p>
            A booking site for guests and hosts. Guests search and book by date. Hosts add their places and manage the bookings.
          </p>
          <p>React, Tailwind CSS, REST API</p>
          <a className="text-link" href="https://book-scape-app.netlify.app">
            Visit the site
          </a>
          <div className="tile-picture">
            <Image
              src="/projects/bookscape.webp"
              alt="BookScape home page with search for places to stay"
              width={1374}
              height={859}
            />
          </div>
        </article>

        <AiCard />
      </div>
    </section>
  );
}
