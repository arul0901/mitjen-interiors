import React from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import App from "./App";
import "./styles/tokens.css";
import "./styles/migration.css";
import "./styles/content-sections.css";
import "./styles/SiteTheme.css";
import "./styles/textReveal.css";
import { initTextReveal } from "./utils/initTextReveal";

gsap.registerPlugin(ScrollTrigger);
(gsap.core as unknown as { globals?: (name: string, value: unknown) => void }).globals?.(
  "ScrollTrigger",
  ScrollTrigger,
);
initTextReveal();

createRoot(document.getElementById("root")!).render(<App />);
