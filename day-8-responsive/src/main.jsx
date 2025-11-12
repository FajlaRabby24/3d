import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import First from "./First";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <First />
  </StrictMode>
);
