import { ArrowDownToLine, ArrowUpRight } from "lucide-react";

import "./About.css";

const ABOUT_FACTS = [
  {
    label: "Degree",
    value: "BSc Information Technology",
  },
  {
    label: "Year",
    value: "2025 Graduate",
  },
  {
    label: "Focus",
    value: "Full-Stack Web Development",
  },
  {
    label: "Status",
    value: "Available for hire",
  },
];

const INTERESTS = [
  "React ecosystem",
  "REST APIs",
  "Responsive UI",
  "Clean code",
  "Continuous learning",
];

function About() {
  return (
    <section id="about" className="about-section section">
      {/* Section Divider */}
      <div className="about-divider" aria-hidden="true" />

      <div className="about-container container">
        <div className="about-layout">
          {/* Profile Card */}
          <div className="about-profile-wrapper">
            <div className="about-profile-card">
              {/* Profile Information */}
              <div className="about-profile-header">
                <div className="about-avatar" aria-hidden="true">
                  AS
                </div>

                <div className="about-profile-details">
                  <h3>Afan Aslam Shaikh</h3>
                  <p>Full-Stack Developer</p>
                </div>
              </div>

              {/* Personal Facts */}
              <div className="about-facts">
                {ABOUT_FACTS.map((fact) => (
                  <div className="about-fact" key={fact.label}>
                    <span className="about-fact-label">{fact.label}</span>

                    <span className="about-fact-value">{fact.value}</span>
                  </div>
                ))}
              </div>

              {/* Interests */}
              <div className="about-interests">
                <h4>Interests</h4>

                <div className="about-interest-list">
                  {INTERESTS.map((interest) => (
                    <span className="about-interest" key={interest}>
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability Badge */}
            <div className="about-availability">
              <span className="about-availability-dot" aria-hidden="true" />

              <span>Open to work</span>
            </div>
          </div>

          {/* About Content */}
          <div className="about-content">
            {/* Section Label */}
            <div className="about-section-label">
              <span aria-hidden="true" />
              About Me
            </div>

            {/* Heading */}
            <h2 className="about-title">
              A Little
              <br />
              About Me
            </h2>

            {/* Description */}
            <div className="about-description">
              <p>
                I'm a <strong>BSc IT graduate</strong> with an interest in
                full-stack web development. I began my learning journey with
                HTML, CSS, and JavaScript, and gradually explored technologies
                like React, Redux, PHP, and MySQL.
              </p>

              <p>
                I joined <strong>NetTech India</strong> on{" "}
                <strong>12 July 2025</strong>, where I continued developing my
                technical knowledge and practical skills. Through hands-on
                learning and personal projects, I've been exploring how frontend
                and backend technologies work together to create functional,
                responsive web applications.
              </p>

              <p>
                I believe in learning by doing — writing code, understanding
                problems, and finding better ways to solve them. I value{" "}
                <strong>responsive design</strong>, accessible interfaces, and
                maintainable code. I'm looking for an entry-level opportunity
                where I can apply what I've learned, contribute to real
                projects, and grow as a Full-Stack Developer.
              </p>
            </div>

            {/* About Actions */}
            <div className="about-actions">
              <a
                href="/Afan_Shaikh_FSD_Resume.pdf"
                className="about-button about-button-secondary"
                download
              >
                Download Resume
                <ArrowDownToLine size={17} aria-hidden="true" />
              </a>

              <a href="#contact" className="about-button about-button-primary">
                Get in touch
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
