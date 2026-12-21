
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import "./Footer.css";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Footer Top */}
        <div className="footer-top">

          {/* Logo */}
          <a href="#home" className="footer-brand">
            <span className="footer-logo">A</span>
            <span className="footer-brand-name">
              Afan Aslam Shaikh
            </span>
          </a>

          {/* Navigation */}
          <nav className="footer-navigation" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="footer-socials">
            <a
              href="https://github.com/AfanShaikh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/afan-shaikh-153009387/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © 2026 Afan Aslam Shaikh. All rights reserved.
          </p>

          <p>
            Designed with curiosity. Built with code.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
