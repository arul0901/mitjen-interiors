import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Mail, MapPin, User, X } from "lucide-react";
import { PROPERTY_CITIES } from "../data/homeEditorialData";

const SCOPE_OPTIONS = ["Full Home", "Corporate", "Workspaces", "Commercial"];

interface DesignSessionFormCardProps {
  id?: string;
  initialScope?: string;
  onClose?: () => void;
  showClose?: boolean;
}

export default function DesignSessionFormCard({
  id,
  initialScope = "Full Home",
  onClose,
  showClose = false,
}: DesignSessionFormCardProps) {
  const [formState, setFormState] = useState({
    scope: SCOPE_OPTIONS.includes(initialScope) ? initialScope : "Full Home",
    name: "",
    email: "",
    phone: "",
    city: "",
    customCity: "",
  });

  const [isCityOpen, setIsCityOpen] = useState(false);
  const cityDropdownRef = useRef<HTMLDivElement | null>(null);
  const customCityInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const win = window as Window & {
      lenisInstance?: { stop?: () => void; start?: () => void };
    };
    if (isCityOpen) {
      win.lenisInstance?.stop?.();
    } else {
      win.lenisInstance?.start?.();
    }
    return () => {
      win.lenisInstance?.start?.();
    };
  }, [isCityOpen]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        cityDropdownRef.current &&
        !cityDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCityOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsCityOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.phone.trim()) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your name, email address, and mobile number.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setSubmitStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (formState.city === "Other" && !formState.customCity.trim()) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your city name.",
      });
      return;
    }

    const resolvedCity =
      formState.city === "Other"
        ? formState.customCity.trim()
        : formState.city || "Not specified";

    setSubmitStatus({ type: "submitting", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          source: "Design Session Form",
          subject: `Mitjen ${formState.scope} Consultation${
            resolvedCity === "Not specified" ? "" : ` — ${resolvedCity}`
          }`,
          scope: formState.scope,
          name: formState.name.trim(),
          email: formState.email.trim(),
          phone: formState.phone.trim(),
          city: resolvedCity,
          message: `${formState.scope} Design Session request from ${formState.name.trim()} (${formState.phone.trim()}) in ${resolvedCity}.`,
        }),
      });

      if (response.status === 429) {
        const retryAfter = response.headers.get("Retry-After");
        const mins = retryAfter
          ? Math.max(1, Math.ceil(Number(retryAfter) / 60))
          : 10;
        setSubmitStatus({
          type: "error",
          message: `Too many requests. Please wait ~${mins} min and try again.`,
        });
        return;
      }

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) {
        setSubmitStatus({
          type: "error",
          message: data.message || "Could not submit right now. Please try again.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message: "Request received! A Mitjen designer will contact you shortly.",
      });
      setFormState({
        scope: "Full Home",
        name: "",
        email: "",
        phone: "",
        city: "",
        customCity: "",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Network error. Please try again or call our studio.",
      });
    }
  };

  return (
    <div className="hl-lead-card" id={id}>
      {showClose && onClose && (
        <button
          type="button"
          className="hl-modal-close"
          onClick={onClose}
          aria-label="Close consultation form"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}

      <div className="hl-lead-header">
        <span className="hl-lead-badge">
          <span className="hl-lead-badge-dot" aria-hidden="true" />
          Free Consultation
        </span>
        <h2 className="hl-lead-title">Book a Design Session</h2>
        <p className="hl-lead-sub">
          Talk to a senior interior designer about your space.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="hl-lead-form" noValidate>
        <div className="hl-scope-group" role="group" aria-label="Project scope">
          {SCOPE_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={`hl-scope-chip ${
                formState.scope === option ? "is-active" : ""
              }`}
              onClick={() => setFormState((s) => ({ ...s, scope: option }))}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="hl-field-box">
          <User size={16} className="hl-field-icon" aria-hidden="true" />
          <label className="hl-sr-only" htmlFor={`${id || "form"}-name`}>
            Enter your name
          </label>
          <input
            id={`${id || "form"}-name`}
            type="text"
            placeholder="Your full name"
            value={formState.name}
            onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
            className="hl-input"
            required
          />
        </div>

        <div className="hl-field-box">
          <Mail size={16} className="hl-field-icon" aria-hidden="true" />
          <label className="hl-sr-only" htmlFor={`${id || "form"}-email`}>
            Enter your email address
          </label>
          <input
            id={`${id || "form"}-email`}
            type="email"
            placeholder="Email address"
            value={formState.email}
            onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
            className="hl-input"
            required
          />
        </div>

        <div className="hl-field-box hl-phone-row">
          <span className="hl-phone-code" aria-label="India country code">
            +91
          </span>
          <label className="hl-sr-only" htmlFor={`${id || "form"}-phone`}>
            Enter your mobile number
          </label>
          <input
            id={`${id || "form"}-phone`}
            type="tel"
            inputMode="tel"
            placeholder="Mobile number"
            value={formState.phone}
            onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
            className="hl-input hl-phone-input"
            required
          />
        </div>

        <div className="hl-city-dropdown" ref={cityDropdownRef}>
          <button
            id={`${id || "form"}-city`}
            type="button"
            className={`hl-field-box hl-city-trigger ${
              isCityOpen ? "is-open" : ""
            }`}
            aria-haspopup="listbox"
            aria-expanded={isCityOpen}
            onClick={() => setIsCityOpen((prev) => !prev)}
          >
            <MapPin size={16} className="hl-field-icon" aria-hidden="true" />
            <span
              className={`hl-city-value ${
                formState.city ? "" : "is-placeholder"
              }`}
            >
              {formState.city || "Select property city"}
            </span>
            <ChevronDown
              size={16}
              className={`hl-city-chevron ${isCityOpen ? "is-open" : ""}`}
              aria-hidden="true"
            />
          </button>

          {isCityOpen && (
            <ul
              className="hl-city-menu"
              role="listbox"
              aria-label="Property city"
              data-lenis-prevent
              onWheel={(e) => {
                e.stopPropagation();
              }}
              onTouchMove={(e) => {
                e.stopPropagation();
              }}
            >
              {PROPERTY_CITIES.map((city) => {
                const isSelected = formState.city === city;
                return (
                  <li key={city} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={`hl-city-option ${
                        isSelected ? "is-selected" : ""
                      }`}
                      onClick={() => {
                        setFormState((s) => ({
                          ...s,
                          city,
                          customCity: city === "Other" ? s.customCity : "",
                        }));
                        setIsCityOpen(false);
                        if (city === "Other") {
                          window.setTimeout(() => customCityInputRef.current?.focus(), 20);
                        }
                      }}
                    >
                      <span>{city}</span>
                      {isSelected && (
                        <Check
                          size={15}
                          className="hl-city-check"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {formState.city === "Other" && (
          <div className="hl-field-box">
            <MapPin size={16} className="hl-field-icon" aria-hidden="true" />
            <label className="hl-sr-only" htmlFor={`${id || "form"}-custom-city`}>
              Enter your city name
            </label>
            <input
              ref={customCityInputRef}
              id={`${id || "form"}-custom-city`}
              type="text"
              placeholder="Enter your city name"
              value={formState.customCity}
              onChange={(e) =>
                setFormState((s) => ({ ...s, customCity: e.target.value }))
              }
              className="hl-input"
              required
            />
          </div>
        )}

        <button
          type="submit"
          className="hl-submit-btn"
          disabled={submitStatus.type === "submitting"}
        >
          <span>
            {submitStatus.type === "submitting"
              ? "Booking..."
              : "Book Free Consultation"}
          </span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>

        {submitStatus.type !== "idle" && submitStatus.message && (
          <p
            className={`hl-form-feedback ${
              submitStatus.type === "error" ? "is-error" : "is-success"
            }`}
            role="status"
          >
            {submitStatus.message}
          </p>
        )}

        <p className="hl-lead-legal">
          100% free consultation ·{" "}
          <Link to="/contact" onClick={onClose}>
            Privacy policy
          </Link>
        </p>
      </form>
    </div>
  );
}
