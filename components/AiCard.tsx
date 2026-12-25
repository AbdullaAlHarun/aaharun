import ProjectIcon from "@/components/ProjectIcon";
import { aiCourses, aiSteps, aiTopics } from "@/data/ai";

export default function AiCard() {
  return (
    <article id="ai" className="tile tile-dark ai">
      <h3>
        <ProjectIcon name="robot" size={54} />
        Engineering with AI
      </h3>
      <p>AI agents help me work faster. I make the plan, check the code and stay responsible for the result.</p>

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
                <span>
                  {course.school}, about {course.progress}% done
                </span>
                <div className="ai-bar" aria-hidden="true">
                  <i style={{ width: `${course.progress}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>What they cover</h4>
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
