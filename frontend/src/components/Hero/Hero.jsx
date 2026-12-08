
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'

import './Hero.css'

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
            I'm Afan, an aspiring Full-Stack Developer who enjoys
            transforming ideas into interactive, responsive, and
            user-friendly web applications.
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
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 .297a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.84 2.8 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57A12 12 0 0 0 12 .297Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/in/afan-shaikh-153009387"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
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
                  <span className="code-purple">const</span>{' '}
                  <span className="code-blue">developer</span> = {'{'}
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">02</span>
                <span className="code-indent">
                  <span className="code-purple">name</span>:{' '}
                  <span className="code-green">'Afan Shaikh'</span>,
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">03</span>
                <span className="code-indent">
                  <span className="code-purple">role</span>:{' '}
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
                  <span className="code-orange">'React'</span>,{' '}
                  <span className="code-orange">'JavaScript'</span>,
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">06</span>
                <span className="code-indent code-indent-double">
                  <span className="code-orange">'PHP'</span>,{' '}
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
                  <span className="code-purple">learning</span>:{' '}
                  <span className="code-green">true</span>,
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">09</span>
                <span className="code-indent">
                  <span className="code-purple">building</span>:{' '}
                  <span className="code-green">true</span>
                </span>
              </div>

              <div className="terminal-code-line">
                <span className="code-line-number">10</span>
                <span>{'}'}</span>
              </div>

              <div className="terminal-code-line terminal-output">
                <span className="code-line-number">11</span>
                <span>
                  <span className="code-muted">
                    // Always improving...
                  </span>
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
  )
}

export default Hero
