import { useEffect } from "react";
import { useInquiry } from "../context/useInquiry";
import DesignSessionFormCard from "./DesignSessionFormCard";
import "../styles/HomeEditorial.css";

export default function ConsultationModal() {
  const { isInquiryOpen, closeInquiry, contextTitle } = useInquiry();

  useEffect(() => {
    if (!isInquiryOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeInquiry();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isInquiryOpen, closeInquiry]);

  if (!isInquiryOpen) return null;

  const initialScope =
    contextTitle?.toLowerCase().includes("kitchen")
      ? "Kitchen"
      : contextTitle?.toLowerCase().includes("commercial")
        ? "Commercial"
        : "Full Home";

  return (
    <div
      className="hl-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Design Session"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeInquiry();
      }}
    >
      <div className="hl-modal-dialog">
        <DesignSessionFormCard
          id="popup-lead-form"
          initialScope={initialScope}
          showClose
          onClose={closeInquiry}
        />
      </div>
    </div>
  );
}
