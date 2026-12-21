import { ArrowRight, ArrowUpRight } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container container">
        <div className="hero-content">
          <div className="hero-availability">
            <span className="hero-availability-dot" />
            Open to Entry-Level Opportunities
          </div>

          <h1 className="hero-title">
            Building digital
            <br />
            <span>experiences</span>
            <br />
            that make an
            <br />
            impact.
          </h1>

          <p className="hero-description">
            I'm Afan, an aspiring Full-Stack Developer who enjoys transforming
            ideas into interactive, responsive, and user-friendly web
            applications.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-button hero-button-primary">
              Explore My Work
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a href="#contact" className="hero-button hero-button-secondary">
              Let's Connect
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-socials">
            <span className="hero-social-label">Find me on</span>

            <a
              href="https://github.com/AfanShaikh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              <FaGithub aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/afan-shaikh-153009387"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              <FaLinkedin aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="hero-visual"
          role="img"
          aria-label="Decorative developer code editor illustration"
        >
          <div className="hero-glow" aria-hidden="true" />

          <div className="hero-terminal">
            <div className="terminal-header">
              <div className="terminal-controls" aria-hidden="true">
                <span className="terminal-dot terminal-dot-red" />
                <span className="terminal-dot terminal-dot-yellow" />
                <span className="terminal-dot terminal-dot-green" />
              </div>

              <span className="terminal-filename">afan-portfolio.jsx</span>

              <span className="terminal-header-icon">
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>

            <div className="terminal-body" aria-hidden="true">
              <div className="terminal-code-line">
                <span className="code-line-number">01</span>
                <span>
                  <span className="code-purple">const</span>{" "}
                  <span className="code-blue">developer</span> = {"{"}
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">02</span>
                <span className="code-indent">
                  <span className="code-purple">name</span>:{" "}
                  <span className="code-green">'Afan Shaikh'</span>,
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">03</span>
                <span className="code-indent">
                  <span className="code-purple">role</span>:{" "}
                  <span className="code-green">'Full-Stack Developer'</span>,
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">04</span>
                <span className="code-indent">
                  <span className="code-purple">skills</span>: [
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">05</span>
                <span className="code-indent code-indent-double">
                  <span className="code-orange">'React'</span>,{" "}
                  <span className="code-orange">'JavaScript'</span>,
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">06</span>
                <span className="code-indent code-indent-double">
                  <span className="code-orange">'PHP'</span>,{" "}
                  <span className="code-orange">'MySQL'</span>
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">07</span>
                <span className="code-indent">],</span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">08</span>
                <span className="code-indent">
                  <span className="code-purple">learning</span>:{" "}
                  <span className="code-green">true</span>,
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">09</span>
                <span className="code-indent">
                  <span className="code-purple">building</span>:{" "}
                  <span className="code-green">true</span>
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">10</span>
                <span>{"}"}</span>
              </div>

              <div className="terminal-code-line terminal-output">
                <span className="code-line-number">11</span>
                <span>
                  <span className="code-muted">// Always improving...</span>
                  <span className="terminal-cursor" />
                </span>
              </div>
            </div>

            <div className="terminal-footer">
              <span>
                <span className="terminal-status-dot" />
                Available for opportunities
              </span>
              <span>JavaScript</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="hero-scroll-indicator"
        aria-label="Scroll to About section"
      >
        <span className="hero-scroll-text">SCROLL</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

export default Hero;
