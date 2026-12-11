
import "./Journey.css";

const JOURNEY_ITEMS = [
  {
    period: "2021 – 2022",
    title: "HSC Completed",
    body: "Completed my Higher Secondary Certificate (HSC), marking the beginning of my journey towards higher education in technology.",
    tag: "Education",
  },
  {
    period: "2022",
    title: "Started BSc IT",
    body: "Took admission in Bachelor of Science in Information Technology to build my academic foundation in computers and technology.",
    tag: "Beginning",
  },
  {
    period: "May 2025 – May 2026",
    title: "BSc IT Completed",
    body: "My Semester 6 results were announced in May 2025, and I officially received my BSc IT degree in May 2026.",
    tag: "Milestone",
  },
  {
    period: "July 2025 – July 2026",
    title: "Full-Stack Development",
    body: "Joined Nettech India Institute and completed a Full-Stack Development course, developing practical knowledge of frontend and backend technologies.",
    tag: "Learning",
  },
  {
    period: "2025 – July 2026",
    title: "Building Projects",
    body: "Worked on practical projects throughout this learning period, applying my knowledge and improving my web development skills.",
    tag: "Building",
  },
];

const STRENGTHS = [
  {
    number: "01",
    title: "Curiosity-First",
    body: "I enjoy exploring unfamiliar technologies, learning new concepts, and improving my knowledge through hands-on practice.",
  },
  {
    number: "02",
    title: "Problem Decomposition",
    body: "I break problems into smaller, manageable steps to understand requirements and work towards practical solutions.",
  },
  {
    number: "03",
    title: "Responsive-First UI",
    body: "I focus on building interfaces that work smoothly across different screen sizes and devices.",
  },
  {
    number: "04",
    title: "Collaborative Mindset",
    body: "I value clear communication, asking questions, sharing ideas, and learning from people I work with.",
  },
  {
    number: "05",
    title: "Readable Code",
    body: "I aim to write clean, organised, and understandable code that is easier to maintain and improve.",
  },
];

function Journey() {
  return (
    <section id="journey" className="journey-section">
      <div className="journey-background-glow" aria-hidden="true" />

      <div className="journey-container">
        {/* Learning Timeline */}
        <div className="journey-timeline">
          <div className="journey-header">
            <div className="journey-section-label">
              <span aria-hidden="true" />
              Timeline
            </div>

            <h2 className="journey-title">
              Learning. Building.
              <br />
              Improving.
            </h2>
          </div>

          <div className="journey-timeline-list">
            {JOURNEY_ITEMS.map((item) => (
              <article className="journey-card" key={item.title}>
                <div className="journey-card-marker">
                  <span className="journey-card-dot" />
                </div>

                <div className="journey-card-content">
                  <div className="journey-card-meta">
                    <span className="journey-card-tag">{item.tag}</span>

                    <span className="journey-card-period">{item.period}</span>
                  </div>

                  <h3 className="journey-card-title">{item.title}</h3>

                  <p className="journey-card-description">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Divider between Journey parts */}
        <div className="journey-divider" aria-hidden="true" />

        {/* What I Bring to a Team */}
        <div className="journey-strengths">
          <div className="journey-strengths-intro">
            <div className="journey-section-label">
              <span aria-hidden="true" />
              Working Style
            </div>

            <h2 className="journey-strengths-title">
              What I
              <br />
              Bring to a
              <br />
              Team
            </h2>

            <p className="journey-strengths-description">
              I believe in continuous learning, building solid projects from
              scratch, and improving my skills through practical experience.
            </p>

            <a href="#contact" className="journey-hire-button">
              Hire me
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="journey-strengths-list">
            {STRENGTHS.map((strength) => (
              <article className="journey-strength-item" key={strength.number}>
                <span className="journey-strength-number">
                  {strength.number}
                </span>

                <div className="journey-strength-content">
                  <h3 className="journey-strength-title">{strength.title}</h3>

                  <p className="journey-strength-description">
                    {strength.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;