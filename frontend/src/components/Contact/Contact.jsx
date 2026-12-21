import { useState } from "react";
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

import contactService from "../../services/contactService";
import "./Contact.css";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "shaikhaffan.8286@gmail.com",
    href: "mailto:shaikhaffan.8286@gmail.com",
    Icon: FaEnvelope,
  },
  {
    label: "GitHub",
    value: "github.com/AfanShaikh",
    href: "https://github.com/AfanShaikh",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "afan-shaikh-153009387",
    href: "https://www.linkedin.com/in/afan-shaikh-153009387/",
    Icon: FaLinkedin,
  },
];

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const contactData = Object.fromEntries(formData.entries());

    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const result = await contactService.submitMessage(contactData);

      if (result.success) {
        setFeedback({
          type: "success",
          message: result.message,
        });

        form.reset();
      } else {
        setFeedback({
          type: "error",
          message: result.message || "Unable to send your message.",
        });
      }
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.response?.data?.message ||
          "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* Left: Contact Information */}
        <div className="contact-information">
          <div className="contact-section-label">
            <span aria-hidden="true" />
            Get in Touch
          </div>

          <h2 className="contact-title">
            Have a Project
            <br />
            or Opportunity
            <br />
            in Mind?
          </h2>

          <p className="contact-description">
            I'm open to entry-level developer roles and conversations with
            people who enjoy building meaningful digital products. Don't
            hesitate to reach out.
          </p>

          <div className="contact-links">
            {CONTACT_LINKS.map(({ label, value, href, Icon }) => (
              <a
                href={href}
                className="contact-link"
                key={label}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
              >
                <span className="contact-link-icon">
                  <Icon aria-hidden="true" />
                </span>

                <span className="contact-link-details">
                  <span className="contact-link-label">{label}</span>
                  <span className="contact-link-value">{value}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="contact-response-card">
            <span className="contact-response-label">// response_time</span>

            <p>
              <span>Typically</span> within 24 hours
            </p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="contact-form-card">
          <h3 className="contact-form-title">Send a message</h3>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-form-group">
                <label htmlFor="contact-name">Your Name *</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Afan Shaikh"
                  maxLength={100}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="you@email.com"
                  maxLength={255}
                  required
                />
              </div>
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-subject">Subject *</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="Job opportunity / collaboration / hello"
                maxLength={150}
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me what you have in mind..."
                rows={5}
                maxLength={5000}
                required
              />
            </div>

            {feedback.message && (
              <p
                className={`contact-form-feedback ${feedback.type}`}
                role="status"
                aria-live="polite"
              >
                {feedback.message}
              </p>
            )}

            <button
              type="submit"
              className="contact-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              {!isSubmitting && <FaArrowRight aria-hidden="true" />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
