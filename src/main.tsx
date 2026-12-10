import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/migration.css";
import "./styles/content-sections.css";
import "./styles/SiteTheme.css";
import "./styles/textReveal.css";
import { initTextReveal } from "./utils/initTextReveal";

initTextReveal();

createRoot(document.getElementById("root")!).render(<App />);
