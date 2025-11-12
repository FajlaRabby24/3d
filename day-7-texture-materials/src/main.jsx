import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import First from "./First";
import Second from "./Second";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <First /> */}
    <Second />
  </StrictMode>
);
