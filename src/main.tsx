import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./readability.css";
import "./theme.css";

const navigation = performance.getEntriesByType(
  "navigation",
)[0] as PerformanceNavigationTiming | undefined;

// A refresh restarts the entrance instead of restoring a project anchor.
if (navigation?.type === "reload") {
  window.history.scrollRestoration = "manual";
  window.history.replaceState(
    window.history.state,
    "",
    window.location.pathname + window.location.search,
  );
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
