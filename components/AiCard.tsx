import ProjectIcon from "@/components/ProjectIcon";
import { aiCourses, aiSteps, aiTopics } from "@/data/ai";

export default function AiCard() {
  return (
    <article id="ai" className="tile tile-dark ai">
      <h3>
        <ProjectIcon name="robot" size={54} />
        Engineering with AI
      </h3>
      <p>I use AI tools when I code. I still plan the work, read the code and test it myself.</p>

      <ol className="ai-steps">
        {aiSteps.map((step) => (
          <li key={step.title}>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="ai-learning">
        <div>
          <h4>Courses I am taking now</h4>
          <ul className="ai-courses">
            {aiCourses.map((course) => (
              <li key={course.name}>
                <a href={course.url}>{course.name}</a>
                <span>{course.school}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>What I learn there</h4>
          <ul className="tags">
            {aiTopics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
