import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setScrollProgress(0);
        return;
      }

      const progress = (window.scrollY / scrollableHeight) * 100;

      setScrollProgress(Math.min(progress, 100));
    };

    updateScrollProgress();

    window.addEventListener("scroll", updateScrollProgress);
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="navbar">
        <div className="navbar-container container">
          {/* Brand */}
          <a
            href="#home"
            className="navbar-logo"
            aria-label="Afan Shaikh - Home"
            onClick={closeMenu}
          >
            <span className="navbar-logo-mark" aria-hidden="true">
              A
            </span>

            <span className="navbar-logo-name">
              Afan<span>.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="navbar-navigation" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="navbar-link">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Contact Button */}
          <a href="#contact" className="navbar-cta">
            Let's Talk
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="navbar-menu-toggle"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav
          id="mobile-navigation"
          className={`navbar-mobile ${isMenuOpen ? "navbar-mobile-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
        >
          <div className="navbar-mobile-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar-mobile-link"
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
              >
                {link.label}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}

            <a
              href="#contact"
              className="navbar-mobile-cta"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Let's Talk
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
