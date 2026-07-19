import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/app";
import "@/styles/global.css";

const container = document.getElementById("app");

if (!container) {
  throw new Error('Root element with id "app" not found');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);
