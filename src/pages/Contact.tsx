import React, { useEffect, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import "../styles/Contact.css";

const pageTitle = "Contact Us";
const WEB3FORMS_ACCESS_KEY = "cd98b256-0db3-478c-ab28-1ec94f80447c";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    document.title = `${pageTitle} | Mitjen Interiors`;
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting" || botcheck) return;

    setStatus("submitting");
    setStatusMessage("Sending your inquiry...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          phone,
          subject,
          message,
          botcheck,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success !== false) {
        setStatus("success");
        setStatusMessage(
          data.message || "Thank you! Our design team will get back to you within 24 hours."
        );
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
        setStatusMessage(
          data.message || "Something went wrong. Please call or WhatsApp +91 89405 55526."
        );
      }
    } catch {
      setStatus("error");
      setStatusMessage(
        "Unable to send right now. Please call or WhatsApp +91 89405 55526."
      );
    }
  };

  return (
    <main className="mitjen-contact-page">
      <div className="mitjen-contact-container">
        {/* 1. Split Editorial Header */}
        <header className="mitjen-contact-header">
          <div>
            <span className="mitjen-contact-pill">
              <span className="mitjen-contact-pill-dot" aria-hidden="true" />
              Get In Touch
            </span>
            <h1 className="mitjen-contact-title">Contact Us</h1>
          </div>
          <p className="mitjen-contact-lead">
            Tell us about your residential, commercial, or corporate space—our
            design team in Coimbatore &amp; Bangalore will respond within 24 hours.
          </p>
        </header>

        {/* 2. Split Main Card: 2-Col Form + Portrait Interior Photo */}
        <section className="mitjen-contact-split" aria-label="Project inquiry form">
          <div className="mitjen-contact-form-card">
            <form className="mitjen-contact-form" onSubmit={handleSubmit} noValidate={false}>
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: "none" }}
              />

              <div className="mitjen-contact-form-grid">
                <div className="mitjen-contact-field">
                  <label htmlFor="contact-name" className="mitjen-contact-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter Your Name"
                    className="mitjen-contact-input"
                    required
                  />
                </div>

                <div className="mitjen-contact-field">
                  <label htmlFor="contact-email" className="mitjen-contact-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                    className="mitjen-contact-input"
                    required
                  />
                </div>

                <div className="mitjen-contact-field">
                  <label htmlFor="contact-phone" className="mitjen-contact-label">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter Phone Number"
                    className="mitjen-contact-input"
                  />
                </div>

                <div className="mitjen-contact-field">
                  <label htmlFor="contact-subject" className="mitjen-contact-label">
                    Project Type
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Residential, Commercial, Corporate"
                    className="mitjen-contact-input"
                  />
                </div>

                <div className="mitjen-contact-field is-full">
                  <label htmlFor="contact-message" className="mitjen-contact-label">
                    Tell Us About Your Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your space, location, and timeline"
                    className="mitjen-contact-textarea"
                    required
                  />
                </div>
              </div>

              <div className="mitjen-contact-submit-row">
                <button
                  type="submit"
                  className="mitjen-contact-submit-btn"
                  disabled={status === "submitting"}
                  aria-label="Submit contact form"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : "Book a Consultation"}
                  </span>
                </button>
                <button
                  type="submit"
                  className="mitjen-contact-submit-arrow"
                  disabled={status === "submitting"}
                  aria-label="Send inquiry"
                >
                  <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {status !== "idle" && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mitjen-contact-status ${
                    status === "error" ? "is-error" : "is-success"
                  }`}
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>

          <aside className="mitjen-contact-photo-card" aria-label="Mitjen Studio showcase">
            <img
              src="/assets/img/contact-studio.jpg"
              alt="Mitjen Interiors consultation studio with material samples and architectural plans"
              className="mitjen-contact-photo-img"
            />
            <div className="mitjen-contact-photo-scrim" aria-hidden="true" />
            <span className="mitjen-contact-photo-badge">Your Space</span>
            <div className="mitjen-contact-photo-caption">
              <strong>Mitjen Interior</strong>
              <span>Coimbatore</span>
            </div>
          </aside>
        </section>

        {/* 3. Minimal 3-Column Contact Strip */}
        <section
          className="mitjen-contact-info-strip"
          aria-label="Studio contact details"
        >
          <div className="mitjen-contact-info-item">
            <span className="mitjen-contact-info-icon" aria-hidden="true">
              <MapPin size={19} strokeWidth={1.8} />
            </span>
            <h2 className="mitjen-contact-info-heading">Our Address</h2>
            <p className="mitjen-contact-info-text">
              <span style={{ display: "block" }}>Mitjen Interior</span>
              <span style={{ display: "block" }}>Alamelu Nagar, Coimbatore</span>
              <span style={{ display: "block" }}>Tamil Nadu — 641015</span>
            </p>
          </div>

          <div className="mitjen-contact-info-item">
            <span className="mitjen-contact-info-icon" aria-hidden="true">
              <Phone size={19} strokeWidth={1.8} />
            </span>
            <h2 className="mitjen-contact-info-heading">Call &amp; WhatsApp</h2>
            <p className="mitjen-contact-info-text">
              <a
                href="tel:+918940555526"
                className="mitjen-contact-info-link"
                aria-label="Call 89405 55526"
              >
                +91 89405 55526
              </a>
              <span style={{ display: "block", marginTop: "4px" }}>
                Appointments &amp; project discussions
              </span>
            </p>
          </div>

          <div className="mitjen-contact-info-item">
            <span className="mitjen-contact-info-icon" aria-hidden="true">
              <Clock size={19} strokeWidth={1.8} />
            </span>
            <h2 className="mitjen-contact-info-heading">Studio Hours</h2>
            <p className="mitjen-contact-info-text">
              <span style={{ display: "block" }}>Mon – Sat: 9:30 AM – 7:00 PM</span>
              <span style={{ display: "block" }}>Sunday: By Prior Appointment</span>
            </p>
          </div>
        </section>

        {/* 4. Coimbatore Studio Google Map */}
        <section
          className="mitjen-contact-map-section"
          aria-label="Studio location map"
        >
          <div className="mitjen-contact-map-head">
            <h2 className="mitjen-contact-map-title">
              Visit Mitjen Interior, Coimbatore
            </h2>
            <a
              href="https://www.google.com/maps/place/craft+interior+studio/@11.0221026,77.021977,19z"
              target="_blank"
              rel="noopener noreferrer"
              className="mitjen-contact-info-link"
            >
              Open in Google Maps
              <ArrowUpRight size={15} style={{ marginLeft: "4px" }} aria-hidden="true" />
            </a>
          </div>
          <div className="mitjen-contact-map-wrap">
            <iframe
              src="https://maps.google.com/maps?q=11.0221026,77.021977&hl=en&z=17&output=embed"
              loading="lazy"
              title="Google Maps showing Mitjen Interior in Coimbatore"
              aria-label="Map of Mitjen Interior, Coimbatore"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
