import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchPublishedProjects } from "../../store/slices/projectSlice";

import "./Projects.css";

const PROJECTS_PER_PAGE = 3;
const GITHUB_PROFILE = "https://github.com/AfanShaikh";

function getProjectUrl(url) {
  if (!url) return "";

  try {
    return `${new URL(url).host}/`;
  } catch {
    return url;
  }
}

function Projects() {
  const dispatch = useDispatch();

  const { publicProjects, loading, error } = useSelector(
    (state) => state.projects,
  );

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchPublishedProjects());
  }, [dispatch]);

  const totalPages = Math.ceil(publicProjects.length / PROJECTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;

  const currentProjects = publicProjects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE,
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleRetry = () => {
    dispatch(fetchPublishedProjects());
  };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-background-glow" aria-hidden="true" />

      <div className="projects-container">
        {/* Section Header */}
        <div className="projects-header">
          <div className="projects-header-content">
            <div className="projects-section-label">
              <span aria-hidden="true" />
              SELECTED WORK
            </div>

            <h2 className="projects-title">Things I've Built</h2>
          </div>

          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="projects-github-link"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="projects-github-icon"
            >
              <path
                fill="currentColor"
                d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.59 1.2 3.22.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.65 10.65 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
              />
            </svg>
            View all on GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="projects-status">
            <div className="projects-loader" />
            <p>Loading projects...</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="projects-status projects-error">
            <p>{error}</p>

            <button
              type="button"
              className="projects-retry-button"
              onClick={handleRetry}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && publicProjects.length === 0 && (
          <div className="projects-status">
            <p>Projects are coming soon. Stay tuned!</p>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && publicProjects.length > 0 && (
          <>
            <div className="projects-grid" key={currentPage}>
              {currentProjects.map((project, index) => (
                <article className="project-card" key={project.id}>
                  {/* Project Preview */}
                  <div className="project-preview">
                    <div className="project-browser">
                      <div className="project-browser-dots">
                        <span />
                        <span />
                        <span />
                      </div>

                      <div className="project-browser-url">
                        {getProjectUrl(project.live_url) ||
                          project.slug ||
                          project.title}
                      </div>
                    </div>

                    <div className="project-preview-image">
                      <div className="project-image-fallback">
                        {project.title}
                      </div>

                      {project.image_path && (
                        <img
                          src={project.image_path}
                          alt={`${project.title} project preview`}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                    </div>

                    <span className="project-number">
                      {String(startIndex + index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Project Information */}
                  <div className="project-content">
                    {project.tagline && (
                      <p className="project-tagline">{project.tagline}</p>
                    )}

                    <h3 className="project-title">{project.title}</h3>

                    <p className="project-description">{project.description}</p>

                    <div className="project-technologies">
                      {project.technologies?.map((technology) => (
                        <span className="project-tech-tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link project-live-link"
                        >
                          Live Demo
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}

                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link project-source-link"
                        >
                          Source Code
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                className="projects-pagination"
                aria-label="Projects pagination"
              >
                <button
                  type="button"
                  className="pagination-arrow"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                >
                  ←
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={`pagination-number ${
                      currentPage === page ? "active" : ""
                    }`}
                    onClick={() => handlePageChange(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                  >
                    {String(page).padStart(2, "0")}
                  </button>
                ))}

                <button
                  type="button"
                  className="pagination-arrow"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                >
                  →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Projects;
