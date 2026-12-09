import "./Skills.css";

const SKILLS_GROUPS = [
  {
    category: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "React.js",
      "Redux.js",
      "jQuery",
    ],
    accent: "#818cf8",
  },
  {
    category: "Backend",
    items: ["PHP", "REST APIs"],
    accent: "#7c3aed",
  },
  {
    category: "Database",
    items: ["SQL", "MySQL"],
    accent: "#a855f7",
  },
  {
    category: "Tools & Platforms",
    items: ["VS Code", "Git", "GitHub", "Vercel", "Netlify"],
    accent: "#c084fc",
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-divider" aria-hidden="true" />
      {/* Background Glow */}
      <div className="skills-background-glow" aria-hidden="true" />

      <div className="skills-container">
        {/* Section Header */}
        <div className="skills-header">
          <div>
            <div className="skills-section-label">
              <span aria-hidden="true" />
              CAPABILITIES
            </div>

            <h2 className="skills-title">My Tech Stack</h2>
          </div>

          <p className="skills-description">
            Technologies I've used to build real projects — no filler.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="skills-list">
          {SKILLS_GROUPS.map((group, index) => (
            <div className="skills-row" key={group.category}>
              {/* Category */}
              <div className="skills-category">
                <span className="skills-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  className="skills-category-name"
                  style={{ color: group.accent }}
                >
                  {group.category}
                </span>
              </div>

              {/* Skill Tags */}
              <div className="skills-items">
                {group.items.map((skill) => (
                  <span className="skills-item" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
